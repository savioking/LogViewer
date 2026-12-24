// import logExampleText from '../../log-example.txt?raw';
import fullgor_01 from './fullgor-dos-deuses/01.txt?raw';
import fullgor_02 from './fullgor-dos-deuses/02.txt?raw';
import fullgor_03 from './fullgor-dos-deuses/03.txt?raw';
import fullgor_04 from './fullgor-dos-deuses/04.txt?raw';
import fullgor_05 from './fullgor-dos-deuses/05.txt?raw';
import fullgor_06 from './fullgor-dos-deuses/06.txt?raw';

import fullgor_07 from './fullgor-dos-deuses/07.txt?raw';
import fullgor_08 from './fullgor-dos-deuses/08.txt?raw';
import fullgor_09 from './fullgor-dos-deuses/09.txt?raw';
import fullgor_10 from './fullgor-dos-deuses/10.txt?raw';
import fullgor_11 from './fullgor-dos-deuses/11.txt?raw';
import fullgor_12 from './fullgor-dos-deuses/12.txt?raw';
import fullgor_13 from './fullgor-dos-deuses/13.txt?raw';
import fullgor_14 from './fullgor-dos-deuses/14.txt?raw';
import fullgor_15 from './fullgor-dos-deuses/15.txt?raw';
import fullgor_16 from './fullgor-dos-deuses/16.txt?raw';
import fullgor_17 from './fullgor-dos-deuses/17.txt?raw';
import fullgor_18 from './fullgor-dos-deuses/18.txt?raw';
import fullgor_19 from './fullgor-dos-deuses/19.txt?raw';
import fullgor_20 from './fullgor-dos-deuses/20.txt?raw';
import fullgor_21 from './fullgor-dos-deuses/21.txt?raw';
import fullgor_21_5 from './fullgor-dos-deuses/21-5.txt?raw';

import fullgor_22 from './fullgor-dos-deuses/22.txt?raw';
import fullgor_23 from './fullgor-dos-deuses/23.txt?raw';
import fullgor_24 from './fullgor-dos-deuses/24.txt?raw';
import fullgor_25 from './fullgor-dos-deuses/25.txt?raw';
import fullgor_26 from './fullgor-dos-deuses/26.txt?raw';
import fullgor_27 from './fullgor-dos-deuses/27.txt?raw';
import fullgor_28 from './fullgor-dos-deuses/28.txt?raw';
import fullgor_29 from './fullgor-dos-deuses/29.txt?raw';
import fullgor_30 from './fullgor-dos-deuses/30.txt?raw';
import fullgor_31 from './fullgor-dos-deuses/31.txt?raw';
import fullgor_32 from './fullgor-dos-deuses/32.txt?raw';
import fullgor_33 from './fullgor-dos-deuses/33.txt?raw';
import fullgor_34 from './fullgor-dos-deuses/34.txt?raw';
import fullgor_35 from './fullgor-dos-deuses/35.txt?raw';
import fullgor_36 from './fullgor-dos-deuses/36.txt?raw';
import fullgor_37 from './fullgor-dos-deuses/37.txt?raw';
import fullgor_38 from './fullgor-dos-deuses/38.txt?raw';

import fullgor_39_5 from './fullgor-dos-deuses/39-5.txt?raw';
import fullgor_39 from './fullgor-dos-deuses/39.txt?raw';
import fullgor_40 from './fullgor-dos-deuses/40.txt?raw';
import fullgor_41 from './fullgor-dos-deuses/41.txt?raw';
import fullgor_42 from './fullgor-dos-deuses/42.txt?raw';
import fullgor_43 from './fullgor-dos-deuses/43.txt?raw';
import fullgor_44 from './fullgor-dos-deuses/44.txt?raw';
import fullgor_45 from './fullgor-dos-deuses/45.txt?raw';

import mapDeheon from './map/deheon.jpg';
import mapBase from './map/base.png';

