#!/usr/bin/env node
/**
 * Read-only exporter: syncs all playable GameHub own games from the iOS client
 * (/Users/monkey/work/ios/GameBox), converts preview images to crisp lightweight WebP
 * (< 200 KB) in public/games/previews/, and outputs 9-locale metadata to src/data/own-games.json.
 *
 * STRICT RULE: Never writes to or modifies any file in the iOS client repository.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CLIENT_ROOT =
  process.env.GAMEBOX_REPO_PATH || "/Users/monkey/work/ios/GameBox";
const DEFAULT_SWIFT =
  process.env.GAME_MODEL_PATH ||
  path.join(CLIENT_ROOT, "Shared/Games/GameModel.swift");
const DEFAULT_ASSETS =
  process.env.GAME_PREVIEWS_PATH ||
  path.join(CLIENT_ROOT, "GameBox_App/GamePreviews.xcassets/game_previews");
const DEFAULT_CATEGORY_SWIFT = path.join(
  CLIENT_ROOT,
  "Shared/Service/HomeGameCategory.swift",
);
const DEFAULT_WATCH_DEST = path.join(
  CLIENT_ROOT,
  "GameBox_Watch/WatchViews/WatchGameDestinationView.swift",
);
const DEFAULT_WATCH_VIEWS = path.join(
  CLIENT_ROOT,
  "GameBox_Watch/WatchGameViews",
);

// Preserve already-indexed slugs and supply ASCII slugs for games without a Swift switch case.
const SLUG_OVERRIDES = {
  俄罗斯方块: "tetris",
  月球着陆: "lunar_lander",
  接水管: "pipe_connect",
  黑八台球: "eight-ball",
};

// SEO-enhanced localized title overrides where web search intent prefers established game names
// or localized variants over internal identifiers.
const TITLE_OVERRIDES = {
  en: {
    "hungry-hole": "Hungry Hole (Danger Hole)",
    tetris: "Tetris",
    watermelon: "Watermelon Merge",
  },
  ja: {
    tetris: "テトリス",
    snake2: "スネークアリーナ（Snake Arena）",
    sokoban: "倉庫番（Sokoban）",
    asteroids: "アステロイド（Asteroids）",
    dotdotstar: "ドットスター（星消しパズル）",
    reversi: "リバーシ（オセロ）",
    sudoku: "数独（ナンプレ）",
    hua_rong_dao: "15パズル（スライドパズル）",
    tictactoe: "三目並べ（〇×ゲーム）",
    watermelon: "スイカ＆トマト合体パズル",
  },
  ko: {
    tetris: "테트리스",
    snake2: "스네이크 아레나 (Snake Arena)",
    asteroids: "아스테로이드 (Asteroids)",
    dotdotstar: "닷닷스타 (별 맞추기)",
  },
  fr: {
    tetris: "Tetris",
    dotdotstar: "DotDotStar (Étoiles)",
  },
  de: {
    tetris: "Tetris",
    cut_fruit: "Früchte schneiden",
  },
  es: {
    tetris: "Tetris",
  },
};

// Replace any client non-English description that accidentally remained in English.
const DESCRIPTION_OVERRIDES = {
  ja: {
    asteroids:
      "宇宙船を回転・推進させて自動連射で飛来する隕石を撃ち砕き、無限ウェーブでハイスコアを目指す定番シューティング。",
  },
  ko: {
    asteroids:
      "우주선을 회전하고 추진하며 다가오는 소행성을 자동 사격으로 파괴하고 무한 웨이브에서 최고 점수를 노리세요.",
  },
  fr: {
    asteroids:
      "Faites pivoter et propulsez votre vaisseau dans l’espace, pulvérisez les astéroïdes en tir automatique et battez votre record vague après vague.",
  },
  de: {
    asteroids:
      "Drehe und beschleunige dein Raumschiff durchs All, zerstöre heranfliegende Asteroiden mit Dauerfeuer und jage den Highscore über endlose Wellen.",
  },
  es: {
    asteroids:
      "Gira e impulsa tu nave por el espacio, destruye asteroides con disparo automático y supera tu récord en oleadas infinitas.",
  },
};

// Complete native Portuguese (pt) titles & gameplay descriptions for all 61 games.
const PT_LOCALIZATION = {
  "tower-heroes": {
    title: "Heróis do Portão (Tower Defense)",
    description:
      "Construa torres de arqueiros, canhões e gelo, comande seu herói no campo e defenda o portão contra ondas de inimigos com zoom na Digital Crown.",
  },
  "pocket-fossil": {
    title: "Fósseis de Bolso",
    description:
      "Quebre blocos de rocha com toques, gire a Digital Crown para limpar a terra com o pincel e monte esqueletos completos de dinossauros no museu.",
  },
  "rolling-ball": {
    title: "Bola Rolante",
    description:
      "Troque de pista com a Digital Crown ou toques rápidos, desvie de obstáculos no último segundo e colete moedas pela trilha segura.",
  },
  "cat-stack": {
    title: "Pilha de Gatos (Cat Stack)",
    description:
      "Desafio diário de combinar 3 peças empilhadas: use a Digital Crown para dar zoom nas camadas e supere o temido Nível 2 todos os dias.",
  },
  "pocket-fishing": {
    title: "Pesca de Bolso",
    description:
      "Ajuste a força do arremesso com a Digital Crown, fisgue no momento exato e colecione mais de 200 espécies de peixes e raridades em 14 pesqueiros.",
  },
  "hungry-hole": {
    title: "Buraco Voraz (Danger Hole)",
    description:
      "Deslize para guiar o buraco negro pela sala de brinquedos, engula tudo em combos rápidos e cresça até devorar os brinquedos gigantes.",
  },
  "speed-road": {
    title: "Estrada Veloz (Speed Road)",
    description:
      "Pilote contra o relógio por deserto, floresta, praia, neve, cerejeiras e cidade neon com a Digital Crown, ganhando bônus por ultrapassagens rentes.",
  },
  artillery: {
    title: "Duelo de Artilharia",
    description:
      "Ajuste ângulo e potência com a Digital Crown, calcule a força do vento e derrote o adversário em batalhas táticas por turnos.",
  },
  "shaft-drop": {
    title: "Queda Livre",
    description:
      "Desça pelas plataformas que sobem sem parar e gire a Digital Crown para escapar dos espinhos no topo da tela.",
  },
  "bomb-catcher": {
    title: "Pega-Bombas",
    description:
      "Deslize o cesto com precisão pela Digital Crown para aparar bombas cada vez mais rápidas e bater seu recorde.",
  },
  tempest: {
    title: "Caça à Tempestade",
    description:
      "Percorra a borda do túnel espacial com a Digital Crown, dispare rumo ao centro e impeça que os inimigos escapem.",
  },
  snake2: {
    title: "Snake Arena",
    description:
      "Batalha de cobras em mapa amplo: gire a Digital Crown em 360 graus, colete energia para crescer e cerque as cobras controladas por IA.",
  },
  one_line: {
    title: "Um Só Traço",
    description:
      "Parta do bloco inicial e conecte todas as casas abertas do tabuleiro com um único traço contínuo sem repetir caminho.",
  },
  penguin_run: {
    title: "Corrida do Pinguim",
    description:
      "Toque para saltar sobre obstáculos gelados enquanto o pinguim acelera cada vez mais em busca da maior distância.",
  },
  "eight-ball": {
    title: "Sinuca Bola 8",
    description:
      "Gire a Digital Crown para mirar com precisão, segure para carregar a tacada e jogue sinuca Bola 8 direto no pulso.",
  },
  dotdotstar: {
    title: "Estrelas Conectadas (DotDotStar)",
    description:
      "Toque em grupos de estrelas da mesma cor para limpar o tabuleiro e buscar a pontuação máxima em partidas rápidas de 2 minutos.",
  },
  xiangqi: {
    title: "Xiangqi (Xadrez Chinês)",
    description:
      "Domine a travessia do rio e vença a inteligência artificial em partidas táticas de xadrez tradicional chinês no Apple Watch.",
  },
  go: {
    title: "Go (13×13)",
    description:
      "Cerque territórios em um tabuleiro 13×13 ágil e legível no pulso contra a IA ou um amigo, mesmo sem internet.",
  },
  rotating_maze_ball: {
    title: "Labirinto Giratório",
    description:
      "Incline o pulso ou use a Digital Crown para guiar a esfera pelo labirinto, evitando buracos até alcançar a saída.",
  },
  chess: {
    title: "Xadrez",
    description:
      "Comande suas peças, proteja o rei e conquiste sequências de xeque-mate contra a IA em partidas offline no Apple Watch.",
  },
  space_invaders: {
    title: "Invasores do Espaço (Space Invaders)",
    description:
      "Mova o canhão com a Digital Crown, elimine esquadrões alienígenas e sobreviva às fases clássicas de arcade.",
  },
  reversi: {
    title: "Reversi (Othello)",
    description:
      "Vire as peças adversárias, controle os cantos do tabuleiro e acumule vitórias consecutivas contra a IA.",
  },
  watermelon: {
    title: "Fusão de Tomates",
    description:
      "Posicione e solte vegetais para fundir peças iguais em cadeia até criar o maior tomate do placar.",
  },
  air_gesture: {
    title: "Gestos no Ar",
    description:
      "Toque na tela ou movimente o pulso para alternar objetos divertidos e disparar efeitos sonoros interativos.",
  },
  frogger: {
    title: "Frogger (Travessia do Sapo)",
    description:
      "Toque ou deslize para pular entre carros, subir em troncos no rio e alcançar as vitórias-régias em segurança.",
  },
  asteroids: {
    title: "Asteroids",
    description:
      "Gire e acelere sua nave espacial com a Digital Crown, destrua meteoros em ondas infinitas e busque novos recordes.",
  },
  lunar_lander: {
    title: "Pouso Lunar (Lunar Lander)",
    description:
      "Controle propulsão e inclinação com cuidado para pousar o módulo lunar suavemente e somar pousos perfeitos.",
  },
  pipe_connect: {
    title: "Conexão de Tubos",
    description:
      "Gire as conexões hidráulicas para ligar a fonte ao destino antes que o fluxo comece em fases progressivas.",
  },
  doudizhu: {
    title: "Dou Dizhu (Cartas)",
    description:
      "Clássico jogo estratégico de cartas em que você disputa combinações rápidas contra a IA offline.",
  },
  sokoban: {
    title: "Sokoban",
    description:
      "Empurre cada caixa até os pontos marcados sem ficar preso nos cantos neste clássico quebra-cabeça de lógica.",
  },
  tetris: {
    title: "Tetris",
    description:
      "Encaixe blocos que caem para completar linhas horizontais e pontuar alto em partidas rápidas no pulso.",
  },
  game2048: {
    title: "2048",
    description:
      "Deslize os blocos numéricos para somar valores iguais e alcançar o bloco 2048 em um layout nítido para watchOS.",
  },
  dig_gold: {
    title: "Minerador de Ouro (Gold Miner)",
    description:
      "Lance a garra no ângulo certo para capturar pepitas de ouro, diamantes e sacos surpresa, acumulando moedas para a loja entre fases.",
  },
  click_plane: {
    title: "Aventura de Avião",
    description:
      "Controle a altitude do avião para desviar de obstáculos aéreos e coletar estrelas em voos rápidos.",
  },
  qiaomuyu: {
    title: "Peixe de Madeira Zen",
    description:
      "Toque no tradicional bloco de madeira em ritmo relaxante para aliviar o estresse em pausas curtas.",
  },
  wuziqi: {
    title: "Gomoku (Cinco em Linha)",
    description:
      "Alinhe cinco pedras consecutivas na horizontal, vertical ou diagonal antes da IA neste clássico de estratégia.",
  },
  minesweeper: {
    title: "Campo Minado",
    description:
      "Revele casas seguras, marque minas ocultas e limpe todo o tabuleiro usando raciocínio lógico.",
  },
  brick_breaker: {
    title: "Quebra-Tijolos (Brick Breaker)",
    description:
      "Mova a barra com a Digital Crown ou toque para rebater a bola e destruir todos os blocos da fase.",
  },
  knife_hit: {
    title: "Arremesso de Facas (Knife Hit)",
    description:
      "Lance facas no alvo giratório no tempo exato sem atingir nenhuma lâmina já cravada.",
  },
  jump_jump: {
    title: "Salto Preciso (Jump Jump)",
    description:
      "Segure para carregar o impulso e solte no momento ideal para pousar de plataforma em plataforma.",
  },
  memory_match: {
    title: "Jogo da Memória",
    description:
      "Vire as cartas, memorize os símbolos e forme pares em sequência antes que o cronômetro zere.",
  },
  soccer_star: {
    title: "Estrela do Futebol",
    description:
      "Acelere pelo gramado e gire a Digital Crown para driblar defensores e sobreviver o máximo possível.",
  },
  ball_sort: {
    title: "Ordenar Bolas (Ball Sort)",
    description:
      "Organize as bolas coloridas entre os tubos até que cada tubo contenha apenas uma única cor.",
  },
  racing_car: {
    title: "Corrida Urbana",
    description:
      "Troque de faixa com a Digital Crown ou toques para desviar do tráfego intenso em alta velocidade.",
  },
  zuma: {
    title: "Zuma Pop",
    description:
      "Mire e dispare esferas coloridas para formar grupos de três ou mais e limpar a trilha em movimento.",
  },
  klotski: {
    title: "Klotski dos Três Reinos",
    description:
      "Deslize os blocos estratégicos para abrir caminho e levar a peça principal até a saída inferior.",
  },
  pong: {
    title: "Pong Clássico",
    description:
      "Controle sua raquete com a Digital Crown e vença duelos rápidos de reflexo no clássico Pong.",
  },
  color_reaction: {
    title: "Reflexo de Cores",
    description:
      "Identifique a cor pedida e toque no botão correspondente em frações de segundo para testar seus reflexos.",
  },
  dodge_blocks: {
    title: "Desvie dos Blocos",
    description:
      "Mova-se rapidamente para a esquerda e direita para escapar da chuva de blocos que caem do topo.",
  },
  tictactoe: {
    title: "Jogo da Velha",
    description:
      "Partidas instantâneas de 3×3 no pulso: alinhe três símbolos X ou O antes do adversário.",
  },
  sudoku: {
    title: "Sudoku",
    description:
      "Preencha a grade 9×9 com números de 1 a 9 sem repetir valores em linhas, colunas ou blocos 3×3.",
  },
  hua_rong_dao: {
    title: "Quebra-Cabeça 15 (Sliding Puzzle)",
    description:
      "Deslize as peças numeradas de 1 a 15 até colocá-las na ordem exata no menor número de movimentos.",
  },
  snake: {
    title: "Cobrinha Clássica (Snake)",
    description:
      "Colete comida para crescer cada vez mais sem bater nas paredes ou na própria cauda.",
  },
  dadishu: {
    title: "Acerte a Toupeira (Whack-a-Mole)",
    description:
      "Toque rapidamente nas toupeiras assim que surgirem na tela para somar combos de pontuação.",
  },
  bubble_shooter: {
    title: "Bubble Shooter",
    description:
      "Mire com a Digital Crown e dispare bolhas para combinar 3 ou mais cores iguais e limpar o teto.",
  },
  plane_battle: {
    title: "Batalha Aérea",
    description:
      "Pilote seu caça com a Digital Crown, desvie de projéteis e abata esquadrões inimigos no céu.",
  },
  tap_black: {
    title: "Não Toque no Branco",
    description:
      "Toque apenas nos blocos pretos em ritmo acelerado sem errar nenhuma tecla branca.",
  },
  put_wood: {
    title: "Empilhar Madeira",
    description:
      "Solte cada bloco exatamente alinhado sobre a torre anterior para construir a pilha mais alta.",
  },
  cut_fruit: {
    title: "Cortar Frutas",
    description:
      "Corte frutas lançadas no ar com toques rápidos para acumular combos e bater seu recorde.",
  },
  lianliankan: {
    title: "Conectar Pares",
    description:
      "Encontre e conecte pares de peças idênticas com até duas curvas para limpar todo o tabuleiro.",
  },
  xiaoxiaole: {
    title: "Match-3 (Combinar 3)",
    description:
      "Troque peças vizinhas para alinhar três ou mais símbolos iguais e disparar cascatas de pontos.",
  },
};

// Complete native Russian (ru) titles & gameplay descriptions for all 61 games.
const RU_LOCALIZATION = {
  "tower-heroes": {
    title: "Герои ворот (Tower Defense)",
    description:
      "Стройте башни лучников, пушек и льда, управляйте героем на поле боя и удерживайте ворота от волн врагов с зумом через Digital Crown.",
  },
  "pocket-fossil": {
    title: "Карманная палеонтология",
    description:
      "Раскалывайте породу касаниями, счищайте грунт вращением Digital Crown и собирайте полные скелеты динозавров для музея.",
  },
  "rolling-ball": {
    title: "Катящийся шар (Rolling Ball)",
    description:
      "Меняйте полосу поворотом Digital Crown или касанием, уклоняйтесь от преград в последний миг и собирайте монеты.",
  },
  "cat-stack": {
    title: "Кошачья башня (Cat Stack)",
    description:
      "Ежедневная многослойная головоломка «три в ряд»: приближайте стопку плиток через Digital Crown и попробуйте пройти хардкорный 2-й уровень дня.",
  },
  "pocket-fishing": {
    title: "Карманная рыбалка (Pocket Fishing)",
    description:
      "Дозируйте силу заброса колёсиком Digital Crown, подсекайте вовремя и соберите коллекцию из 200+ видов рыб в 14 водоёмах.",
  },
  "hungry-hole": {
    title: "Голодная дыра (Danger Hole)",
    description:
      "Управляйте чёрной дырой в комнате игрушек, поглощайте предметы сериями для комбо ×3 и растите до гигантских размеров.",
  },
  "speed-road": {
    title: "Скоростное шоссе (Speed Road)",
    description:
      "Мчитесь на время через пустыню, лес, пляж, снежные пики, сакуру и неоновый мегаполис с управлением Digital Crown и бонусами за близкий обгон.",
  },
  artillery: {
    title: "Артиллерийская дуэль",
    description:
      "Выставляйте угол и силу выстрела через Digital Crown, учитывайте ветер и побеждайте соперника в пошаговой дуэли.",
  },
  "shaft-drop": {
    title: "Прыжок в шахту (Shaft Drop)",
    description:
      "Спрыгивайте вниз по поднимающимся платформам с помощью Digital Crown, не задевая шипы под потолком.",
  },
  "bomb-catcher": {
    title: "Ловец бомб",
    description:
      "Плавно двигайте корзину колёсиком Digital Crown, перехватывайте падающие бомбы и ставьте новые рекорды.",
  },
  tempest: {
    title: "Штормовой перехват (Storm Chase)",
    description:
      "Скользите по контуру туннеля с помощью Digital Crown, ведите огонь в центр и не дайте врагам прорваться наружу.",
  },
  snake2: {
    title: "Змеиная арена (Snake Arena)",
    description:
      "Битва змеек на большой карте: рулите на 360° через Digital Crown, собирайте сферы, растите и переигрывайте ИИ-соперников.",
  },
  one_line: {
    title: "Одна линия (One Line)",
    description:
      "Проведите непрерывный маршрут от стартовой клетки через всё поле одним росчерком без повторных ходов.",
  },
  penguin_run: {
    title: "Забег пингвина",
    description:
      "Прыгайте через ледяные преграды одним касанием, разгоняйтесь всё быстрее и бейте рекорды дистанции.",
  },
  "eight-ball": {
    title: "Бильярд «Восьмёрка»",
    description:
      "Прицеливайтесь вращением Digital Crown, удерживайте удар для выбора силы и играйте в пул прямо на часах.",
  },
  dotdotstar: {
    title: "Звёздные плитки (DotDotStar)",
    description:
      "Нажимайте на группы одноцветных звёзд, очищайте поле и наберите максимум очков за 2 минуты.",
  },
  xiangqi: {
    title: "Сянци (Китайские шахматы)",
    description:
      "Командуйте фигурами у реки и обыгрывайте ИИ в классических китайских шахматах на экране Apple Watch.",
  },
  go: {
    title: "Го (13×13)",
    description:
      "Захватывайте территорию на удобной для часов доске 13×13 в партиях против ИИ или друга офлайн.",
  },
  rotating_maze_ball: {
    title: "Шар в лабиринте",
    description:
      "Наклоняйте запястье или вращайте Digital Crown, чтобы провести шар по лабиринту мимо ловушек к финишу.",
  },
  chess: {
    title: "Шахматы",
    description:
      "Разыгрывайте тактические комбинации, защищайте короля и ставьте мат ИИ в полноценных офлайн-шахматах на часах.",
  },
  space_invaders: {
    title: "Космические захватчики (Space Invaders)",
    description:
      "Двигайте лазерную пушку колёсиком Digital Crown, отражайте волны пришельцев и проходите аркадные этапы.",
  },
  reversi: {
    title: "Реверси",
    description:
      "Переворачивайте фишки соперника, занимайте углы доски и собирайте победные серии против ИИ.",
  },
  watermelon: {
    title: "Слияние фруктов",
    description:
      "Бросайте и объединяйте одинаковые плоды по физике, чтобы вырастить гигантский томат и побить рекорд.",
  },
  air_gesture: {
    title: "Жесты на часах",
    description:
      "Касайтесь экрана или встряхивайте запястье, переключая забавные предметы со звуковыми эффектами.",
  },
  frogger: {
    title: "Лягушка (Frogger)",
    description:
      "Перепрыгивайте оживлённые трассы и плывите по брёвнам через реку к кувшинкам короткими касаниями и свайпами.",
  },
  asteroids: {
    title: "Астероиды (Asteroids)",
    description:
      "Разворачивайте корабль через Digital Crown, расстреливайте метеориты автоогнём и выживайте в бесконечных волнах.",
  },
  lunar_lander: {
    title: "Посадка на Луну (Lunar Lander)",
    description:
      "Контролируйте тягу двигателя и угол наклона модуля для мягкой посадки на лунную площадку.",
  },
  pipe_connect: {
    title: "Водопровод (Pipe Connect)",
    description:
      "Поворачивайте секции труб и соединяйте источник со стоком на всё более сложных уровнях.",
  },
  doudizhu: {
    title: "Карточная игра Dou Dizhu",
    description:
      "Популярная стратегическая карточная игра с быстрыми раздачами против офлайн-ИИ.",
  },
  sokoban: {
    title: "Сокобан",
    description:
      "Передвигайте все ящики на целевые метки в компактных логических лабиринтах без ограничения по времени.",
  },
  tetris: {
    title: "Тетрис",
    description:
      "Укладывайте падающие фигуры в сплошные горизонтальные линии в культовой головоломке для Apple Watch.",
  },
  game2048: {
    title: "2048",
    description:
      "Сдвигайте и объединяйте числовые плитки свайпами, чтобы собрать заветное число 2048 офлайн.",
  },
  dig_gold: {
    title: "Золотоискатель (Gold Miner)",
    description:
      "Ловите крюком золотые самородки, алмазы и мешки с сюрпризами и покупайте улучшения между уровнями.",
  },
  click_plane: {
    title: "Полёт самолёта",
    description:
      "Управляйте высотой самолёта, облетайте препятствия и собирайте звёзды в динамичной аркаде.",
  },
  qiaomuyu: {
    title: "Дзен-рыбка",
    description:
      "Медитативный антистресс на запястье: ритмичные касания с мягкой тактильной отдачей для короткой перезагрузки.",
  },
  wuziqi: {
    title: "Гомоку (Пять в ряд)",
    description:
      "Выстройте непрерывный ряд из пяти камней по горизонтали, вертикали или диагонали раньше ИИ.",
  },
  minesweeper: {
    title: "Сапёр",
    description:
      "Открывайте безопасные клетки, отмечайте мины долгим нажатием и полностью разминируйте поле.",
  },
  brick_breaker: {
    title: "Арканоид (Brick Breaker)",
    description:
      "Отбивайте мяч платформой с помощью Digital Crown или свайпов и разбивайте все кирпичи на экране.",
  },
  knife_hit: {
    title: "Метание ножей (Knife Hit)",
    description:
      "Бросайте ножи во вращающуюся мишень точно в свободные промежутки, не попадая в другие лезвия.",
  },
  jump_jump: {
    title: "Прыг-скок (Jump Jump)",
    description:
      "Удерживайте палец для накопления силы прыжка и точно приземляйтесь на следующую платформу.",
  },
  memory_match: {
    title: "Найди пару (Память)",
    description:
      "Открывайте карточки, запоминайте символы и собирайте комбо из пар до окончания таймера.",
  },
  soccer_star: {
    title: "Футбольная звезда",
    description:
      "Ускоряйтесь касанием и маневрируйте через Digital Crown, обходя защитников на футбольном поле.",
  },
  ball_sort: {
    title: "Сортировка шариков",
    description:
      "Перекладывайте цветные шарики по колбам, пока в каждой колбе не останутся шары одного цвета.",
  },
  racing_car: {
    title: "Городские гонки",
    description:
      "Перестраивайтесь между полосами с помощью Digital Crown и обгоняйте плотный поток машин без аварий.",
  },
  zuma: {
    title: "Зума (Zuma Pop)",
    description:
      "Стреляйте цветными шарами по движущейся цепочке, собирая комбинации от трёх одинаковых цветов.",
  },
  klotski: {
    title: "Клотски «Троецарствие»",
    description:
      "Передвигайте блоки разной формы в классической головоломке, чтобы вывести главный блок к выходу.",
  },
  pong: {
    title: "Классический Понг",
    description:
      "Управляйте ракеткой через Digital Crown и побеждайте соперника в стремительных розыгрышах Pong.",
  },
  color_reaction: {
    title: "Реакция на цвет",
    description:
      "Мгновенно распознавайте нужный цвет и жмите соответствующую кнопку в 30-секундном тесте реакции.",
  },
  dodge_blocks: {
    title: "Увернись от блоков",
    description:
      "Смещайтесь влево и вправо у нижнего края экрана, уклоняясь от падающих сверху препятствий.",
  },
  tictactoe: {
    title: "Крестики-нолики",
    description:
      "Быстрые партии 3×3 на запястье: соберите линию из трёх крестиков или ноликов за секунды.",
  },
  sudoku: {
    title: "Судоку",
    description:
      "Заполняйте классическую сетку 9×9 цифрами от 1 до 9 без повторений в строках, столбцах и блоках 3×3.",
  },
  hua_rong_dao: {
    title: "Пятнашки",
    description:
      "Перемещайте костяшки с числами от 1 до 15 по полю 4×4, чтобы выстроить их строго по порядку.",
  },
  snake: {
    title: "Классическая Змейка",
    description:
      "Собирайте еду и растите в длину, не врезаясь в стены и собственный хвост — полностью офлайн.",
  },
  dadishu: {
    title: "Поймай крота",
    description:
      "Успевайте нажимать на выскакивающих кротов для набора максимального счёта в коротких раундах.",
  },
  bubble_shooter: {
    title: "Шарики (Bubble Shooter)",
    description:
      "Прицеливайтесь через Digital Crown и лопайте группы из трёх и более одинаковых пузырей.",
  },
  plane_battle: {
    title: "Воздушный бой",
    description:
      "Маневрируйте истребителем с помощью Digital Crown и уничтожайте волны вражеской авиации.",
  },
  tap_black: {
    title: "Не нажимай на белую плитку",
    description:
      "Быстро нажимайте только на чёрные клавиши, избегая белых плиток в ритмичном испытании скорости.",
  },
  put_wood: {
    title: "Башня из блоков",
    description:
      "Укладывайте падающие деревянные блоки ровно друг на друга, чтобы построить максимально высокую башню.",
  },
  cut_fruit: {
    title: "Фруктовый ниндзя",
    description:
      "Разрезайте взлетающие фрукты быстрыми касаниями и набирайте комбо-очки на экране часов.",
  },
  lianliankan: {
    title: "Соедини пары",
    description:
      "Находите и соединяйте одинаковые плитки линиями не более чем с двумя поворотами до очистки поля.",
  },
  xiaoxiaole: {
    title: "Три в ряд (Match-3)",
    description:
      "Меняйте местами соседние фишки, собирайте ряды от трёх одинаковых элементов и запускайте каскады.",
  },
};

function parseStringsFile(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const dict = {};
  const re = /^\s*"((?:[^"\\]|\\.)*)"\s*=\s*"((?:[^"\\]|\\.)*)"\s*;/gm;
  let m;
  while ((m = re.exec(content))) {
    dict[m[1]] = m[2]
      .replace(/\\"/g, '"')
      .replace(/\\n/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  return dict;
}

function parseSlugMap(swift) {
  const map = {};
  const block = swift.match(
    /static func slug\(for name: String\) -> String \{([\s\S]*?)\n    \}/,
  );
  if (block) {
    const re = /case "([^"]+)":\s*\n\s*return "([^"]+)"/g;
    let m;
    while ((m = re.exec(block[1]))) {
      map[m[1]] = m[2];
    }
  }
  return { ...map, ...SLUG_OVERRIDES };
}

function parseCategoryData(categorySwiftPath) {
  const categoryByGame = {};
  const hotSet = new Set();
  if (!fs.existsSync(categorySwiftPath)) {
    return { categoryByGame, hotSet };
  }
  const src = fs.readFileSync(categorySwiftPath, "utf8");
  const hotMatch = src.match(/static let hotGameNames = \[([\s\S]*?)\]/);
  if (hotMatch) {
    let m;
    const re = /"([^"]+)"/g;
    while ((m = re.exec(hotMatch[1]))) hotSet.add(m[1]);
  }
  const catRe = /case \.([a-z]+):\s*\n\s*return \[([\s\S]*?)\]/g;
  let cm;
  while ((cm = catRe.exec(src))) {
    const cat = cm[1];
    const listStr = cm[2];
    let nm;
    const nre = /"([^"]+)"/g;
    while ((nm = nre.exec(listStr))) {
      categoryByGame[nm[1]] = cat;
    }
  }
  return { categoryByGame, hotSet };
}

function parseControlsByGame(names, destSwiftPath, viewsDir) {
  const controlsMap = {};
  const dest = fs.existsSync(destSwiftPath)
    ? fs.readFileSync(destSwiftPath, "utf8")
    : "";

  for (const name of names) {
    const idx = dest.indexOf(`"${name}"`);
    const sub = idx >= 0 ? dest.slice(idx, idx + 240) : "";
    const vm = sub.match(/Watch[A-Za-z0-9_]+View/);
    const viewName = vm ? vm[0] : null;
    const vPath = viewName ? path.join(viewsDir, `${viewName}.swift`) : null;

    let hasCrown = false;
    let hasDrag = false;
    let hasTap = false;
    if (vPath && fs.existsSync(vPath)) {
      const vc = fs.readFileSync(vPath, "utf8");
      hasCrown = /digitalCrownRotation/.test(vc);
      hasDrag = /DragGesture/.test(vc);
      hasTap = /TapGesture|onTapGesture|handleTap/.test(vc);
    }

    const controls = [];
    if (hasCrown) controls.push("digital_crown");
    if (name === "旋转迷宫球") controls.push("tilt");
    if (
      hasDrag ||
      ["吞噬黑洞", "2048", "一笔画", "推箱子", "消消乐"].includes(name)
    ) {
      controls.push("swipe");
    }
    if (hasTap || controls.length === 0) {
      controls.push("tap");
    }
    controlsMap[name] = [...new Set(controls)];
  }
  return controlsMap;
}

function parseGames(swift) {
  const start = swift.indexOf("static let availableGames: [Game] = [");
  if (start < 0) throw new Error("availableGames not found");
  const end = swift.indexOf("// 未来可以在这里添加更多游戏", start);
  const body = swift.slice(start, end > 0 ? end : start + 60000);

  const games = [];
  let i = 0;
  while (i < body.length) {
    const idx = body.indexOf("Game(", i);
    if (idx < 0) break;

    const lineStart = body.lastIndexOf("\n", idx) + 1;
    if (/^\s*\/\//.test(body.slice(lineStart, idx + 4))) {
      i = idx + 5;
      continue;
    }

    let depth = 0;
    let j = idx + 4;
    for (; j < body.length; j++) {
      const ch = body[j];
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) {
          j++;
          break;
        }
      }
    }
    const block = body.slice(idx + 5, j - 1);
    i = j;

    const nameMatch = block.match(/name:\s*"([^"]+)"/);
    if (!nameMatch) continue;
    const name = nameMatch[1];

    const isAvailable = !/isAvailable:\s*false/.test(block);
    if (!isAvailable) continue;

    let description = "";
    const valMatch = block.match(/value:\s*"([^"]+)"/);
    const descLit = block.match(/description:\s*"([^"]*)"/);
    if (valMatch) description = valMatch[1];
    else if (descLit) description = descLit[1];

    const isNew = /isNew:\s*true/.test(block);
    const isFeatured = /isFeatured:\s*true/.test(block);
    const isVip = /isVip:\s*true/.test(block);

    games.push({ name, description, isNew, isFeatured, isVip });
  }
  return games;
}

async function convertPreviewToWebp(assetsDir, name, outDir, slug) {
  const imageset = path.join(assetsDir, `${name}.imageset`);
  if (!fs.existsSync(imageset)) {
    throw new Error(`Missing preview imageset: ${imageset}`);
  }
  const files = fs
    .readdirSync(imageset)
    .filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f));
  if (!files.length) {
    throw new Error(`No image in imageset: ${imageset}`);
  }
  files.sort(
    (a, b) =>
      fs.statSync(path.join(imageset, b)).size -
      fs.statSync(path.join(imageset, a)).size,
  );
  const src = path.join(imageset, files[0]);
  const destName = `${slug}.webp`;
  const destPath = path.join(outDir, destName);

  await sharp(src)
    .resize({ width: 560, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(destPath);

  const stat = fs.statSync(destPath);
  if (stat.size > 195 * 1024) {
    await sharp(src)
      .resize({ width: 480, withoutEnlargement: true })
      .webp({ quality: 75, effort: 6 })
      .toFile(destPath);
  }
  return destName;
}

const hasHanChars = (text) => /[\u4e00-\u9fff]/.test(text);

async function main() {
  const swiftPath = process.argv[2] || DEFAULT_SWIFT;
  const assetsDir = process.argv[3] || DEFAULT_ASSETS;
  if (!fs.existsSync(swiftPath)) {
    console.error(`GameModel.swift not found: ${swiftPath}`);
    process.exit(1);
  }

  const swift = fs.readFileSync(swiftPath, "utf8");
  const slugMap = parseSlugMap(swift);
  const parsed = parseGames(swift);
  const { categoryByGame, hotSet } = parseCategoryData(DEFAULT_CATEGORY_SWIFT);
  const controlsByGame = parseControlsByGame(
    parsed.map((g) => g.name),
    DEFAULT_WATCH_DEST,
    DEFAULT_WATCH_VIEWS,
  );

  const clientLocales = {
    en: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/en.lproj/Localizable.strings"),
    ),
    "zh-CN": parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/zh-Hans.lproj/Localizable.strings"),
    ),
    ja: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/ja.lproj/Localizable.strings"),
    ),
    ko: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/ko.lproj/Localizable.strings"),
    ),
    fr: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/fr.lproj/Localizable.strings"),
    ),
    de: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/de.lproj/Localizable.strings"),
    ),
    es: parseStringsFile(
      path.join(CLIENT_ROOT, "Shared/es-US.lproj/Localizable.strings"),
    ),
  };

  const outDir = path.join(ROOT, "public/games/previews");
  fs.mkdirSync(outDir, { recursive: true });

  // Clean old uncompressed .png files in public/games/previews so only crisp .webp remain
  for (const existing of fs.readdirSync(outDir)) {
    if (existing.endsWith(".png")) {
      fs.unlinkSync(path.join(outDir, existing));
    }
  }

  const games = [];
  const seenSlugs = new Set();

  for (const g of parsed) {
    const slug = slugMap[g.name];
    if (!slug || !/^[a-z0-9_-]+$/.test(slug)) {
      throw new Error(`Invalid or non-ASCII slug "${slug}" for game "${g.name}"`);
    }
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate slug "${slug}"`);
    }
    seenSlugs.add(slug);

    const previewFile = await convertPreviewToWebp(
      assetsDir,
      g.name,
      outDir,
      slug,
    );

    const pt = PT_LOCALIZATION[slug];
    const ru = RU_LOCALIZATION[slug];
    if (!pt || !ru) {
      throw new Error(`Missing PT or RU localization for slug "${slug}"`);
    }

    const locales = {};
    for (const loc of ["en", "zh-CN", "ja", "ko", "fr", "de", "es"]) {
      const dict = clientLocales[loc];
      const title =
        TITLE_OVERRIDES[loc]?.[slug] ||
        dict[`game.name.${g.name}`] ||
        (loc === "zh-CN" ? g.name : "");
      const description =
        DESCRIPTION_OVERRIDES[loc]?.[slug] ||
        dict[`game.desc.${g.name}`] ||
        (loc === "zh-CN" ? g.description : "");
      locales[loc] = { title, description };
    }
    locales.pt = pt;
    locales.ru = ru;

    // Hard validation: ZERO CJK leakage in non-CJK locales, non-empty in all 9 locales
    for (const loc of [
      "en",
      "zh-CN",
      "ja",
      "ko",
      "fr",
      "de",
      "es",
      "pt",
      "ru",
    ]) {
      const entry = locales[loc];
      if (!entry?.title || !entry?.description) {
        throw new Error(`Empty title/description for ${slug} [${loc}]`);
      }
      if (
        !["zh-CN", "ja"].includes(loc) &&
        (hasHanChars(entry.title) || hasHanChars(entry.description))
      ) {
        throw new Error(
          `CJK character leakage detected in ${slug} [${loc}]: ${JSON.stringify(entry)}`,
        );
      }
    }

    const category = categoryByGame[g.name] || "arcade";
    const controls = controlsByGame[g.name] || ["tap"];
    const isHot = hotSet.has(g.name);

    games.push({
      slug,
      name: locales["zh-CN"].title,
      nameEn: locales.en.title,
      description: locales.en.description,
      descriptionZh: locales["zh-CN"].description,
      category,
      controls,
      offline: true,
      hasLeaderboard: true,
      hasWidget: true,
      isNew: g.isNew,
      isFeatured: g.isFeatured || isHot,
      isVip: g.isVip,
      preview: `/games/previews/${previewFile}`,
      locales,
    });
  }

  const outJson = path.join(ROOT, "src/data/own-games.json");
  fs.mkdirSync(path.dirname(outJson), { recursive: true });
  fs.writeFileSync(
    outJson,
    JSON.stringify(
      {
        source: "GameHub iOS/watchOS Client v1.7.2",
        version: "1.7.2",
        exportedAt: "2027-01-02T15:40:00.000Z",
        appStoreId: "6752821820",
        appStoreUrl: "https://geo.itunes.apple.com/app/id6752821820",
        games,
      },
      null,
      2,
    ) + "\n",
  );

  const sizes = fs
    .readdirSync(outDir)
    .filter((f) => f.endsWith(".webp"))
    .map((f) => fs.statSync(path.join(outDir, f)).size);
  const totalKb = (sizes.reduce((a, b) => a + b, 0) / 1024).toFixed(1);
  const maxKb = (Math.max(...sizes) / 1024).toFixed(1);

  console.log(
    `Exported ${games.length} games (9 locales each) → ${outJson}`,
  );
  console.log(
    `WebP previews → ${outDir} (${sizes.length} files, total ${totalKb} KB, max ${maxKb} KB)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