export const campaignData = {
  id: 'tormenta-keen',
  title: 'Fullgor dos Deuses',
  system: 'Tormenta20',
  description: '',
  characters: [
    {
      id: 'valkar',
      icon: '⚖',
      name: 'Valkar',
      race: 'Qareen',
      class: 'Paladino',
      level: 4,
      deity: 'Khalmyr',
      attributes: { FOR: 0, DES: -1, CON: 1, INT: 4, SAB: -2, CAR: 6 },
      skills: ['Investida Montada', 'Arma Mágica', 'Instante Estóico'],
      description: 'Valkar é um cavaleiro honrado que luta em nome da justiça e do deus Khalmyr. Ele cavalga Aron, seu fiel unicórnio que o acompanha nas investidas contra o mal, trazendo as chamas sagradas de sua terra além das estrelas.',
      mount: {
        name: 'Aron',
        species: 'Montaria - Unicórnio',
        description: 'Uma criatura mágica de pura bravura, ainda jovem, mas eternamente leal ao seu cavaleiro.'
      },
      story: []
    },
    {
      id: 'kaelen',
      icon: '❄',
      name: 'Kaelen',
      race: 'Humano',
      class: 'Arcanista (Feiticeiro)',
      level: 4,
      deity: '',
      attributes: { FOR: 3, DES: 0, CON: 3, INT: -1, SAB: 0, CAR: 5 },
      skills: ['Armadura Arcana', 'Sono', 'Dardo Gélido'],
      description: 'Kaelen é um conjurador perspicaz, mas apesar de sua sagacidade, perdeu a memória de sua vida pregressa. Desde então, age como aventureiro, tentando recobrar pedaços de quem era e descobrir um propósito.',
      story: [
        {
          title: 'Despertar',
          text: 'A primeira memória de Kaelen é de acordar em uma caverna escura, repleta de morte e desolação. Ele fugiu e eventualmente encontrou uma alma solidária em Brunna Martelo-de-Carvalho, uma anã que o acolheu enquanto entendia o que havia acontecido.'
        },
        {
          title: 'Fragmentos de Aprendizado',
          text: 'Ao ouvir falar da divindade Beluhga, Kaelen recobra memórias de estar em uma sala de aula aprendendo sobre magia, em especial, sobre os Dragões-Rei e como eles representam aspectos da magia arcana. Kaelen estava entediado, pois lembrava de saber disso tudo a partir da sua família, e preferia provar a sopa da qual sentia um cheiro delicioso.'
        },
        {
          title: 'Fraternidade Lembrada',
          text: 'Ao observar o reencontro de Lukian e Luin, Kaelen recebeu um lampejo de memória do seu passado novamente. Ainda criança, ele brincava de pega-pega com seu irmão mais novo pelos salões suntuosos do que parecia ser um palácio.'
        },
        {
          title: 'Herdeiro do Gelo',
          text: 'Buscando por mais de suas memórias, Kaelen encontrou Percival, um goblin contrabandista de informações. Estudando seus tomos antigos sobre heráldicas, despertou uma memória onde ele e sua família compareciam a uma cerimônia de lealdade à Shirsyll, uma dragoa nobre e que também era sua ancestral.'
        },
        {
          title: 'Memória de Dor',
          text: 'Ao testemunhar as tendências torturadoras contra os puristas derrotados em Izmorra, Kaelen lembrou-se de quando ele próprio foi torturado. Na ocasião, um homem de cabelos brancos impediu a tortura de continuar, um dos seus próprios captores.'
        }
      ]

    },
    {
      id: 'lukian',
      icon: '⚙',
      name: 'Lukian',
      race: 'Sulfure',
      class: 'Inventor',
      level: 4,
      deity: '',
      attributes: { FOR: -1, DES: 3, CON: 1, INT: 3, SAB: 1, CAR: 2 },
      skills: ['Comandar', 'Engenhosidade', 'Engenhocas'],
      description: 'Lukian é um sulfure herdeiro de uma família nobre desgraçada. Sua casa foi tomada à força com uma insurreição contra a herança demoníaca de seu sangue, uma desculpa para apanhar poder. Desde então, ele vaga pelo mundo, fazendo juz ao legado de invenções de seus pares, e tentando se reencontrar com seus irmãos perdidos.',
      story: [
        {
          title: 'A Queda dos Penthacost',
          text: 'A união entre o pai de Lukian, um inventor renomado, e sua mãe, uma nativa demoníaca de um dos mundos divinos, sempre foi rejeitada por sua família tradicional. Lukian e seus irmãos sofreram a pior perda de suas vidas quando os autômatos da residência de família se viraram contra seus pais. Seu tio Vortigan culpou a influência demoníaca, mas Lukian sabia que ele foi o culpado ao vislumbrar sua marca pessoal nos autômatos. Ele foi preso para ser silenciado, mas conseguiu escapar com dois de seus irmãos, Luin e Mirin. Eles se separaram para despistar os perseguidores, e Lukian nunca mais os viu.'
        },
        {
          title: 'Sigilo Abandonado',
          text: 'Lukian descobriu de um mercador viajante um dos brasões de sua família, algo que apenas ele ou seus irmãos possuiriam. O mercador disse que recebeu de um homem como Lukian, sulfure, em uma cidade próxima chamada Arvendhal.'
        },
        {
          title: 'O Terceiro Mais Velho',
          text: 'Nas minas abandonadas de Arvendhal, Lukian encontrou seu irmão Luin preso em cristal vermelho. Ao se aproximar, a magia o libertou do estado de estase. Luin foi preso como forma de defesa quando sua vida foi ameaçada por Miriane, que ia sacrificá-lo para um ritual profano.'
        }
      ]
    },
    {
      id: 'adela',
      icon: '💀',
      name: 'Adela Emyrsanis',
      race: 'Osteon (Sereia)',
      class: 'Barda',
      level: 4,
      deity: '',
      attributes: { FOR: 0, DES: 2, CON: 0, INT: 1, SAB: 2, CAR: 4 },
      skills: ['Inspiração', 'Sortuda', 'Perdição'],
      description: 'Uma barda osteon de elegância trágica. Nascida aristocrata de Portsmouth, era parte de uma família secreta de sereias e tritões. Fora dos planos do Conde Asloth, quando o reino se cobriu de necromancia, ela morreu... mas retornou mudada. Como morta-viva, descobriu o dom musical, que agora espalha para quem lhe der ouvidos.',
      mount: {
        name: 'Atchim',
        species: 'Especial - Elemental',
        description: 'Uma faísca misturada com fagulha. Atchim é um elemental composto da energia do fogo e da eletricidade, algo extremamente inusitado. Foi encontrado habitando um velho construto abandonado.'
      },
      story: [
        {
          title: 'Fuga do Necromante',
          text: 'Ficar em Portsmouth, agora Aslothia, não era uma opção, mesmo após sua transformação. Tentando escapar, Adela conheceu Selisse, uma outra fugitiva do reino. Devota de Arsenal, ela a convidou a se tornar parte dos esforços do deus, e a instruiu que fosse até Deheon.'
        },
        {
          title: 'Proposta Fortuita',
          text: 'Adela se reencontrou com Selisse após os eventos em Izmorra. A golem congratulou Adela pelo sucesso até então e ofereceu para que a barda se juntasse ao seu grupo, outros agentes de Arsenal. Adela, no entanto, negou, preferindo ficar na companhia do grupo de Thalgrim.'
        }
      ]
    },
    {
      id: 'grakk',
      icon: '❤',
      name: 'Grakk',
      race: 'Golem (de Carne)',
      class: 'Druida',
      level: 4,
      deity: 'Panteão',
      attributes: { FOR: 3, DES: -1, CON: 3, INT: -1, SAB: 4, CAR: 1 },
      skills: ['Falar com Espíritos', 'Controlar Plantas'],
      description: 'Um construto biológico composto de tecidos corporais costurados, Grakk surgiu de Arton e vive por ela. Tem meses de vida, e ainda está aprendendo o que isso significa, mas brande poderes druídicos instintivos enquanto protege os vivos a todo custo.',
      mount: {
        name: 'Haelga',
        species: 'Bruta',
        description: 'Uma bárbara das uivantes, que ficou sem bando. Resolveu acompanhar os aventureiros por terem poupado sua vida. Grakk tenta levá-la para meios pacíficos. Atualmente está cuidando de Miriane em sua prisão nos arredores de Arvendhal.'
      },
      story: [
        {
          title: 'Nascimento',
          text: 'Grakk surgiu numa floresta do noroeste de Deheon sem aparente explicação. Brotou do chão como um vegetal, mas ergueu-se como gente. Perambulou sem rumo apreciando aquilo que aprenderia a chamar de vida, até encontrar um grupo de aventureiros.'
        },
        {
          title: 'Arsenal',
          text: 'Após desbravar uma cripta tomada por uma ameaça a própria Arton, Grakk foi convidado a se tornar um "soldado" na guerra por vir de Mestre Arsenal. O Deus da guerra lhe conferiu sua bênção, após parecer familiar com quem ele era.'
        },
        {
          title: 'Thyatis',
          text: 'Enquanto seus companheiros participavam do julgamento de Miriane, corrompida pelo Fullgor, Grakk se viu conversando com uma ave oportuna. Após uma decisão favorável à vida de Miriane, o pássaro revela que ensinou a Grakk tempos atrás um conceito: A Esperança.'
        }
      ]
    },
    {
      id: 'litho',
      icon: '🔱',
      name: 'Litho',
      race: 'Duende (planta)',
      class: 'Clérigo',
      level: 4,
      deity: 'Oceano',
      attributes: { FOR: 1, DES: -1, CON: 4, INT: -1, SAB: 5, CAR: -1 },
      skills: [],
      description: 'Litho é uma criatura de origens misteriosas, mas com uma fervorosa dedicação ao mar. Nascido na costa de Khubar, ele ouviu das conchas por onde passava uma missão, e se aventurou em terra em busca de respostas.',
      story: [
        {
          title: 'O Atol',
          text: 'Litho surgiu no Atol das Rocas em Khubar. Ele demorou a se conhecer e perceber. Um coral vivo, sem identidade, mas prestes a criar uma. Litho conviveu com as comunidades locais que o consideravam um ser místico, e o apelidavam de O Vigia.'
        },
        {
          title: 'Chamado das Conchas',
          text: 'Era através das conchas que Litho ouvia o mar e o que ele tinha a lhe dizer. Certa vez, sentiu a voz das conchas diminuindo, e percebeu que não deveria ficar no arquipélago para sempre. Partiu em um navio para o continente, e seguiu o chamado até encontrar Selisse, a golem de Arsenal, que o testou e convidou a se juntar à causa do deus.'
        },
      ]

    },
  ],
  arcs: [
    {
      id: 'arco-1',
      title: 'Arco I: A Cripta de Keen',
      description: 'O grupo investiga uma antiga cripta, reza a lenda, que foi o último descanso do falecido deus da guerra.',
      summary: [
        'Após sofrerem uma emboscada de mortos-vivos nas profundezas da Cripta de Keen, nos arredores de Gorendill, Lukian, Valkar (acompanhado do unicórnio Aron) e o recém-integrado golem de carne Grakk recuaram até o acampamento bárbaro destruído ao lado da sobrevivente Haelga e do contratante anão Thalgrim. Na manhã seguinte, com o desaparecimento inexplicado do companheiro Atem durante a madrugada, uniram-se à expedição dois viajantes recém-chegados: Kaelen, um conjurador amnésico portador de um mapa com o símbolo de Keen, e Asfrig, uma clériga de Beluhga vinda das Uivantes. Motivados a resgatar uma caravana feita refém pelos bárbaros locais, os aventureiros retornaram à cripta e cumpriram as quatro provações de um portal rúnico — promessa e sangue, perda divina, prece ao deus caído e sacrifício de uma arma — para alcançar o salão principal.',
        'Lá dentro, encontraram o desfecho de um ritual profano: o guarda Tim Cutter fora degolado diante de um ser alado enquanto o líder bárbaro era apunhalado pelos reféns. Mesmo após Lukian interromper o fluxo de sangue e Grakk implorar pela vida do bárbaro ferido, a energia corrompida despertou a Lança Selada, o antigo anjo protetor de Keen. Em meio à batalha, tentativas de resgatar a consciência do celestial revelaram apenas visões de tirania e unidade perversa. Diante da ameaça irresistível, Thalgrim abandonou seu disfarce e revelou-se clérigo de Mestre Arsenal, conjurando apoio divino. Após um combate intenso contra a forma metálica do protetor, Valkar desferiu o golpe final; grato pelo fim digno, o anjo implodiu deixando sua lança e um fragmento escuro com veias douradas, recolhido por Kaelen.',
        'De volta à superfície, os comerciantes salvos agradeceram aos heróis, e Igor Dubois entregou a Lukian um brasão idêntico ao de sua família obtido com um homem de chifres em Arvendhal. Logo depois, o próprio Mestre Arsenal surgiu no acampamento, remodelou a forma de Grakk e revelou o verdadeiro perigo: o Fullgor, uma infecção divina de outro mundo que corrompe deuses contra seus fiéis. Proclamando o grupo seus campeões, Arsenal os enviou até a cidade mineradora em ruínas de Arvendhal para recuperar uma alabarda roubada, a Promessa das Cinzas. Com a partida de Asfrig e a permanência temporária de Thalgrim, os aventureiros seguiram viagem com Haelga até Arvendhal, onde recrutaram a violinista osteon Adela Emyrsanis junto ao chafariz central.'
      ],
      sessions: [
        {
          id: 'sessao-1',
          title: '1. Desastre',
          date: '12/02/2026',
          logText: fullgor_01
        },
        {
          id: 'sessao-2',
          title: '2. Frio',
          date: '19/02/2026',
          logText: fullgor_02
        },
        {
          id: 'sessao-3',
          title: '3. Nojo',
          date: '26/02/2026',
          logText: fullgor_03
        },
        {
          id: 'sessao-4',
          title: '4. Ímpeto',
          date: '05/03/2026',
          logText: fullgor_04
        },
        {
          id: 'sessao-5',
          title: '5. Anjo',
          date: '19/03/2026',
          logText: fullgor_05
        },
        {
          id: 'sessao-6',
          title: '6. Mestre Arsenal',
          date: '26/03/2026',
          logText: fullgor_06
        }
      ]
    },
    {
      id: 'arco-2',
      title: 'Arco II: Promessa de Cinzas',
      description: 'Agora recrutados por Mestre Arsenal, o grupo viaja para Arvendhal em busca de um artefato roubado.',
      summary: [
        'Em Arvendhal — cidade decadente erguida com arenito dourado capaz de reter auras mágicas —, os campeões de Arsenal, agora reforçados por Adela Emyrsanis, seguiram o rastro residual da Promessa das Cinzas até o fazendeiro osteon Yorgo. Em troca de informações, capturaram vivo um lagarto perseguidor que atacava os porcos do local e descobriram que, cinco anos antes, um bando de aventureiros carregando a alabarda desaparecera nas antigas minas. Na entrada selada dos túneis, o grupo reativou brevemente um golem escavador colossal para liberar a passagem e resgatou de seu núcleo o pequeno elemental de fogo e eletricidade Atchim, que passou a acompanhar Adela.',
        'Adentrando as galerias subterrâneas infestadas de slarks, os heróis encontraram um calabouço improvisado e libertaram Miriane de Hongari, uma clériga hynne de Thyatis sobrevivente da expedição anterior. Ela revelou que Harok tombara em um abismo e que os demais companheiros — Thaya, Silva e Luin, irmão mais novo de Lukian — haviam se perdido na escuridão. Ao guiá-los até o fundo de um fosso tomado por slarks corrompidos pelo Fullgor, porém, Miriane sumiu nos túneis estreitos. O rastro levou a uma câmara viva onde um portal de ossos e luz dourada, alimentado pelos corpos de Thaya e Silva, alcançava a alabarda flutuante; ali, Miriane revelou sua traição, pregando que o Fullgor seria a verdadeira face do renascimento de Thyatis.',
        'Durante o confronto desesperado, Kaelen descobriu um cristal vermelho de estase e chamou Lukian, que ao tocá-lo libertou seu irmão Luin com vida. Enquanto o grupo fechava o portal e neutralizava a clériga traidora, uma manifestação incompleta do Fullgor — o Avatar da Promessa — caiu na câmara empunhando a alabarda. Somente quando Grakk, guiado por uma visão misteriosa, conseguiu desarmá-la foi possível estilhaçar a entidade e purificar a Promessa das Cinzas. Descobrindo que o próprio Fullgor alimentava os milagres de uma Miriane tomada pelo desespero após a morte de Harok, Valkar presidiu seu julgamento em nome de Khalmyr e decidiu poupá-la, sentenciando-a a viver sob custódia para responder por seus crimes e buscar cura.'
      ],
      sessions: [
        {
          id: 'sessao-7',
          title: '7. Morto',
          date: '03/04/2026',
          logText: fullgor_07
        },
        {
          id: 'sessao-8',
          title: '8. Porcos',
          date: '09/04/2026',
          logText: fullgor_08
        },
        {
          id: 'sessao-9',
          title: '9. Armadilha',
          date: '16/04/2026',
          logText: fullgor_09
        },
        {
          id: 'sessao-10',
          title: '10. Mecanismo',
          date: '08/05/2026',
          logText: fullgor_10
        },
        {
          id: 'sessao-11',
          title: '11. Minas',
          date: '14/05/2026',
          logText: fullgor_11
        },
        {
          id: 'sessao-12',
          title: '12. Slarks',
          date: '28/05/2026',
          logText: fullgor_12
        },
        {
          id: 'sessao-13',
          title: '13. Escuridão',
          date: '04/06/2026',
          logText: fullgor_13
        },
        {
          id: 'sessao-14',
          title: '14. Miriane',
          date: '11/06/2026',
          logText: fullgor_14
        },
        {
          id: 'sessao-15',
          title: '15. Fosso',
          date: '18/06/2026',
          logText: fullgor_15
        },
        {
          id: 'sessao-16',
          title: '16. Estranho',
          date: '25/06/2026',
          logText: fullgor_16
        },
        {
          id: 'sessao-17',
          title: '17. Traição',
          date: '26/06/2026',
          logText: fullgor_17
        },
        {
          id: 'sessao-18',
          title: '18. Catarse',
          date: '03/07/2026',
          logText: fullgor_18
        },
        {
          id: 'sessao-19',
          title: '19. Promessa',
          date: '10/07/2026',
          logText: fullgor_19
        },
        {
          id: 'sessao-20',
          title: '20. Avatar',
          date: '11/07/2026',
          logText: fullgor_20
        },
        {
          id: 'sessao-21',
          title: '21. Cinzas',
          date: '17/07/2026',
          logText: fullgor_21
        },
      ]
    },
    {
      id: 'arco-3',
      title: 'Arco III: Glória à Humanidade',
      description: 'A cidade de Izmorra, famosa por sua joalheria sagrada, ficou silenciosa. É preciso investigar o que cessou as comunicações.',
      summary: [
        'Após retornarem a Arvendhal, Thalgrim reconheceu o grupo oficialmente como campeões de Arsenal e confiou a guarda da Promessa das Cinzas e de Miriane à bárbara Haelga na fazenda de Yorgo. Durante um mês de pausa, Lukian pesquisou a natureza mental e teológica do Fullgor, Grakk encontrou uma tartaruga gigante coberta por um bosque que se tornou companheira e base móvel do grupo, Adela aprofundou sua arte musical e Kaelen investigou seu passado perdido — descobrindo pertencer à linhagem Astan, descender da dragoa Shirsyll e ter um irmão chamado Kalitas. Ao final do interlúdio, Thalgrim convocou os aventureiros para investigar Izmorra, cidade de artesãos anões e medusas que cortara toda comunicação após o desaparecimento dos Irmãos Elias e Torres.',
        'Aproximando-se da fortaleza encravada nas montanhas, os heróis enfrentaram demônios invocados nos portões e encontraram uma população silenciosa, desarmada e tomada pelo medo. À noite, uma célula da seita purista Pureza Divina — que unia o culto a Valkaria e Arsenal sob símbolos profanos — atacou o grupo simultaneamente no estábulo e na estalagem incendiada. Com o auxílio inesperado da caçadora medusa Velmira, que portava no peito uma Gema da Purificação explosiva desativada por Lukian e Atchim, e pelos interrogatórios de um espião capturado (momento que despertou em Kaelen uma dolorosa memória de tortura), descobriu-se que o Frade Kallhast escravizara a cidade e preparava um ritual para o Fullgor no antigo templo anão do topo da montanha.',
        'Guiados por Velmira até as ruínas no Morro do Cachorro, Kaelen e Adela infiltraram-se disfarçados entre os puristas e, com o apoio do guarda anão Herzog, libertaram dezenas de reféns acorrentados diante de uma efígie híbrida de Valkaria e Arsenal. Embora o ataque conjunto tenha frustrado a maior parte dos sacrifícios, as mortes na batalha — culminando com o próprio Kallhast — completaram o ritual e despertaram o Ídolo Fullgori, que arrasou o templo em uma explosão branco-dourada. Coordenando gelo, eletricidade e investidas divinas, o grupo estilhaçou o colosso e libertou Izmorra, que honrou o sacrifício do Irmão Torres e elegeu Velmira como líder interina. Ao partir, Adela recusou um convite de sua antiga mentora, a golem Selisse, preferindo seguir ao lado dos amigos enquanto Thalgrim se juntava ao grupo sobre a tartaruga gigante.'
      ],
      sessions: [
        {
          id: 'entre-aventuras-1',
          title: 'Entre Aventuras',
          date: '23/07/2026',
          logText: fullgor_21_5
        },
        {
          id: 'sessao-22',
          title: '22. Retorno',
          date: '23/07/2026',
          logText: fullgor_22
        },
        {
          id: 'sessao-23',
          title: '23. Marcha',
          date: '30/07/2026',
          logText: fullgor_23
        },
        {
          id: 'sessao-24',
          title: '24. Izmorra',
          date: '06/08/2026',
          logText: fullgor_24
        },
        {
          id: 'sessao-25',
          title: '25. Ambição e Guerra',
          date: '13/08/2026',
          logText: fullgor_25
        },
        {
          id: 'sessao-26',
          title: '26. Portões',
          date: '20/08/2026',
          logText: fullgor_26
        },
        {
          id: 'sessao-27',
          title: '27. Glória à Humanidade',
          date: '27/08/2026',
          logText: fullgor_27
        },
        {
          id: 'sessao-28',
          title: '28. Puristas',
          date: '02/09/2026',
          logText: fullgor_28
        },
        {
          id: 'sessao-29',
          title: '29. Velmira',
          date: '10/09/2026',
          logText: fullgor_29
        },
        {
          id: 'sessao-30',
          title: '30. Tensão',
          date: '17/09/2026',
          logText: fullgor_30
        },
        {
          id: 'sessao-31',
          title: '31. Garganta',
          date: '24/09/2026',
          logText: fullgor_31
        },
        {
          id: 'sessao-32',
          title: '32. Desmorto',
          date: '01/10/2026',
          logText: fullgor_32
        },
        {
          id: 'sessao-33',
          title: '33. Ruína',
          date: '08/10/2026',
          logText: fullgor_33
        },
        {
          id: 'sessao-34',
          title: '34. Contenda',
          date: '15/10/2026',
          logText: fullgor_34
        },
        {
          id: 'sessao-35',
          title: '35. Kallhast',
          date: '22/10/2026',
          logText: fullgor_35
        },
        {
          id: 'sessao-36',
          title: '36. Ídolo',
          date: '29/10/2026',
          logText: fullgor_36
        },
        {
          id: 'sessao-37',
          title: '37. Alívio',
          date: '05/11/2026',
          logText: fullgor_37
        },
        {
          id: 'sessao-38',
          title: '38. Jabuti',
          date: '13/11/2026',
          logText: fullgor_38
        },
      ]
    },
    {
      id: 'arco-4',
      title: 'Arco IV: ???',
      description: 'Thalgrim previu um grande perigo acometendo a cidade de Flor-de-Luna. Os campeões de Arsenal tentarão evitar o desastre na cidade natal de Valkar.',
      summary: [
        'De volta a Arvendhal, o grupo aproveitou semanas de relativa calma para erguer um calabouço, um gabinete arcano e um oratório no dorso da tartaruga gigante, transferindo Miriane para lá depois que Kaelen a convenceu a desistir de tentar morrer para renascer e aceitar ajuda. Valkar enviou por um carteiro goblin uma carta de alerta à sua família em Flor-de-Luna, enquanto Lukian e Luin partiram brevemente até a capital de Deheon em busca de pistas sobre as irmãs desaparecidas, Jasmin e Mirin — descobrindo que o tio Vortigan criava os irmãos menores em Valkaria como se os mais velhos fossem traidores. A trégua acabou quando Thalgrim recebeu uma visão de Arsenal: o Fullgor ameaçava o festival de Lena em Flor-de-Luna, cidade natal de Valkar.',
        'Na viagem apressada, os heróis encontraram o carteiro goblin nos arredores da cidade, convertido pelo Fullgor em um híbrido vegetal enraizado sob uma ilusão serena. Já em Flor-de-Luna, durante os preparativos do festival da colheita, Valkar reencontrou brevemente sua irmã Alina antes de o sino anunciar a descida da Emissária angelical de Lena. Enquanto Valkar mandava Alina proteger os pais, Lukian perfurou a ilusão e revelou a verdade sob as asas de vidro: vinhas espinhentas, ouro e podridão. Desmascarada, a criatura espalhou um pólen doce que enraizou vários moradores na praça até ser destruída em um combate feroz por todo o grupo, dissipando-se sob o aviso: "O Fullgor... nascerá... do esquecido".',
      ],
      sessions: [
        {
          id: 'entre-aventuras-2',
          title: 'Entre Aventuras',
          date: '19/11/2026',
          logText: fullgor_39_5
        },
        {
          id: 'sessao-39',
          title: '39. Presságio',
          date: '19/11/2026',
          logText: fullgor_39
        },
        {
          id: 'sessao-40',
          title: '40. Nova Vida',
          date: '26/11/2026',
          logText: fullgor_40
        },
        {
          id: 'sessao-41',
          title: '41. Festival',
          date: '04/12/2026',
          logText: fullgor_41
        },
        {
          id: 'sessao-42',
          title: '42. Emissária',
          date: '09/12/2026',
          logText: fullgor_42
        },
        {
          id: 'sessao-43',
          title: '43. Atrocidade',
          date: '10/12/2026',
          logText: fullgor_43
        },
        {
          id: 'sessao-44',
          title: '44. Madres',
          date: '17/12/2026',
          logText: fullgor_44
        },
        {
          id: 'sessao-45',
          title: '45. Duende',
          date: '23/12/2026',
          logText: fullgor_45
        },
      ]
    }
  ],
  maps: [
    {
      id: 'deheon',
      title: 'Deheon',
      description: 'O coração do Reinado.',
      image: mapDeheon,
      points: [
        {
          id: 'p1',
          x: 20.8,
          y: 53,
          title: 'Gorendill',
          description: 'Uma vila breve nos limites de Deheon com as Uivantes.'
        },
        {
          id: 'p2',
          x: 23,
          y: 50,
          title: 'Cripta de Keen',
          description: 'Um mítico templo do antigo deus da guerra, oculto nos morros gélidos do oeste de Deheon.'
        },
        {
          id: 'p3',
          x: 30,
          y: 55,
          title: 'Arvendhal',
          description: 'Uma velha cidade mineradora, esquecida quando as minas secaram. O povo carrancudo é rancoroso com a coroa.'
        },
        {
          id: 'p4',
          x: 38,
          y: 58,
          title: 'Izmorra',
          description: 'Antiga cidade de anões e medusas, famosa pelo seu artesanato religioso. Foi salva de uma invasão purista pelos campeões de Arsenal.'
        },
        {
          id: 'p5',
          x: 43.5,
          y: 56,
          title: 'Flor-de-Luna',
          description: 'Uma pequena cidade no meio de um vale cercada por campos floridos. É um local sagrado para Lena, dizem as lendas, e a Deusa por vezes abençoa seus festivais com um emissário sagrado.'
        }
      ]
    },
    {
      id: 'base',
      title: 'Base Tartaruga',
      description: 'Um Kaiju na forma de uma tartaruga gigante.',
      image: mapBase,
      points: [
        {
          id: 'b-p1',
          x: 34,
          y: 47,
          title: 'Calabouço',
          description: 'Uma construção de pedra fria e rígida, com camas de palha igualmente duras para prisioneiros. Um escritório e sala de interrogatório completam a prisão.'
        },
        {
          id: 'b-p2',
          x: 72,
          y: 50,
          title: 'Gabinete Místico',
          description: 'Um salão com um acervo sobre artes arcanas e instrumentos para experimentação e estudo.'
        },
        {
          id: 'b-p3',
          x: 54,
          y: 77,
          title: 'Oratório',
          description: 'Um altar com um mural aos vinte deuses do panteão, alguns mais destacados que outros, e uma vista para o horizonte além da tartaruga.'
        },
        {
          id: 'b-p4',
          x: 55,
          y: 35,
          title: 'Vergel',
          description: 'Um pequeno arvoredo nas costas da tartaruga. É possível estender redes entre os troncos e relaxar sentindo o cheiro da grama e das folhas.'
        },
      ]
    }
  ],
  mapPoints: []
};
