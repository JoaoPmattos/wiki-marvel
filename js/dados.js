/* Conteúdo da wiki. Textos próprios, escritos para este projeto de estudo.
   Datas, edições e autores conferidos em fontes públicas; em criação de personagens,
   o crédito é sempre de coautoria ("co-criou").
   Referências: { id } aponta para um herói (personagens/<id>/); { equipe } para uma equipe (equipes/<id>/).
   fases[]: { anos, titulo, autores, resumo, leia } — cada fase vira um item da lista de leitura. */
window.WIKI = {
  personagens: [
    {
      id: 'homem-aranha', nome: 'Homem-Aranha', alterEgo: 'Peter Parker', grupo: 'rua',
      estreia: 'Amazing Fantasy #15', ano: 1962,
      criadores: 'Stan Lee e Steve Ditko',
      poderes: ['Força e agilidade', 'Sentido-aranha', 'Lança-teias'],
      resumo: 'Estudante picado por uma aranha radioativa que aprende, do jeito mais duro, que grandes poderes trazem grandes responsabilidades.',
      curiosidade: 'Amazing Fantasy era uma revista que ia ser cancelada; o herói ganhou título próprio no ano seguinte.',
      dica: 'Leia a origem de 1962 (são só 11 páginas) e depois pule para a fase do Romita. Se quiser algo moderno, De Volta ao Lar é um ótimo recomeço.',
      leituras: [
        { titulo: 'A Noite em que Gwen Stacy Morreu', ano: 1973, img: 'c-asm-121', autores: 'Gerry Conway, Gil Kane e John Romita Sr.', edicoes: 'The Amazing Spider-Man #121 e #122', porque: 'A história que mostrou que nem o herói consegue salvar todo mundo.' },
        { titulo: 'A Última Caçada de Kraven', ano: 1987, img: 'l-kraven', autores: 'J. M. DeMatteis e Mike Zeck', edicoes: 'Seis partes em três revistas do Aranha', porque: 'Peter é baleado e enterrado vivo. Sombria e psicológica, uma das melhores do personagem.' },
        { titulo: 'De Volta ao Lar', ano: 2001, img: 'l-asm2-30', autores: 'J. Michael Straczynski e John Romita Jr.', edicoes: 'The Amazing Spider-Man vol. 2 #30 a #35', porque: 'Um recomeço maduro, com Peter professor e uma nova ameaça, Morlun.' }
      ],
      fases: [
        { anos: '1962 a 1966', titulo: 'Os anos de Ditko', autores: 'Stan Lee e Steve Ditko', resumo: 'A origem, os primeiros vilões (Doutor Octopus, Duende Verde, Kraven) e a saga do Mestre do Crime, com Peter erguendo as ferragens.', leia: 'Amazing Fantasy #15 e The Amazing Spider-Man #1 a #38' },
        { anos: '1966 a 1973', titulo: 'A fase do Romita', autores: 'Stan Lee e John Romita Sr.', resumo: 'O traço fica mais elegante, Mary Jane aparece de corpo inteiro e o Duende Verde descobre quem é o Aranha.', leia: 'The Amazing Spider-Man #39 em diante' },
        { anos: '1973', titulo: 'A Noite em que Gwen Stacy Morreu', autores: 'Gerry Conway, Gil Kane e John Romita Sr.', resumo: 'A morte de Gwen marca o fim da inocência dos quadrinhos de super-herói.', leia: 'The Amazing Spider-Man #121 e #122' },
        { anos: '1987', titulo: 'A Última Caçada de Kraven', autores: 'J. M. DeMatteis e Mike Zeck', resumo: 'Kraven derrota o Aranha, o enterra vivo e veste o uniforme dele. Peter volta do túmulo.', leia: 'Web of Spider-Man #31 e #32, The Amazing Spider-Man #293 e #294, The Spectacular Spider-Man #131 e #132' },
        { anos: '1988 a 1990', titulo: 'A fase McFarlane', autores: 'David Michelinie e Todd McFarlane', resumo: 'Teias cheias de curvas, poses exageradas e a estreia completa do Venom.', leia: 'The Amazing Spider-Man #298 a #328' },
        { anos: '1994 a 1996', titulo: 'A Saga do Clone', autores: 'Vários autores', resumo: 'Ben Reilly, um clone de Peter, volta à cidade e coloca em dúvida quem é o original. Polêmica, mas famosa.', leia: 'Títulos do Aranha de 1994 a 1996' },
        { anos: '2001', titulo: 'De Volta ao Lar', autores: 'J. Michael Straczynski e John Romita Jr.', resumo: 'Peter vira professor e descobre que os poderes podem ter uma origem mística.', leia: 'The Amazing Spider-Man vol. 2 #30 a #35' },
        { anos: '2007', titulo: 'De Volta ao Preto', autores: 'J. Michael Straczynski e Ron Garney', resumo: 'Depois da Guerra Civil, Tia May é baleada e Peter volta ao uniforme preto, mais duro do que nunca.', leia: 'The Amazing Spider-Man #539 a #543' },
        { anos: '2013 a 2014', titulo: 'Superior Homem-Aranha', autores: 'Dan Slott, Ryan Stegman e Giuseppe Camuncoli', resumo: 'O Doutor Octopus troca de corpo com Peter e tenta ser um Aranha "melhor".', leia: 'Superior Spider-Man #1 a #31' },
        { anos: '2014', titulo: 'Aranhaverso', autores: 'Dan Slott e Olivier Coipel', resumo: 'Aranhas de todas as realidades se juntam contra os Herdeiros, que caçam totens-aranha.', leia: 'The Amazing Spider-Man vol. 3 #9 a #15' }
      ],
      viloes: [
        { nome: 'Duende Verde', ano: 1964, texto: 'Norman Osborn, o inimigo mais pessoal de Peter.' },
        { nome: 'Doutor Octopus', ano: 1963, texto: 'Cientista com quatro braços mecânicos e ego do tamanho deles.' },
        { nome: 'Kraven, o Caçador', ano: 1964, texto: 'Caçador obcecado em provar que é superior ao Aranha.' },
        { nome: 'Venom', ano: 1988, texto: 'O simbionte rejeitado unido a Eddie Brock.' }
      ],
      relacionados: [
        { nome: 'Demolidor', id: 'demolidor', tipo: 'Aliado em Nova York' },
        { nome: 'Justiceiro', id: 'justiceiro', tipo: 'Estreou contra ele' },
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Equipe' },
        { nome: 'Mary Jane Watson', tipo: 'Aliada' },
        { nome: 'Miles Morales', tipo: 'Outro Homem-Aranha' }
      ],
      img: 'homem-aranha', foco: 'center', alt: 'Homem-Aranha saltando de teia contra um fundo amarelo, perseguido por um vilão de garras verdes'
    },
    {
      id: 'wolverine', nome: 'Wolverine', alterEgo: 'James "Logan" Howlett', grupo: 'especiais',
      estreia: 'The Incredible Hulk #181', ano: 1974,
      criadores: 'Roy Thomas, Len Wein e John Romita Sr.',
      poderes: ['Fator de cura', 'Garras de adamantium', 'Sentidos aguçados'],
      resumo: 'Mutante com séculos de história e memória cheia de lacunas. Estreou enfrentando o Hulk e virou a cara dos X-Men a partir da formação de 1975.',
      curiosidade: 'O esqueleto revestido de adamantium foi implantado pelo programa Arma X, e não faz parte dos poderes mutantes dele.',
      dica: 'Comece pela minissérie de 1982, no Japão: é curta, fechada e mostra quem o Logan é sem exigir nada antes.',
      leituras: [
        { titulo: 'Wolverine', ano: 1982, img: 'c-wolverine-1', autores: 'Chris Claremont e Frank Miller', edicoes: 'Minissérie #1 a #4', porque: 'Logan no Japão, entre a honra e a fúria. A melhor porta de entrada.' },
        { titulo: 'Arma X', ano: 1991, img: 'l-mcp-72', autores: 'Barry Windsor-Smith', edicoes: 'Marvel Comics Presents #72 a #84', porque: 'Como o adamantium foi parar nos ossos dele, contado como filme de terror.' },
        { titulo: 'O Velho Logan', ano: 2008, img: 'l-wolv3-66', autores: 'Mark Millar e Steve McNiven', edicoes: 'Wolverine #66 a #72', porque: 'Um futuro em que os vilões venceram e o herói pendurou as garras.' }
      ],
      fases: [
        { anos: '1974', titulo: 'Estreia contra o Hulk', autores: 'Len Wein, Herb Trimpe e John Romita Sr.', resumo: 'Um agente canadense baixinho e mal-humorado aparece para enfrentar o Hulk e o Wendigo.', leia: 'The Incredible Hulk #180 e #181' },
        { anos: '1975 a 1991', titulo: 'Os X-Men de Claremont', autores: 'Len Wein, Dave Cockrum, Chris Claremont e outros', resumo: 'Entra na nova formação dos X-Men e vira o personagem mais popular da equipe.', leia: 'Giant-Size X-Men #1 e Uncanny X-Men a partir do #94' },
        { anos: '1982', titulo: 'A minissérie no Japão', autores: 'Chris Claremont e Frank Miller', resumo: 'Logan luta pelo amor de Mariko e contra a própria natureza selvagem.', leia: 'Wolverine #1 a #4' },
        { anos: '1988', titulo: 'Revista própria em Madripoor', autores: 'Chris Claremont e John Buscema', resumo: 'Como "Caolho", Logan circula por uma ilha de piratas e contrabandistas.', leia: 'Wolverine vol. 2 a partir do #1' },
        { anos: '1991', titulo: 'Arma X', autores: 'Barry Windsor-Smith', resumo: 'O experimento que colocou adamantium no esqueleto dele, contado como terror.', leia: 'Marvel Comics Presents #72 a #84' },
        { anos: '1993', titulo: 'Atrações Fatais', autores: 'Fabian Nicieza e Andy Kubert', resumo: 'Magneto arranca o adamantium do corpo de Logan. Ele descobre que as garras eram de osso.', leia: 'X-Men vol. 2 #25' },
        { anos: '2001 e 2002', titulo: 'Origem', autores: 'Paul Jenkins, Bill Jemas, Joe Quesada e Andy Kubert', resumo: 'Pela primeira vez, a infância de James Howlett no Canadá do século 19.', leia: 'Origin #1 a #6' },
        { anos: '2004 e 2005', titulo: 'Inimigo do Estado', autores: 'Mark Millar e John Romita Jr.', resumo: 'O Tentáculo e a Hidra fazem lavagem cerebral em Logan e o soltam contra os heróis.', leia: 'Wolverine vol. 3 a partir do #20' },
        { anos: '2008', titulo: 'O Velho Logan', autores: 'Mark Millar e Steve McNiven', resumo: 'Num futuro dominado pelos vilões, Logan cruza os Estados Unidos com um Gavião Arqueiro cego.', leia: 'Wolverine #66 a #72' },
        { anos: '2014', titulo: 'A Morte de Wolverine', autores: 'Charles Soule e Steve McNiven', resumo: 'Sem o fator de cura, Logan enfrenta os inimigos de sempre pela última vez.', leia: 'Death of Wolverine #1 a #4' }
      ],
      viloes: [
        { nome: 'Dentes-de-Sabre', ano: 1977, texto: 'Victor Creed, o rival mais antigo e mais violento.' },
        { nome: 'Lady Letal', ano: 1983, texto: 'Yuriko Oyama, que culpa Logan pela tragédia da família.' },
        { nome: 'Ômega Vermelho', ano: 1992, texto: 'Supersoldado russo ligado ao passado apagado de Logan.' }
      ],
      relacionados: [
        { nome: 'X-Men', equipe: 'x-men', tipo: 'Equipe' },
        { nome: 'Capitão América', id: 'capitao-america', tipo: 'Aliado na guerra' },
        { nome: 'Hulk', id: 'hulk', tipo: 'Primeiro adversário' },
        { nome: 'Jean Grey', tipo: 'Aliada' },
        { nome: 'Ciclope', tipo: 'Aliado e rival' }
      ],
      img: 'wolverine', foco: 'center', alt: 'Wolverine de uniforme amarelo e marrom, garras para fora, saltando no meio de destroços'
    },
    {
      id: 'homem-de-ferro', nome: 'Homem de Ferro', alterEgo: 'Tony Stark', grupo: 'vingadores',
      estreia: 'Tales of Suspense #39', ano: 1963,
      criadores: 'Stan Lee, Larry Lieber, Don Heck e Jack Kirby',
      poderes: ['Armadura de alta tecnologia', 'Gênio da engenharia', 'Voo e repulsores'],
      resumo: 'Industrial e inventor que constrói a primeira armadura para escapar de um cativeiro. Membro fundador dos Vingadores.',
      curiosidade: 'Na primeira aparição a armadura era cinza e pesada; a versão vermelha e dourada veio meses depois, desenhada por Steve Ditko.',
      dica: 'Extremis é o melhor começo: seis edições, traço moderno e a origem recontada para o século 21.',
      leituras: [
        { titulo: 'O Demônio na Garrafa', ano: 1979, img: 'l-im-128', autores: 'David Michelinie, Bob Layton e John Romita Jr.', edicoes: 'Iron Man #120 a #128', porque: 'Tony enfrenta o alcoolismo, um dos primeiros temas adultos da editora.' },
        { titulo: 'Extremis', ano: 2005, img: 'l-im4-1', autores: 'Warren Ellis e Adi Granov', edicoes: 'Iron Man vol. 4 #1 a #6', porque: 'Origem atualizada e a base do terceiro filme do herói.' },
        { titulo: 'Guerra Civil', ano: 2006, img: 'l-cw-1', autores: 'Mark Millar e Steve McNiven', edicoes: 'Civil War #1 a #7', porque: 'Tony lidera o lado a favor do registro de heróis, contra o Capitão.' }
      ],
      fases: [
        { anos: '1963', titulo: 'A origem', autores: 'Stan Lee, Larry Lieber, Don Heck e Jack Kirby', resumo: 'Ferido e preso, Tony constrói uma armadura cinza para sobreviver e fugir.', leia: 'Tales of Suspense #39' },
        { anos: '1963 a 1968', titulo: 'A armadura vermelha e dourada', autores: 'Stan Lee, Steve Ditko e Don Heck', resumo: 'O visual clássico aparece e o Mandarim vira o grande inimigo.', leia: 'Tales of Suspense #48 em diante' },
        { anos: '1979', titulo: 'O Demônio na Garrafa', autores: 'David Michelinie, Bob Layton e John Romita Jr.', resumo: 'Justin Hammer sabota a armadura e Tony afunda no alcoolismo.', leia: 'Iron Man #120 a #128' },
        { anos: '1987 e 1988', titulo: 'A Guerra das Armaduras', autores: 'David Michelinie, Bob Layton e Mark Bright', resumo: 'A tecnologia de Stark foi roubada, e Tony sai caçando quem usa as cópias, mesmo entre os heróis.', leia: 'Iron Man #225 a #232' },
        { anos: '2005', titulo: 'Extremis', autores: 'Warren Ellis e Adi Granov', resumo: 'Um vírus de supersoldado força Tony a se fundir com a própria armadura.', leia: 'Iron Man vol. 4 #1 a #6' },
        { anos: '2006', titulo: 'Guerra Civil', autores: 'Mark Millar e Steve McNiven', resumo: 'Tony defende o registro dos heróis e acaba diretor da S.H.I.E.L.D.', leia: 'Civil War #1 a #7' },
        { anos: '2008 a 2012', titulo: 'O Invencível Homem de Ferro', autores: 'Matt Fraction e Salvador Larroca', resumo: 'Tony enfrenta o filho de Obadiah Stane e depois apaga a própria memória para proteger segredos.', leia: 'Invincible Iron Man #1 em diante' }
      ],
      viloes: [
        { nome: 'Mandarim', ano: 1964, texto: 'Gênio do crime com dez anéis de poder.' },
        { nome: 'Justin Hammer', ano: 1979, texto: 'Industrial rival que financia vilões de armadura.' },
        { nome: 'Obadiah Stane', ano: 1982, texto: 'Toma a empresa de Tony e veste o Monge de Ferro.' }
      ],
      relacionados: [
        { nome: 'Capitão América', id: 'capitao-america', tipo: 'Aliado e rival' },
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Equipe' },
        { nome: 'Viúva Negra', id: 'viuva-negra', tipo: 'Estreou como inimiga' },
        { nome: 'Pepper Potts', tipo: 'Aliada' },
        { nome: 'Máquina de Combate', tipo: 'Aliado' }
      ],
      img: 'homem-de-ferro', foco: 'center', alt: 'Homem de Ferro de armadura vermelha e dourada, com o raio repulsor da mão aceso'
    },
    {
      id: 'capitao-america', nome: 'Capitão América', alterEgo: 'Steve Rogers', grupo: 'vingadores',
      estreia: 'Captain America Comics #1', ano: 1941,
      criadores: 'Joe Simon e Jack Kirby',
      poderes: ['Soro do supersoldado', 'Escudo de vibranium', 'Estrategista'],
      resumo: 'Jovem franzino transformado pelo soro do supersoldado durante a Segunda Guerra. Volta décadas depois e passa a liderar os Vingadores.',
      curiosidade: 'Estreou pela Timely Comics, a editora que mais tarde viria a se chamar Marvel.',
      dica: 'Vá direto ao Soldado Invernal: é um thriller de espionagem que funciona mesmo sem conhecer o personagem.',
      leituras: [
        { titulo: 'Império Secreto', ano: 1974, img: 'c-cap-175', autores: 'Steve Englehart e Sal Buscema', edicoes: 'Captain America #169 a #176', porque: 'Uma conspiração no governo faz Steve questionar o que o uniforme representa.' },
        { titulo: 'O Soldado Invernal', ano: 2005, img: 'l-cap5-1', autores: 'Ed Brubaker e Steve Epting', edicoes: 'Captain America vol. 5 #1 a #14', porque: 'Bucky volta como assassino e vira de cabeça para baixo o passado do Capitão.' },
        { titulo: 'A Morte do Capitão América', ano: 2007, img: 'l-cap5-25', autores: 'Ed Brubaker e Steve Epting', edicoes: 'Captain America vol. 5 #25 em diante', porque: 'Depois da Guerra Civil, Steve é baleado na escadaria do tribunal.' }
      ],
      fases: [
        { anos: '1941', titulo: 'A Era de Ouro', autores: 'Joe Simon e Jack Kirby', resumo: 'O soldado do soro estreia já socando Hitler na capa, ao lado do parceiro Bucky.', leia: 'Captain America Comics #1' },
        { anos: '1964', titulo: 'O retorno nos Vingadores', autores: 'Stan Lee e Jack Kirby', resumo: 'Encontrado congelado no gelo, Steve acorda num mundo que não conhece mais.', leia: 'The Avengers #4' },
        { anos: '1974', titulo: 'Império Secreto', autores: 'Steve Englehart e Sal Buscema', resumo: 'Uma conspiração chega à Casa Branca e Steve abandona o uniforme para virar o Nômade.', leia: 'Captain America #169 a #176' },
        { anos: '1987 a 1989', titulo: 'O Capitão', autores: 'Mark Gruenwald e Kieron Dwyer', resumo: 'O governo exige o uniforme de volta; John Walker vira Capitão e Steve vira "o Capitão".', leia: 'Captain America #332 a #350' },
        { anos: '2005', titulo: 'O Soldado Invernal', autores: 'Ed Brubaker e Steve Epting', resumo: 'Bucky estava vivo, com memória apagada, trabalhando como assassino soviético.', leia: 'Captain America vol. 5 #1 a #14' },
        { anos: '2007', titulo: 'A Morte do Capitão América', autores: 'Ed Brubaker e Steve Epting', resumo: 'Steve é assassinado depois da Guerra Civil e Bucky assume o escudo.', leia: 'Captain America vol. 5 #25 em diante' },
        { anos: '2009', titulo: 'Renascimento', autores: 'Ed Brubaker e Bryan Hitch', resumo: 'Steve estava preso no tempo, e a volta dele envolve a Caveira Vermelha.', leia: 'Captain America: Reborn #1 a #6' }
      ],
      viloes: [
        { nome: 'Caveira Vermelha', ano: 1941, texto: 'O nazista que representa tudo contra o que Steve luta.' },
        { nome: 'Barão Zemo', ano: 1964, texto: 'Cientista nazista culpado pela "morte" de Bucky.' },
        { nome: 'Ossos Cruzados', ano: 1989, texto: 'Mercenário brutal a serviço da Caveira.' }
      ],
      relacionados: [
        { nome: 'Homem de Ferro', id: 'homem-de-ferro', tipo: 'Aliado e rival' },
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Líder' },
        { nome: 'Wolverine', id: 'wolverine', tipo: 'Aliado na guerra' },
        { nome: 'Bucky Barnes', tipo: 'Parceiro' },
        { nome: 'Falcão', tipo: 'Parceiro' }
      ],
      img: 'capitao-america', foco: 'center', alt: 'Capitão América de frente, com o escudo nas costas e listras vermelhas ao fundo'
    },
    {
      id: 'thor', nome: 'Thor', alterEgo: 'Thor Odinson', grupo: 'vingadores',
      estreia: 'Journey into Mystery #83', ano: 1962,
      criadores: 'Stan Lee, Larry Lieber e Jack Kirby',
      poderes: ['Deus do trovão', 'Martelo Mjolnir', 'Força e resistência divinas'],
      resumo: 'Príncipe de Asgard, filho de Odin, que aprende humildade vivendo entre humanos. Membro fundador dos Vingadores.',
      curiosidade: 'Nas primeiras histórias Thor dividia o corpo com o médico Donald Blake, que virava o deus ao bater uma bengala no chão.',
      dica: 'Comece por Gorr, o Carniceiro dos Deuses: arco fechado, épico e com uma das melhores artes da editora.',
      leituras: [
        { titulo: 'A Saga de Bill Raio Beta', ano: 1983, img: 'c-thor-337', autores: 'Walt Simonson', edicoes: 'Thor #337 a #340', porque: 'Um alienígena levanta o Mjolnir e se mostra digno. Começo da fase mais celebrada do herói.' },
        { titulo: 'Gorr, o Carniceiro dos Deuses', ano: 2012, img: 'l-thorgot-1', autores: 'Jason Aaron e Esad Ribić', edicoes: 'Thor: God of Thunder #1 a #11', porque: 'Três Thors de épocas diferentes contra um assassino de deuses.' },
        { titulo: 'A Poderosa Thor', ano: 2014, img: 'l-thor4-1', autores: 'Jason Aaron e Russell Dauterman', edicoes: 'Thor (2014) e Mighty Thor (2015)', porque: 'Jane Foster ergue o martelo enquanto luta contra um câncer.' }
      ],
      fases: [
        { anos: '1962 a 1970', titulo: 'Lee e Kirby', autores: 'Stan Lee e Jack Kirby', resumo: 'Do médico Donald Blake aos Contos de Asgard, a mitologia nórdica vira ficção científica cósmica.', leia: 'Journey into Mystery #83 em diante, depois Thor a partir do #126' },
        { anos: '1983 a 1987', titulo: 'Walt Simonson', autores: 'Walt Simonson', resumo: 'Bill Raio Beta, a Saga de Surtur e a volta do tom épico. Para muitos, a melhor fase do Thor.', leia: 'Thor #337 a #382' },
        { anos: '2007 a 2009', titulo: 'Asgard em Oklahoma', autores: 'J. Michael Straczynski e Olivier Coipel', resumo: 'Thor reconstrói Asgard flutuando sobre uma cidadezinha do interior dos EUA.', leia: 'Thor vol. 3 #1 em diante' },
        { anos: '2012 e 2013', titulo: 'Gorr, o Carniceiro dos Deuses', autores: 'Jason Aaron e Esad Ribić', resumo: 'O Thor jovem, o Vingador e o velho rei se unem contra quem mata deuses.', leia: 'Thor: God of Thunder #1 a #11' },
        { anos: '2014 a 2018', titulo: 'Jane Foster, a Poderosa Thor', autores: 'Jason Aaron e Russell Dauterman', resumo: 'Thor perde a dignidade e uma mortal assume o martelo.', leia: 'Thor (2014) #1 em diante e Mighty Thor (2015)' },
        { anos: '2019', titulo: 'A Guerra dos Reinos', autores: 'Jason Aaron e Russell Dauterman', resumo: 'Malekith invade a Terra e todos os heróis entram na guerra de Asgard.', leia: 'War of the Realms #1 a #6' }
      ],
      viloes: [
        { nome: 'Loki', ano: 1962, texto: 'O irmão adotivo, deus da trapaça.' },
        { nome: 'Malekith', ano: 1984, texto: 'Elfo negro que sonha em conquistar os Dez Reinos.' },
        { nome: 'Gorr', ano: 2013, texto: 'O homem que jurou matar todos os deuses.' }
      ],
      relacionados: [
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Fundador' },
        { nome: 'Hulk', id: 'hulk', tipo: 'Aliado e rival' },
        { nome: 'Doutor Estranho', id: 'doutor-estranho', tipo: 'Aliado místico' },
        { nome: 'Jane Foster', tipo: 'Aliada' },
        { nome: 'Odin', tipo: 'Pai' }
      ],
      img: 'thor', foco: 'center', alt: 'Thor de elmo alado e capa vermelha, em pleno golpe no meio de uma batalha na neve'
    },
    {
      id: 'hulk', nome: 'Hulk', alterEgo: 'Bruce Banner', grupo: 'vingadores',
      estreia: 'The Incredible Hulk #1', ano: 1962,
      criadores: 'Stan Lee e Jack Kirby',
      poderes: ['Força sem limite', 'Fica mais forte com a raiva', 'Regeneração'],
      resumo: 'Cientista atingido pela explosão de uma bomba gama que, sob estresse, vira um gigante de força descontrolada.',
      curiosidade: 'Na primeira edição o Hulk era cinza. A cor mudou para verde já na segunda, em parte por problemas de impressão.',
      dica: 'O Imortal Hulk é a melhor porta de entrada moderna: terror, mistério e um Banner que você ainda não conhece.',
      leituras: [
        { titulo: 'Futuro Imperfeito', ano: 1992, img: 'l-hulkfi-1', autores: 'Peter David e George Pérez', edicoes: 'Hulk: Future Imperfect #1 e #2', porque: 'O Hulk encontra o Maestro, a versão dele que governa um futuro em ruínas.' },
        { titulo: 'Planeta Hulk', ano: 2006, img: 'l-hulk3-92', autores: 'Greg Pak e Carlo Pagulayan', edicoes: 'Incredible Hulk vol. 3 #92 a #105', porque: 'Exilado no espaço, o Hulk vira gladiador e depois rei.' },
        { titulo: 'O Imortal Hulk', ano: 2018, img: 'l-imhulk-1', autores: 'Al Ewing e Joe Bennett', edicoes: 'Immortal Hulk #1 a #50', porque: 'O Hulk como história de terror, e uma das séries mais elogiadas da década.' }
      ],
      fases: [
        { anos: '1962', titulo: 'A origem', autores: 'Stan Lee e Jack Kirby', resumo: 'Banner salva um jovem do teste da bomba gama e vira o monstro à noite.', leia: 'The Incredible Hulk #1 a #6' },
        { anos: '1987 a 1998', titulo: 'Os doze anos de Peter David', autores: 'Peter David, Todd McFarlane, Dale Keown e outros', resumo: 'O Hulk cinza de Las Vegas, o Professor Hulk e as várias personalidades de Banner.', leia: 'The Incredible Hulk #331 a #467' },
        { anos: '1992', titulo: 'Futuro Imperfeito', autores: 'Peter David e George Pérez', resumo: 'Num futuro devastado, o Hulk enfrenta o Maestro, a pior versão de si mesmo.', leia: 'Hulk: Future Imperfect #1 e #2' },
        { anos: '2006', titulo: 'Planeta Hulk', autores: 'Greg Pak e Carlo Pagulayan', resumo: 'Os Illuminati mandam o Hulk para o espaço; ele cai em Sakaar e vira gladiador.', leia: 'Incredible Hulk vol. 3 #92 a #105' },
        { anos: '2007', titulo: 'Hulk Contra o Mundo', autores: 'Greg Pak e John Romita Jr.', resumo: 'O Hulk volta à Terra para se vingar dos heróis que o exilaram.', leia: 'World War Hulk #1 a #5' },
        { anos: '2018 a 2021', titulo: 'O Imortal Hulk', autores: 'Al Ewing e Joe Bennett', resumo: 'Banner não consegue morrer, e o Hulk que volta à noite é diferente de tudo.', leia: 'Immortal Hulk #1 a #50' }
      ],
      viloes: [
        { nome: 'Líder', ano: 1964, texto: 'Samuel Sterns, um gênio criado pela mesma radiação gama.' },
        { nome: 'Abominável', ano: 1967, texto: 'Emil Blonsky, mais forte que o Hulk e sem o lado humano.' },
        { nome: 'General Ross', ano: 1962, texto: 'O militar que caça o Hulk há décadas e é pai de Betty.' }
      ],
      relacionados: [
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Fundador' },
        { nome: 'Thor', id: 'thor', tipo: 'Aliado e rival' },
        { nome: 'Wolverine', id: 'wolverine', tipo: 'Enfrentou na estreia' },
        { nome: 'Betty Ross', tipo: 'Aliada' },
        { nome: 'Mulher-Hulk', tipo: 'Prima' }
      ],
      img: 'hulk', foco: 'center', alt: 'Hulk saltando entre prédios de uma cidade escura, com o asfalto rachando embaixo dele'
    },
    {
      id: 'pantera-negra', nome: 'Pantera Negra', alterEgo: "T'Challa", grupo: 'vingadores',
      estreia: 'Fantastic Four #52', ano: 1966,
      criadores: 'Stan Lee e Jack Kirby',
      poderes: ['Erva em forma de coração', 'Traje de vibranium', 'Rei e estrategista'],
      resumo: 'Rei de Wakanda, nação africana mais avançada do planeta, e guardião do título de Pantera Negra.',
      curiosidade: 'É considerado o primeiro super-herói negro dos quadrinhos americanos de grande editora.',
      dica: 'Comece pela fase de Christopher Priest, de 1998: política, humor e um T\'Challa sempre um passo à frente.',
      leituras: [
        { titulo: 'A Fúria da Pantera', ano: 1973, img: 'l-ja-6', autores: 'Don McGregor e Billy Graham', edicoes: 'Jungle Action #6 a #18', porque: 'T\'Challa volta a Wakanda e enfrenta Killmonger numa das primeiras graphic novels em capítulos.' },
        { titulo: 'Pantera Negra de Christopher Priest', ano: 1998, img: 'l-bp3-1', autores: 'Christopher Priest e Mark Texeira', edicoes: 'Black Panther vol. 3 #1 em diante', porque: 'O rei como diplomata e estrategista, contado pelos olhos de um agente atrapalhado.' },
        { titulo: 'Uma Nação Sob Nossos Pés', ano: 2016, img: 'l-bp6-1', autores: 'Ta-Nehisi Coates e Brian Stelfreeze', edicoes: 'Black Panther vol. 6 #1 a #12', porque: 'Wakanda em revolta e um rei que precisa repensar a coroa.' }
      ],
      fases: [
        { anos: '1966', titulo: 'Estreia no Quarteto Fantástico', autores: 'Stan Lee e Jack Kirby', resumo: 'T\'Challa convida o Quarteto a Wakanda só para testá-los em combate.', leia: 'Fantastic Four #52 e #53' },
        { anos: '1973 a 1976', titulo: 'A Fúria da Pantera', autores: 'Don McGregor, Billy Graham e Rich Buckler', resumo: 'Erik Killmonger lidera uma revolta e o rei luta para não perder Wakanda.', leia: 'Jungle Action #6 a #18' },
        { anos: '1998 a 2003', titulo: 'A fase de Christopher Priest', autores: 'Christopher Priest e Mark Texeira', resumo: 'T\'Challa vira um gênio político, narrado pelo agente americano Everett Ross.', leia: 'Black Panther vol. 3 #1 em diante' },
        { anos: '2005', titulo: 'Quem é o Pantera Negra?', autores: 'Reginald Hudlin e John Romita Jr.', resumo: 'A origem recontada, com Wakanda resistindo a uma invasão estrangeira.', leia: 'Black Panther vol. 4 #1 a #6' },
        { anos: '2016 a 2018', titulo: 'Uma Nação Sob Nossos Pés', autores: 'Ta-Nehisi Coates e Brian Stelfreeze', resumo: 'O povo de Wakanda questiona a monarquia e T\'Challa precisa ouvir.', leia: 'Black Panther vol. 6 #1 a #12' }
      ],
      viloes: [
        { nome: 'Killmonger', ano: 1973, texto: 'Erik Stevens, exilado wakandano que quer o trono.' },
        { nome: 'Garra Sônica', ano: 1966, texto: 'Ulysses Klaue, ladrão de vibranium que matou o pai de T\'Challa.' },
        { nome: 'Homem-Macaco', ano: 1969, texto: 'M\'Baku, guerreiro rival que desafia o rei.' }
      ],
      relacionados: [
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Equipe' },
        { nome: 'Quarteto Fantástico', equipe: 'quarteto', tipo: 'Estreou com eles' },
        { nome: 'Capitão América', id: 'capitao-america', tipo: 'Aliado' },
        { nome: 'Shuri', tipo: 'Irmã' },
        { nome: 'Tempestade', tipo: 'Aliada' }
      ],
      img: 'pantera-negra', foco: 'center', alt: 'Pantera Negra sentado no trono de Wakanda, sob faixas verdes e vermelhas'
    },
    {
      id: 'viuva-negra', nome: 'Viúva Negra', alterEgo: 'Natasha Romanoff', grupo: 'vingadores',
      estreia: 'Tales of Suspense #52', ano: 1964,
      criadores: 'Stan Lee, Don Rico e Don Heck',
      poderes: ['Espiã de elite', 'Artes marciais', 'Ferrões nos braceletes'],
      resumo: 'Espiã treinada desde criança na Sala Vermelha soviética que muda de lado e vira agente da S.H.I.E.L.D. e Vingadora.',
      curiosidade: 'Estreou como inimiga do Homem de Ferro. O uniforme preto de hoje só apareceu em 1970, numa revista do Homem-Aranha.',
      dica: 'A fase de Mark Waid e Chris Samnee, de 2016, é ação pura e fácil de acompanhar.',
      leituras: [
        { titulo: 'A Viúva Negra', ano: 1999, img: 'l-bw1-1', autores: 'Devin Grayson e J. G. Jones', edicoes: 'Black Widow #1 a #3', porque: 'Natasha contra Yelena Belova, a nova Viúva treinada no mesmo programa.' },
        { titulo: 'Terra Natal', ano: 2004, img: 'l-bw3-1', autores: 'Richard K. Morgan, Bill Sienkiewicz e Goran Parlov', edicoes: 'Black Widow vol. 3 #1 a #6', porque: 'Natasha descobre que o passado foi ainda pior do que lembrava.' },
        { titulo: 'Viúva Negra de Waid e Samnee', ano: 2016, img: 'l-bw6-1', autores: 'Mark Waid e Chris Samnee', edicoes: 'Black Widow vol. 6 #1 a #12', porque: 'Uma fuga que começa na primeira página e não para.' }
      ],
      fases: [
        { anos: '1964', titulo: 'Espiã contra o Homem de Ferro', autores: 'Stan Lee, Don Rico e Don Heck', resumo: 'Natasha chega aos EUA para sabotar as pesquisas de Tony Stark.', leia: 'Tales of Suspense #52' },
        { anos: '1970', titulo: 'O uniforme preto', autores: 'Stan Lee e John Romita Sr.', resumo: 'Já do lado dos heróis, ela ganha o macacão e os ferrões que viraram marca registrada.', leia: 'The Amazing Spider-Man #86' },
        { anos: '1972 a 1975', titulo: 'Ao lado do Demolidor', autores: 'Gerry Conway, Steve Gerber e Gene Colan', resumo: 'Natasha divide a revista e a vida com Matt Murdock em San Francisco.', leia: 'Daredevil #92 em diante' },
        { anos: '1999', titulo: 'A nova Viúva', autores: 'Devin Grayson e J. G. Jones', resumo: 'Yelena Belova aparece como sucessora russa e a rivalidade começa.', leia: 'Black Widow #1 a #3' },
        { anos: '2004', titulo: 'Terra Natal', autores: 'Richard K. Morgan, Bill Sienkiewicz e Goran Parlov', resumo: 'Natasha investiga o próprio passado e descobre memórias implantadas.', leia: 'Black Widow vol. 3 #1 a #6' },
        { anos: '2014 a 2015', titulo: 'A fase de Edmondson e Noto', autores: 'Nathan Edmondson e Phil Noto', resumo: 'Natasha aceita missões pagas para tentar compensar o que fez como espiã.', leia: 'Black Widow vol. 5 #1 a #20' },
        { anos: '2016', titulo: 'Waid e Samnee', autores: 'Mark Waid e Chris Samnee', resumo: 'Fugitiva da S.H.I.E.L.D., Natasha encara a Sala Vermelha mais uma vez.', leia: 'Black Widow vol. 6 #1 a #12' }
      ],
      viloes: [
        { nome: 'Sala Vermelha', texto: 'O programa soviético que treinou e manipulou Natasha.' },
        { nome: 'Yelena Belova', ano: 1999, texto: 'A outra Viúva, rival antes de virar aliada.' },
        { nome: 'Treinador', ano: 1980, texto: 'Mercenário que copia qualquer estilo de luta.' }
      ],
      relacionados: [
        { nome: 'Vingadores', equipe: 'vingadores', tipo: 'Equipe' },
        { nome: 'Demolidor', id: 'demolidor', tipo: 'Parceiro' },
        { nome: 'Homem de Ferro', id: 'homem-de-ferro', tipo: 'Primeiro adversário' },
        { nome: 'Gavião Arqueiro', tipo: 'Parceiro' },
        { nome: 'Bucky Barnes', tipo: 'Passado na Sala Vermelha' }
      ],
      img: 'viuva-negra', foco: 'center', alt: 'Rosto da Viúva Negra em tons de vermelho, com uma mira de atirador no queixo'
    },
    {
      id: 'demolidor', nome: 'Demolidor', alterEgo: 'Matt Murdock', grupo: 'rua',
      estreia: 'Daredevil #1', ano: 1964,
      criadores: 'Stan Lee e Bill Everett',
      poderes: ['Sentido de radar', 'Sentidos ampliados', 'Artes marciais'],
      resumo: 'Advogado cego de dia e vigilante de Hell\'s Kitchen à noite. Perdeu a visão num acidente que ampliou todos os outros sentidos.',
      curiosidade: 'O uniforme vermelho só apareceu na edição #7; antes ele usava amarelo e preto.',
      dica: 'A fase de Mark Waid, de 2011, é leve e fácil de entrar. Depois disso, A Queda de Murdock.',
      leituras: [
        { titulo: 'Demolidor de Frank Miller', ano: 1979, img: 'c-dd-168', autores: 'Frank Miller e Klaus Janson', edicoes: 'Daredevil #158 a #191', porque: 'Elektra, o Rei do Crime e o tom noir que definiu o herói.' },
        { titulo: 'A Queda de Murdock', ano: 1986, img: 'c-dd-227', autores: 'Frank Miller e David Mazzucchelli', edicoes: 'Daredevil #227 a #233', porque: 'O Rei do Crime descobre a identidade de Matt e desmonta a vida dele.' },
        { titulo: 'Demolidor de Mark Waid', ano: 2011, img: 'l-dd3-1', autores: 'Mark Waid, Paolo Rivera e Marcos Martín', edicoes: 'Daredevil vol. 3', porque: 'Um recomeço mais solar, com desenhos inventivos para o radar.' }
      ],
      fases: [
        { anos: '1964 e 1965', titulo: 'A origem', autores: 'Stan Lee, Bill Everett e Wally Wood', resumo: 'Matt vinga o pai boxeador e, na edição #7, ganha o uniforme vermelho.', leia: 'Daredevil #1 a #7' },
        { anos: '1979 a 1983', titulo: 'Frank Miller', autores: 'Frank Miller e Klaus Janson', resumo: 'Elektra, o Tentáculo, Mercenário e o Rei do Crime: nasce o Demolidor noir.', leia: 'Daredevil #158 a #191' },
        { anos: '1986', titulo: 'A Queda de Murdock', autores: 'Frank Miller e David Mazzucchelli', resumo: 'O Rei do Crime descobre a identidade de Matt e tira tudo dele.', leia: 'Daredevil #227 a #233' },
        { anos: '1998', titulo: 'O Diabo da Guarda', autores: 'Kevin Smith e Joe Quesada', resumo: 'Matt recebe um bebê que pode ser o anticristo e tem a fé posta à prova.', leia: 'Daredevil vol. 2 #1 a #8' },
        { anos: '2001 a 2006', titulo: 'Bendis e Maleev', autores: 'Brian Michael Bendis e Alex Maleev', resumo: 'A identidade de Matt vaza para os jornais e ele se declara rei de Hell\'s Kitchen.', leia: 'Daredevil vol. 2 #26 a #81' },
        { anos: '2006 a 2009', titulo: 'Brubaker e Lark', autores: 'Ed Brubaker e Michael Lark', resumo: 'Começa com Matt preso numa cadeia cheia de gente que ele colocou lá.', leia: 'Daredevil vol. 2 #82 a #119' },
        { anos: '2011 a 2015', titulo: 'Mark Waid', autores: 'Mark Waid, Paolo Rivera, Marcos Martín e Chris Samnee', resumo: 'Um Demolidor que volta a sorrir, sem esquecer o que viveu.', leia: 'Daredevil vol. 3 e vol. 4' },
        { anos: '2019 a 2023', titulo: 'Chip Zdarsky', autores: 'Chip Zdarsky e Marco Checchetto', resumo: 'Matt mata um homem por acidente e repensa o que é ser vigilante.', leia: 'Daredevil (2019) #1 em diante' }
      ],
      viloes: [
        { nome: 'Rei do Crime', ano: 1967, texto: 'Wilson Fisk, chefão do crime de Nova York.' },
        { nome: 'Mercenário', ano: 1976, texto: 'Assassino que nunca erra o alvo.' },
        { nome: 'Tentáculo', texto: 'Clã ninja místico ligado ao passado de Elektra.' }
      ],
      relacionados: [
        { nome: 'Homem-Aranha', id: 'homem-aranha', tipo: 'Aliado em Nova York' },
        { nome: 'Justiceiro', id: 'justiceiro', tipo: 'Rival' },
        { nome: 'Viúva Negra', id: 'viuva-negra', tipo: 'Parceira' },
        { nome: 'Elektra', tipo: 'Aliada e rival' },
        { nome: 'Foggy Nelson', tipo: 'Sócio' }
      ],
      img: 'demolidor', foco: 'center', alt: 'Demolidor de cabeça para baixo, caindo entre prédios de Nova York'
    },
    {
      id: 'justiceiro', nome: 'Justiceiro', alterEgo: 'Frank Castle', grupo: 'rua',
      estreia: 'The Amazing Spider-Man #129', ano: 1974,
      criadores: 'Gerry Conway, John Romita Sr. e Ross Andru',
      poderes: ['Ex-fuzileiro naval', 'Arsenal pesado', 'Tática de guerrilha'],
      resumo: 'Veterano de guerra que perdeu a família num tiroteio da máfia e decidiu travar uma guerra própria contra o crime.',
      curiosidade: 'Estreou como antagonista do Homem-Aranha, contratado pelo Chacal para matá-lo.',
      dica: 'A fase de Garth Ennis e Steve Dillon, de 2000, tem humor ácido; para algo mais pesado, Justiceiro MAX.',
      leituras: [
        { titulo: 'Círculo de Sangue', ano: 1986, img: 'l-pun1-1', autores: 'Steven Grant e Mike Zeck', edicoes: 'The Punisher #1 a #5', porque: 'A primeira revista própria, com Frank preso e caçado.' },
        { titulo: 'Bem-vindo de Volta, Frank', ano: 2000, img: 'l-pun5-1', autores: 'Garth Ennis e Steve Dillon', edicoes: 'The Punisher vol. 5 #1 a #12', porque: 'Violento e engraçado na medida, com a melhor galeria de vilões do personagem.' },
        { titulo: 'Justiceiro MAX', ano: 2004, img: 'l-pun7-1', autores: 'Garth Ennis, Lewis LaRosa e outros', edicoes: 'The Punisher vol. 7 #1 a #60', porque: 'Realista e brutal, sem super-heróis no caminho.' }
      ],
      fases: [
        { anos: '1974', titulo: 'Estreia contra o Aranha', autores: 'Gerry Conway, John Romita Sr. e Ross Andru', resumo: 'Enganado pelo Chacal, o Justiceiro acha que o Aranha é um assassino.', leia: 'The Amazing Spider-Man #129' },
        { anos: '1982', titulo: 'Contra o Demolidor', autores: 'Frank Miller', resumo: 'Os dois vigilantes se enfrentam por causa de uma droga que mata crianças.', leia: 'Daredevil #182 a #184' },
        { anos: '1986', titulo: 'Círculo de Sangue', autores: 'Steven Grant e Mike Zeck', resumo: 'Primeira minissérie própria e o começo do Justiceiro como estrela.', leia: 'The Punisher #1 a #5' },
        { anos: '2000', titulo: 'Bem-vindo de Volta, Frank', autores: 'Garth Ennis e Steve Dillon', resumo: 'Frank volta a Nova York e enfrenta a máfia inteira de uma vez.', leia: 'The Punisher vol. 5 #1 a #12' },
        { anos: '2003', titulo: 'Nascimento', autores: 'Garth Ennis e Darick Robertson', resumo: 'O último período de Frank no Vietnã, quando o Justiceiro já existia.', leia: 'Born #1 a #4' },
        { anos: '2004 a 2008', titulo: 'Justiceiro MAX', autores: 'Garth Ennis e outros', resumo: 'A guerra de Frank contra o crime contada sem limites e sem heróis.', leia: 'The Punisher vol. 7 #1 a #60' }
      ],
      viloes: [
        { nome: 'Retalho', ano: 1976, texto: 'Billy Russo, desfigurado pelo próprio Frank.' },
        { nome: 'Rei do Crime', ano: 1967, texto: 'O chefão que Frank sempre quis derrubar.' },
        { nome: 'Barracuda', ano: 2006, texto: 'Matador brutal e debochado da fase MAX.' }
      ],
      relacionados: [
        { nome: 'Homem-Aranha', id: 'homem-aranha', tipo: 'Estreou contra ele' },
        { nome: 'Demolidor', id: 'demolidor', tipo: 'Rival' },
        { nome: 'Microchip', tipo: 'Parceiro' },
        { nome: 'Nick Fury', tipo: 'Ex-colega de guerra' }
      ],
      img: 'justiceiro', foco: 'center', alt: 'Rosto do Justiceiro na sombra, de olhar duro'
    },
    {
      id: 'doutor-estranho', nome: 'Doutor Estranho', alterEgo: 'Stephen Strange', grupo: 'especiais',
      estreia: 'Strange Tales #110', ano: 1963,
      criadores: 'Stan Lee e Steve Ditko',
      poderes: ['Mestre das artes místicas', 'Olho de Agamotto', 'Viagem astral'],
      resumo: 'Cirurgião arrogante que perde o movimento das mãos e encontra na magia uma nova vocação. Mago Supremo da Terra.',
      curiosidade: 'Segundo o próprio Stan Lee, a ideia do personagem partiu de Steve Ditko.',
      dica: 'O Juramento, de 2006, tem cinco edições e resume tudo: mistério, magia e um Strange médico de novo.',
      leituras: [
        { titulo: 'Doutor Estranho de Ditko', ano: 1963, img: 'l-st-110', autores: 'Stan Lee e Steve Ditko', edicoes: 'Strange Tales #110 a #146', porque: 'Dimensões psicodélicas que ninguém desenhava igual.' },
        { titulo: 'Triunfo e Tormento', ano: 1989, img: 'l-tt', autores: 'Roger Stern e Mike Mignola', edicoes: 'Graphic novel', porque: 'Strange e Doutor Destino descem juntos ao inferno.' },
        { titulo: 'O Juramento', ano: 2006, img: 'l-oath-1', autores: 'Brian K. Vaughan e Marcos Martín', edicoes: 'Doctor Strange: The Oath #1 a #5', porque: 'Um mistério médico e mágico curto, perfeito para começar.' }
      ],
      fases: [
        { anos: '1963 a 1966', titulo: 'Os anos de Ditko', autores: 'Stan Lee e Steve Ditko', resumo: 'O Ancião, Dormammu, Eternidade e as dimensões mais estranhas dos quadrinhos.', leia: 'Strange Tales #110 a #146' },
        { anos: '1973 a 1975', titulo: 'Englehart e Brunner', autores: 'Steve Englehart e Frank Brunner', resumo: 'O Ancião morre e Strange vira Mago Supremo, numa fase cósmica e lisérgica.', leia: 'Marvel Premiere #9 a #14 e Doctor Strange vol. 2 #1 em diante' },
        { anos: '1989', titulo: 'Triunfo e Tormento', autores: 'Roger Stern e Mike Mignola', resumo: 'Strange ajuda o Doutor Destino a resgatar a alma da mãe do inferno.', leia: 'Doctor Strange and Doctor Doom: Triumph and Torment' },
        { anos: '2006 e 2007', titulo: 'O Juramento', autores: 'Brian K. Vaughan e Marcos Martín', resumo: 'Wong está doente e a cura é cobiçada por uma indústria farmacêutica.', leia: 'Doctor Strange: The Oath #1 a #5' },
        { anos: '2015 e 2016', titulo: 'Os Últimos Dias da Magia', autores: 'Jason Aaron e Chris Bachalo', resumo: 'A magia tem um preço, e caçadores de magos querem apagá-la do universo.', leia: 'Doctor Strange vol. 4 #1 em diante' }
      ],
      viloes: [
        { nome: 'Dormammu', ano: 1964, texto: 'Senhor da Dimensão Sombria.' },
        { nome: 'Barão Mordo', ano: 1963, texto: 'Ex-discípulo do Ancião, rival de Strange desde o início.' },
        { nome: 'Pesadelo', ano: 1963, texto: 'Senhor do reino dos sonhos.' }
      ],
      relacionados: [
        { nome: 'Thor', id: 'thor', tipo: 'Aliado místico' },
        { nome: 'Cavaleiro da Lua', id: 'cavaleiro-da-lua', tipo: 'Outro herói sobrenatural' },
        { nome: 'Wong', tipo: 'Aliado' },
        { nome: 'Clea', tipo: 'Aliada' },
        { nome: 'O Ancião', tipo: 'Mestre' }
      ],
      img: 'doutor-estranho', foco: 'center', alt: 'Doutor Estranho de capa vermelha, com a mão erguida e círculos de magia ao redor'
    },
    {
      id: 'cavaleiro-da-lua', nome: 'Cavaleiro da Lua', alterEgo: 'Marc Spector', grupo: 'especiais',
      estreia: 'Werewolf by Night #32', ano: 1975,
      criadores: 'Doug Moench e Don Perlin',
      poderes: ['Avatar de Khonshu', 'Combate corpo a corpo', 'Várias identidades'],
      resumo: 'Ex-mercenário trazido de volta à vida pelo deus egípcio da lua. Divide a mente com outras identidades, como Steven Grant e Jake Lockley.',
      curiosidade: 'Apareceu pela primeira vez como vilão, contratado para caçar o Lobisomem.',
      dica: 'A fase de Warren Ellis, de 2014, tem seis edições quase independentes. Dá para ler uma por dia.',
      leituras: [
        { titulo: 'Moon Knight', ano: 1980, img: 'c-moonknight-1', autores: 'Doug Moench e Bill Sienkiewicz', edicoes: 'Moon Knight #1 em diante', porque: 'A primeira revista própria, com a arte que deu identidade ao herói.' },
        { titulo: 'Moon Knight de Warren Ellis', ano: 2014, img: 'l-mk7-1', autores: 'Warren Ellis e Declan Shalvey', edicoes: 'Moon Knight #1 a #6', porque: 'Histórias curtas e certeiras, com o famoso terno branco.' },
        { titulo: 'Moon Knight de Jeff Lemire', ano: 2016, img: 'c-moonknight-lunatic', autores: 'Jeff Lemire e Greg Smallwood', edicoes: 'Moon Knight (2016) #1 a #14', porque: 'Marc acorda num hospício e não sabe o que é real.' }
      ],
      fases: [
        { anos: '1975', titulo: 'Estreia como caçador', autores: 'Doug Moench e Don Perlin', resumo: 'Contratado para capturar o Lobisomem, Marc acaba mudando de lado.', leia: 'Werewolf by Night #32 e #33' },
        { anos: '1980 a 1984', titulo: 'Moench e Sienkiewicz', autores: 'Doug Moench e Bill Sienkiewicz', resumo: 'A origem com Khonshu e as várias identidades em Nova York.', leia: 'Moon Knight #1 em diante' },
        { anos: '2006', titulo: 'O Fundo do Poço', autores: 'Charlie Huston e David Finch', resumo: 'Marc, quebrado e sozinho, tenta voltar à ativa. Violento e sombrio.', leia: 'Moon Knight vol. 5 #1 a #6' },
        { anos: '2014', titulo: 'Warren Ellis', autores: 'Warren Ellis e Declan Shalvey', resumo: 'O "Senhor Cavaleiro" de terno branco resolve casos estranhos em uma edição cada.', leia: 'Moon Knight (2014) #1 a #6' },
        { anos: '2016 e 2017', titulo: 'Jeff Lemire', autores: 'Jeff Lemire e Greg Smallwood', resumo: 'Hospício, deuses egípcios e identidades em guerra dentro da cabeça de Marc.', leia: 'Moon Knight (2016) #1 a #14' },
        { anos: '2021 em diante', titulo: 'Missão dos Viajantes da Noite', autores: 'Jed MacKay e Alessandro Cappuccio', resumo: 'Marc abre um "templo" e atende quem viaja à noite, sem a voz de Khonshu.', leia: 'Moon Knight (2021) #1 em diante' }
      ],
      viloes: [
        { nome: 'Bushman', ano: 1980, texto: 'O mercenário que matou Marc no Egito.' },
        { nome: 'Khonshu', texto: 'O deus que o salvou e que às vezes é o pior inimigo.' }
      ],
      relacionados: [
        { nome: 'Doutor Estranho', id: 'doutor-estranho', tipo: 'Outro herói sobrenatural' },
        { nome: 'Demolidor', id: 'demolidor', tipo: 'Outro herói de rua' },
        { nome: 'Khonshu', tipo: 'Deus da lua' },
        { nome: 'Marlene Alraune', tipo: 'Aliada' }
      ],
      img: 'cavaleiro-da-lua', foco: 'center', alt: 'Cavaleiro da Lua de capuz branco e olhos azuis, em desenho preto e branco'
    }
  ],

  /* fotos de vilões, coadjuvantes e membros (retratos oficiais do marvel.com, img/p-*.webp) */
  fotos: {
    'Duende Verde': 'p-duende-verde',
    'Doutor Octopus': 'p-doutor-octopus',
    'Kraven, o Caçador': 'p-kraven-o-cacador',
    'Venom': 'p-venom',
    'Dentes-de-Sabre': 'p-dentes-de-sabre',
    'Lady Letal': 'p-lady-letal',
    'Ômega Vermelho': 'p-omega-vermelho',
    'Mandarim': 'p-mandarim',
    'Caveira Vermelha': 'p-caveira-vermelha',
    'Barão Zemo': 'p-barao-zemo',
    'Ossos Cruzados': 'p-ossos-cruzados',
    'Loki': 'p-loki',
    'Malekith': 'p-malekith',
    'Gorr': 'p-gorr',
    'Líder': 'p-lider',
    'Abominável': 'p-abominavel',
    'General Ross': 'p-general-ross',
    'Killmonger': 'p-killmonger',
    'Garra Sônica': 'p-garra-sonica',
    'Homem-Macaco': 'p-homem-macaco',
    'Yelena Belova': 'p-yelena-belova',
    'Treinador': 'p-treinador',
    'Rei do Crime': 'p-rei-do-crime',
    'Mercenário': 'p-mercenario',
    'Retalho': 'p-retalho',
    'Dormammu': 'p-dormammu',
    'Barão Mordo': 'p-barao-mordo',
    'Bushman': 'p-bushman',
    'Khonshu': 'p-khonshu',
    'Ultron': 'p-ultron',
    'Kang': 'p-kang',
    'Thanos': 'p-thanos',
    'Magneto': 'p-magneto',
    'Apocalipse': 'p-apocalipse',
    'Doutor Destino': 'p-doutor-destino',
    'Galactus': 'p-galactus',
    'Toupeira': 'p-toupeira',
    'Mary Jane Watson': 'p-mary-jane-watson',
    'Miles Morales': 'p-miles-morales',
    'Jean Grey': 'p-jean-grey',
    'Ciclope': 'p-ciclope',
    'Pepper Potts': 'p-pepper-potts',
    'Máquina de Combate': 'p-maquina-de-combate',
    'Bucky Barnes': 'p-bucky-barnes',
    'Falcão': 'p-falcao',
    'Jane Foster': 'p-jane-foster',
    'Odin': 'p-odin',
    'Betty Ross': 'p-betty-ross',
    'Mulher-Hulk': 'p-mulher-hulk',
    'Shuri': 'p-shuri',
    'Tempestade': 'p-tempestade',
    'Gavião Arqueiro': 'p-gaviao-arqueiro',
    'Elektra': 'p-elektra',
    'Foggy Nelson': 'p-foggy-nelson',
    'Microchip': 'p-microchip',
    'Nick Fury': 'p-nick-fury',
    'Wong': 'p-wong',
    'Clea': 'p-clea',
    'O Ancião': 'p-o-anciao',
    'Vespa': 'p-vespa',
    'Homem-Formiga': 'p-homem-formiga',
    'Professor Xavier': 'p-professor-xavier',
    'Noturno': 'p-noturno',
    'Vampira': 'p-vampira',
    'Senhor Fantástico': 'p-senhor-fantastico',
    'Mulher Invisível': 'p-mulher-invisivel',
    'Tocha Humana': 'p-tocha-humana',
    'Coisa': 'p-coisa',
    'Justin Hammer': 'p-justin-hammer', 'Obadiah Stane': 'p-obadiah-stane', 'Sala Vermelha': 'p-sala-vermelha', 'Tentáculo': 'p-tentaculo',
    'Barracuda': 'p-barracuda', 'Pesadelo': 'p-pesadelo', 'Sentinelas': 'p-sentinelas', 'Marlene Alraune': 'p-marlene-alraune'
  },

  /* capas oficiais (cdn.marvel.com), id do herói ou da equipe */
  capas: {
    'homem-aranha': [
      { img: 'c-asm-1', titulo: 'The Amazing Spider-Man #1', ano: 1963, nota: 'A primeira revista própria' },
      { img: 'c-asm-121', titulo: 'The Amazing Spider-Man #121', ano: 1973, nota: 'A morte de Gwen Stacy' },
      { img: 'c-asm-129', titulo: 'The Amazing Spider-Man #129', ano: 1974, nota: 'Estreia do Justiceiro' },
      { img: 'c-asm-300', titulo: 'The Amazing Spider-Man #300', ano: 1988, nota: 'Venom aparece por inteiro' }
    ],
    'demolidor': [
      { img: 'c-dd-1', titulo: 'Daredevil #1', ano: 1964, nota: 'A estreia do herói' },
      { img: 'c-dd-168', titulo: 'Daredevil #168', ano: 1981, nota: 'Estreia de Elektra' },
      { img: 'c-dd-181', titulo: 'Daredevil #181', ano: 1982, nota: 'A morte de Elektra' },
      { img: 'c-dd-227', titulo: 'Daredevil #227', ano: 1986, nota: 'Começa A Queda de Murdock' }
    ],
    'justiceiro': [
      { img: 'c-asm-129', titulo: 'The Amazing Spider-Man #129', ano: 1974, nota: 'A estreia, contra o Aranha' },
      { img: 'c-dd-183', titulo: 'Daredevil #183', ano: 1982, nota: 'Frente a frente com o Demolidor' }
    ],
    'wolverine': [
      { img: 'c-xmen-141', titulo: 'X-Men #141', ano: 1981, nota: 'Dias de um Futuro Esquecido' },
      { img: 'c-wolverine-1', titulo: 'Wolverine #1', ano: 1982, nota: 'A minissérie de Claremont e Miller' },
      { img: 'c-hulk-340', titulo: 'The Incredible Hulk #340', ano: 1988, nota: 'O reencontro com o Hulk' }
    ],
    'capitao-america': [
      { img: 'c-avengers-4', titulo: 'The Avengers #4', ano: 1964, nota: 'Volta do gelo para os Vingadores' },
      { img: 'c-cap-175', titulo: 'Captain America #175', ano: 1974, nota: 'O fim do Império Secreto' }
    ],
    'hulk': [
      { img: 'c-hulk-340', titulo: 'The Incredible Hulk #340', ano: 1988, nota: 'Hulk contra Wolverine' },
      { img: 'c-hulk-377', titulo: 'The Incredible Hulk #377', ano: 1991, nota: 'Banner e Hulk numa mente só' }
    ],
    'thor': [
      { img: 'c-avengers-1', titulo: 'The Avengers #1', ano: 1963, nota: 'Fundador dos Vingadores' },
      { img: 'c-thor-337', titulo: 'Thor #337', ano: 1983, nota: 'Começa a fase de Walt Simonson' }
    ],
    'vingadores': [
      { img: 'c-avengers-1', titulo: 'The Avengers #1', ano: 1963, nota: 'Nasce a equipe' },
      { img: 'c-avengers-4', titulo: 'The Avengers #4', ano: 1964, nota: 'O Capitão América volta' },
      { img: 'c-avengers-273', titulo: 'The Avengers #273', ano: 1986, nota: 'O Cerco à Mansão' }
    ],
    'cavaleiro-da-lua': [
      { img: 'c-moonknight-1', titulo: 'Moon Knight #1', ano: 1980, nota: 'A primeira revista própria' },
      { img: 'c-moonknight-lunatic', titulo: 'Moon Knight Vol. 1: Lunatic', ano: 2016, nota: 'A fase de Jeff Lemire' }
    ],
    'quarteto': [
      { img: 'c-ff-1', titulo: 'Fantastic Four #1', ano: 1961, nota: 'A estreia da primeira família' },
      { img: 'c-ff-232', titulo: 'Fantastic Four #232', ano: 1983, nota: 'Começa a fase de John Byrne' }
    ]
  },

  grupos: { vingadores: 'Vingadores', rua: 'Heróis de rua', especiais: 'Mutantes e místicos' },

  equipes: [
    {
      id: 'vingadores', img: 'vingadores', foco: 'center', alt: 'Os Vingadores reunidos em uma arte cheia de heróis, com o Capitão América à frente', nome: 'Vingadores', lema: 'Os maiores heróis da Terra', estreia: 'The Avengers #1', ano: 1963,
      criadores: 'Stan Lee e Jack Kirby',
      resumo: 'Heróis que se juntam para enfrentar ameaças que nenhum deles venceria sozinho. A formação muda o tempo todo, e isso faz parte da graça.',
      formacao: 'Homem de Ferro, Thor, Hulk, Homem-Formiga e Vespa. O Capitão América entra na edição #4.',
      membros: [{ nome: 'Homem de Ferro', id: 'homem-de-ferro' }, { nome: 'Capitão América', id: 'capitao-america' }, { nome: 'Thor', id: 'thor' }, { nome: 'Hulk', id: 'hulk' }, { nome: 'Viúva Negra', id: 'viuva-negra' }, { nome: 'Pantera Negra', id: 'pantera-negra' }, { nome: 'Vespa' }, { nome: 'Homem-Formiga' }],
      fases: [
        { anos: '1963 a 1965', titulo: 'A formação original', autores: 'Stan Lee e Jack Kirby', resumo: 'Loki junta os heróis sem querer; o Capitão volta do gelo e vira o coração da equipe.', leia: 'The Avengers #1 a #16' },
        { anos: '1971 e 1972', titulo: 'A Guerra Kree-Skrull', autores: 'Roy Thomas, Neal Adams e John Buscema', resumo: 'Os Vingadores no meio de uma guerra entre impérios alienígenas.', leia: 'The Avengers #89 a #97' },
        { anos: '1986 e 1987', titulo: 'Sob Cerco', autores: 'Roger Stern e John Buscema', resumo: 'O Barão Zemo reúne vilões e toma a Mansão dos Vingadores.', leia: 'The Avengers #270 a #277' },
        { anos: '2002', titulo: 'Os Supremos', autores: 'Mark Millar e Bryan Hitch', resumo: 'Uma versão realista e moderna que inspirou os filmes.', leia: 'The Ultimates #1 a #13' },
        { anos: '2004 e 2005', titulo: 'A Queda e os Novos Vingadores', autores: 'Brian Michael Bendis, David Finch e outros', resumo: 'A equipe se desfaz e renasce com Aranha e Wolverine na formação.', leia: 'Avengers #500 a #503 e New Avengers #1 em diante' },
        { anos: '2012 a 2015', titulo: 'Jonathan Hickman', autores: 'Jonathan Hickman, Jerome Opeña e outros', resumo: 'Vingadores em escala cósmica, preparando o fim do multiverso.', leia: 'Avengers (2012) e New Avengers (2013)' }
      ],
      leituras: [
        { titulo: 'A Guerra Kree-Skrull', ano: 1971, img: 'l-av-93', autores: 'Roy Thomas e Neal Adams', edicoes: 'The Avengers #89 a #97', porque: 'A primeira grande saga cósmica da equipe.' },
        { titulo: 'Sob Cerco', ano: 1986, img: 'c-avengers-273', autores: 'Roger Stern e John Buscema', edicoes: 'The Avengers #270 a #277', porque: 'Os vilões vencem por um tempo, e a mansão vira campo de batalha.' },
        { titulo: 'Os Supremos', ano: 2002, img: 'l-ult-1', autores: 'Mark Millar e Bryan Hitch', edicoes: 'The Ultimates #1 a #13', porque: 'O visual e o tom que chegaram aos filmes.' }
      ],
      viloes: [
        { nome: 'Ultron', ano: 1968, texto: 'A inteligência artificial que quer substituir a humanidade.' },
        { nome: 'Kang', ano: 1964, texto: 'O conquistador que viaja no tempo.' },
        { nome: 'Thanos', ano: 1973, texto: 'O Titã Louco, obcecado pela Morte.' }
      ]
    },
    {
      id: 'x-men', img: 'x-men', foco: 'center', alt: 'Dezenas de X-Men reunidos, com o Ciclope e o visor vermelho em destaque', nome: 'X-Men', lema: 'Protegendo um mundo que os teme', estreia: 'The X-Men #1', ano: 1963,
      criadores: 'Stan Lee e Jack Kirby',
      resumo: 'Jovens mutantes treinados pelo Professor Xavier para proteger um mundo que tem medo deles. Uma das maiores metáforas sobre preconceito dos quadrinhos.',
      formacao: 'Ciclope, Jean Grey, Fera, Homem de Gelo e Anjo. A formação de 1975 trouxe Tempestade, Noturno, Colossus e Wolverine.',
      membros: [{ nome: 'Wolverine', id: 'wolverine' }, { nome: 'Professor Xavier' }, { nome: 'Ciclope' }, { nome: 'Jean Grey' }, { nome: 'Tempestade' }, { nome: 'Noturno' }, { nome: 'Vampira' }],
      fases: [
        { anos: '1963 a 1970', titulo: 'Os X-Men originais', autores: 'Stan Lee e Jack Kirby', resumo: 'Cinco alunos, Magneto como vilão e a Escola Xavier.', leia: 'The X-Men #1 em diante' },
        { anos: '1975', titulo: 'A segunda gênese', autores: 'Len Wein e Dave Cockrum', resumo: 'Uma formação internacional salva os X-Men originais e a revista renasce.', leia: 'Giant-Size X-Men #1' },
        { anos: '1980 e 1981', titulo: 'Fênix Negra e Futuro Esquecido', autores: 'Chris Claremont e John Byrne', resumo: 'Duas das histórias mais famosas da editora, uma seguida da outra.', leia: 'Uncanny X-Men #129 a #142' },
        { anos: '1995', titulo: 'A Era do Apocalipse', autores: 'Scott Lobdell, Mark Waid e outros', resumo: 'Xavier morre no passado e o mundo vira domínio do Apocalipse.', leia: 'Todos os títulos mutantes de 1995' },
        { anos: '2001 a 2004', titulo: 'Novos X-Men', autores: 'Grant Morrison e Frank Quitely', resumo: 'Uniformes de couro, Genosha destruída e ideias novas a cada edição.', leia: 'New X-Men #114 a #154' },
        { anos: '2004 a 2008', titulo: 'Surpreendentes X-Men', autores: 'Joss Whedon e John Cassaday', resumo: 'Uma "cura" para mutantes e a volta de Kitty Pryde e Colossus.', leia: 'Astonishing X-Men #1 a #24' },
        { anos: '2019', titulo: 'A era de Krakoa', autores: 'Jonathan Hickman, Pepe Larraz e R. B. Silva', resumo: 'Os mutantes fundam uma nação própria numa ilha viva.', leia: 'House of X e Powers of X' }
      ],
      leituras: [
        { titulo: 'A Saga da Fênix Negra', ano: 1980, img: 'l-xm-137', autores: 'Chris Claremont e John Byrne', edicoes: 'Uncanny X-Men #129 a #137', porque: 'Jean Grey ganha um poder grande demais. Uma das histórias mais lembradas da editora.' },
        { titulo: 'Dias de um Futuro Esquecido', ano: 1981, img: 'c-xmen-141', autores: 'Chris Claremont e John Byrne', edicoes: 'Uncanny X-Men #141 e #142', porque: 'Um futuro em que mutantes são caçados, e a viagem no tempo para evitá-lo.' },
        { titulo: 'Deus Ama, o Homem Mata', ano: 1982, img: 'l-mgn-5', autores: 'Chris Claremont e Brent Anderson', edicoes: 'Marvel Graphic Novel #5', porque: 'X-Men e Magneto contra um pregador que prega o ódio aos mutantes.' }
      ],
      viloes: [
        { nome: 'Magneto', ano: 1963, texto: 'Mestre do magnetismo, às vezes inimigo, às vezes aliado.' },
        { nome: 'Apocalipse', ano: 1986, texto: 'O primeiro mutante, que acredita na sobrevivência do mais forte.' },
        { nome: 'Sentinelas', ano: 1965, texto: 'Robôs gigantes criados para caçar mutantes.' }
      ]
    },
    {
      id: 'quarteto', img: 'quarteto', foco: 'center', alt: 'O Quarteto Fantástico de uniforme azul: Senhor Fantástico, Mulher Invisível, Tocha Humana e Coisa', nome: 'Quarteto Fantástico', lema: 'A primeira família da Marvel', estreia: 'Fantastic Four #1', ano: 1961,
      criadores: 'Stan Lee e Jack Kirby',
      resumo: 'Quatro exploradores atingidos por raios cósmicos que viram uma família de aventureiros. A revista que deu início à "Era Marvel".',
      formacao: 'Senhor Fantástico, Mulher Invisível, Tocha Humana e o Coisa.',
      membros: [{ nome: 'Senhor Fantástico' }, { nome: 'Mulher Invisível' }, { nome: 'Tocha Humana' }, { nome: 'Coisa' }],
      fases: [
        { anos: '1961 a 1970', titulo: 'Lee e Kirby', autores: 'Stan Lee e Jack Kirby', resumo: 'Cem edições seguidas que criaram Galactus, o Surfista Prateado, os Inumanos e o Pantera Negra.', leia: 'Fantastic Four #1 a #102' },
        { anos: '1966', titulo: 'A Saga de Galactus', autores: 'Stan Lee e Jack Kirby', resumo: 'O devorador de mundos chega à Terra, e o arauto dele muda de lado.', leia: 'Fantastic Four #48 a #50' },
        { anos: '1981 a 1986', titulo: 'John Byrne', autores: 'John Byrne', resumo: 'O retorno às raízes de ficção científica e aventura em família.', leia: 'Fantastic Four #232 a #293' },
        { anos: '2002 a 2005', titulo: 'Waid e Wieringo', autores: 'Mark Waid e Mike Wieringo', resumo: 'Exploradores primeiro, super-heróis depois, com coração de sobra.', leia: 'Fantastic Four vol. 3 #60 em diante' },
        { anos: '2009 a 2012', titulo: 'Jonathan Hickman', autores: 'Jonathan Hickman, Dale Eaglesham e Steve Epting', resumo: 'Reed tenta "resolver tudo" e funda a Fundação Futuro.', leia: 'Fantastic Four #570 em diante e FF' }
      ],
      leituras: [
        { titulo: 'A Saga de Galactus', ano: 1966, img: 'l-ff-48', autores: 'Stan Lee e Jack Kirby', edicoes: 'Fantastic Four #48 a #50', porque: 'Lee e Kirby no auge, e a estreia do Surfista Prateado.' },
        { titulo: 'Quarteto de John Byrne', ano: 1981, img: 'c-ff-232', autores: 'John Byrne', edicoes: 'Fantastic Four #232 em diante', porque: 'Uma das fases mais queridas, fácil de ler hoje.' },
        { titulo: 'Quarteto de Jonathan Hickman', ano: 2009, img: 'l-ff-570', autores: 'Jonathan Hickman', edicoes: 'Fantastic Four #570 em diante', porque: 'Ideias enormes e uma família que continua no centro.' }
      ],
      viloes: [
        { nome: 'Doutor Destino', ano: 1962, texto: 'Monarca da Latvéria e o maior rival de Reed Richards.' },
        { nome: 'Galactus', ano: 1966, texto: 'O devorador de mundos.' },
        { nome: 'Toupeira', ano: 1961, texto: 'O primeiro vilão do Quarteto, senhor do subterrâneo.' }
      ]
    }
  ],

  slides: [
    { img: 'slide-demolidor', alt: 'Demolidor de vermelho sobre fundo preto, com círculos do sentido de radar', kicker: 'Personagem em destaque', titulo: 'Demolidor', texto: 'O advogado cego que protege Hell\'s Kitchen.', alvo: 'demolidor' },
    { img: 'slide-vingadores', alt: 'Os Vingadores reunidos em uma arte cheia de heróis, com o Capitão América à frente', kicker: 'Trilhas de leitura', titulo: 'Por onde começar', texto: 'Três caminhos prontos para quem nunca leu, veio dos filmes ou quer os clássicos.', alvo: '#comecar' },
    { img: 'slide-xmen', alt: 'Dezenas de X-Men reunidos, com o Ciclope e o visor vermelho em destaque', kicker: 'Equipe', titulo: 'X-Men', texto: 'Mutantes, a Escola Xavier e a formação de 1975.', equipe: 'x-men' },
    { img: 'slide-aranhaverso', alt: 'Homem-Aranha em ação, em arte recente da Marvel', kicker: 'Fases do herói', titulo: 'Homem-Aranha', texto: 'Do Ditko ao Aranhaverso: dez fases para ler em ordem.', alvo: 'homem-aranha' },
    { img: 'slide-homem-de-ferro', alt: 'Homem de Ferro de armadura vermelha e dourada, pronto para o combate', kicker: 'Personagem em destaque', titulo: 'Homem de Ferro', texto: 'Da caverna aos Vingadores.', alvo: 'homem-de-ferro' }
  ],

  criadores: [
    {
      id: 'stan-lee', nome: 'Stan Lee', sigla: 'SL', papel: 'Roteirista e editor', periodo: 'Na Marvel desde 1939',
      bio: 'Foi editor da Marvel nos anos 60 e escreveu as revistas que deram aos heróis problemas de gente comum.',
      obras: ['Fantastic Four #1 (1961), com Jack Kirby', 'Amazing Fantasy #15 (1962), com Steve Ditko', 'The X-Men #1 (1963), com Jack Kirby'],
      cocriou: [{ nome: 'Homem-Aranha', id: 'homem-aranha' }, { nome: 'Homem de Ferro', id: 'homem-de-ferro' }, { nome: 'Thor', id: 'thor' }, { nome: 'Hulk', id: 'hulk' }, { nome: 'Demolidor', id: 'demolidor' }, { nome: 'X-Men', equipe: 'x-men' }]
    },
    {
      id: 'jack-kirby', nome: 'Jack Kirby', sigla: 'JK', papel: 'Desenhista e roteirista', periodo: 'Na Timely desde 1940',
      bio: 'O "Rei" dos quadrinhos. Desenhou a primeira capa do Capitão América e boa parte do universo dos anos 60.',
      obras: ['Captain America Comics #1 (1941), com Joe Simon', 'A Saga de Galactus, Fantastic Four #48 a #50 (1966)', 'The Avengers #1 (1963), com Stan Lee'],
      cocriou: [{ nome: 'Capitão América', id: 'capitao-america' }, { nome: 'Thor', id: 'thor' }, { nome: 'Hulk', id: 'hulk' }, { nome: 'Pantera Negra', id: 'pantera-negra' }, { nome: 'Quarteto Fantástico', equipe: 'quarteto' }, { nome: 'Vingadores', equipe: 'vingadores' }]
    },
    {
      id: 'steve-ditko', nome: 'Steve Ditko', sigla: 'SD', papel: 'Desenhista e roteirista', periodo: 'Marvel nos anos 50 e 60',
      bio: 'Deu ao Homem-Aranha o visual e o jeito de se mover, e criou os mundos psicodélicos do Doutor Estranho.',
      obras: ['Amazing Fantasy #15 (1962), com Stan Lee', 'A saga do Mestre do Crime (1966)', 'Doutor Estranho em Strange Tales (1963 a 1966)'],
      cocriou: [{ nome: 'Homem-Aranha', id: 'homem-aranha' }, { nome: 'Doutor Estranho', id: 'doutor-estranho' }]
    },
    {
      id: 'chris-claremont', nome: 'Chris Claremont', sigla: 'CC', papel: 'Roteirista', periodo: 'X-Men de 1975 a 1991',
      bio: 'Escreveu os X-Men por 16 anos seguidos e transformou uma revista quase cancelada na mais vendida da editora.',
      obras: ['A Saga da Fênix Negra (1980), com John Byrne', 'Dias de um Futuro Esquecido (1981), com John Byrne', 'Wolverine (1982), com Frank Miller'],
      cocriou: [{ nome: 'Vampira' }, { nome: 'Kitty Pryde' }, { nome: 'Gambit' }]
    },
    {
      id: 'frank-miller', nome: 'Frank Miller', sigla: 'FM', papel: 'Roteirista e desenhista', periodo: 'Demolidor de 1979 a 1986',
      bio: 'Levou o Demolidor para as ruas escuras de Nova York e trouxe influência de mangá e de cinema noir.',
      obras: ['Demolidor, Daredevil #158 a #191 (1979 a 1983)', 'A Queda de Murdock (1986), com David Mazzucchelli', 'Wolverine (1982), com Chris Claremont'],
      cocriou: [{ nome: 'Elektra' }]
    },
    {
      id: 'john-romita-sr', nome: 'John Romita Sr.', sigla: 'JR', papel: 'Desenhista e diretor de arte', periodo: 'Homem-Aranha a partir de 1966',
      bio: 'Assumiu o Homem-Aranha depois de Ditko e definiu como Nova York, Mary Jane e o herói ficaram na cabeça de todo mundo.',
      obras: ['The Amazing Spider-Man #39 e #40 (1966), com Stan Lee', 'A Noite em que Gwen Stacy Morreu (1973), arte-final', 'Desenho do uniforme do Wolverine (1974)'],
      cocriou: [{ nome: 'Wolverine', id: 'wolverine' }, { nome: 'Justiceiro', id: 'justiceiro' }]
    }
  ],

  trilhas: [
    {
      id: 'nunca-li', titulo: 'Nunca li quadrinhos', sub: 'Histórias curtas e fechadas, sem precisar saber nada antes.',
      passos: [
        { titulo: 'Amazing Fantasy #15', ano: 1962, texto: 'A origem do Homem-Aranha em 11 páginas.', id: 'homem-aranha' },
        { titulo: 'Wolverine (minissérie)', ano: 1982, texto: 'Quatro edições, começo, meio e fim.', id: 'wolverine' },
        { titulo: 'O Juramento', ano: 2006, texto: 'Doutor Estranho em cinco edições.', id: 'doutor-estranho' },
        { titulo: 'Dias de um Futuro Esquecido', ano: 1981, texto: 'Os X-Men em duas edições.', equipe: 'x-men' }
      ]
    },
    {
      id: 'filmes', titulo: 'Vim dos filmes e séries', sub: 'As histórias em quadrinhos que inspiraram o que você viu na tela.',
      passos: [
        { titulo: 'Extremis', ano: 2005, texto: 'Base do terceiro filme do Homem de Ferro.', id: 'homem-de-ferro' },
        { titulo: 'O Soldado Invernal', ano: 2005, texto: 'Inspirou o segundo filme do Capitão América.', id: 'capitao-america' },
        { titulo: 'Planeta Hulk', ano: 2006, texto: 'O lado gladiador do Hulk visto em Thor: Ragnarok.', id: 'hulk' },
        { titulo: 'Moon Knight de Jeff Lemire', ano: 2016, texto: 'Para quem gostou da série do Cavaleiro da Lua.', id: 'cavaleiro-da-lua' }
      ]
    },
    {
      id: 'classicos', titulo: 'Quero os clássicos', sub: 'Uma viagem pelas eras, das primeiras revistas aos anos 80.',
      passos: [
        { titulo: 'Captain America Comics #1', ano: 1941, texto: 'A Era de Ouro e a estreia do Capitão.', id: 'capitao-america' },
        { titulo: 'A Saga de Galactus', ano: 1966, texto: 'Quarteto Fantástico no auge de Lee e Kirby.', equipe: 'quarteto' },
        { titulo: 'A Saga da Fênix Negra', ano: 1980, texto: 'O auge dos X-Men de Claremont e Byrne.', equipe: 'x-men' },
        { titulo: 'A Queda de Murdock', ano: 1986, texto: 'Miller e Mazzucchelli no Demolidor.', id: 'demolidor' }
      ]
    }
  ],

  sagas: [
    { ano: 1984, titulo: 'Guerras Secretas', autores: 'Jim Shooter e Mike Zeck', edicoes: 'Secret Wars #1 a #12', texto: 'O Beyonder leva heróis e vilões para um planeta distante. O Aranha volta de lá de uniforme preto.', refs: [{ id: 'homem-aranha' }, { equipe: 'vingadores' }, { equipe: 'x-men' }] },
    { ano: 1991, titulo: 'Desafio Infinito', autores: 'Jim Starlin, George Pérez e Ron Lim', edicoes: 'The Infinity Gauntlet #1 a #6', texto: 'Thanos junta as Joias do Infinito e apaga metade do universo com um estalo.', refs: [{ equipe: 'vingadores' }, { id: 'doutor-estranho' }] },
    { ano: 1995, titulo: 'A Era do Apocalipse', autores: 'Scott Lobdell, Mark Waid e outros', edicoes: 'Todos os títulos mutantes', texto: 'Uma realidade inteira onde Xavier morreu jovem e Magneto lidera os X-Men.', refs: [{ equipe: 'x-men' }, { id: 'wolverine' }] },
    { ano: 2005, titulo: 'Dinastia M', autores: 'Brian Michael Bendis e Olivier Coipel', edicoes: 'House of M #1 a #8', texto: 'A Feiticeira Escarlate reescreve a realidade e, no fim, diz "chega de mutantes".', refs: [{ equipe: 'x-men' }, { equipe: 'vingadores' }] },
    { ano: 2006, titulo: 'Guerra Civil', autores: 'Mark Millar e Steve McNiven', edicoes: 'Civil War #1 a #7', texto: 'Uma lei de registro divide os heróis entre o Capitão e o Homem de Ferro.', refs: [{ id: 'capitao-america' }, { id: 'homem-de-ferro' }, { id: 'homem-aranha' }] },
    { ano: 2008, titulo: 'Invasão Secreta', autores: 'Brian Michael Bendis e Leinil Francis Yu', edicoes: 'Secret Invasion #1 a #8', texto: 'Os Skrulls estavam infiltrados entre os heróis havia anos. Quem é quem?', refs: [{ equipe: 'vingadores' }] },
    { ano: 2015, titulo: 'Guerras Secretas', autores: 'Jonathan Hickman e Esad Ribić', edicoes: 'Secret Wars #1 a #9', texto: 'O multiverso acaba e o Doutor Destino reina sobre o que sobrou.', refs: [{ equipe: 'quarteto' }, { equipe: 'vingadores' }] },
    { ano: 2019, titulo: 'A Guerra dos Reinos', autores: 'Jason Aaron e Russell Dauterman', edicoes: 'War of the Realms #1 a #6', texto: 'Malekith invade a Terra com os exércitos dos Dez Reinos.', refs: [{ id: 'thor' }, { equipe: 'vingadores' }] }
  ],

  telas: [
    { tela: 'Homem de Ferro 3', tipo: 'Filme', ano: 2013, hq: 'Extremis', hqAno: 2005, id: 'homem-de-ferro' },
    { tela: 'Capitão América: O Soldado Invernal', tipo: 'Filme', ano: 2014, hq: 'O Soldado Invernal', hqAno: 2005, id: 'capitao-america' },
    { tela: 'Capitão América: Guerra Civil', tipo: 'Filme', ano: 2016, hq: 'Guerra Civil', hqAno: 2006, id: 'capitao-america' },
    { tela: 'Vingadores: Guerra Infinita e Ultimato', tipo: 'Filmes', ano: 2018, hq: 'Desafio Infinito', hqAno: 1991, equipe: 'vingadores' },
    { tela: 'X-Men: Dias de um Futuro Esquecido', tipo: 'Filme', ano: 2014, hq: 'Dias de um Futuro Esquecido', hqAno: 1981, equipe: 'x-men' },
    { tela: 'Logan', tipo: 'Filme', ano: 2017, hq: 'O Velho Logan', hqAno: 2008, id: 'wolverine' },
    { tela: 'Thor: Ragnarok', tipo: 'Filme', ano: 2017, hq: 'Planeta Hulk', hqAno: 2006, id: 'hulk' },
    { tela: 'Thor: Amor e Trovão', tipo: 'Filme', ano: 2022, hq: 'Gorr e A Poderosa Thor', hqAno: 2012, id: 'thor' },
    { tela: 'Pantera Negra', tipo: 'Filme', ano: 2018, hq: 'A Fúria da Pantera', hqAno: 1973, id: 'pantera-negra' },
    { tela: 'Homem-Aranha no Aranhaverso', tipo: 'Animação', ano: 2018, hq: 'Aranhaverso', hqAno: 2014, id: 'homem-aranha' },
    { tela: 'Demolidor', tipo: 'Série', ano: 2015, hq: 'Demolidor de Frank Miller e de Bendis e Maleev', hqAno: 1979, id: 'demolidor' },
    { tela: 'Cavaleiro da Lua', tipo: 'Série', ano: 2022, hq: 'Moon Knight de Jeff Lemire', hqAno: 2016, id: 'cavaleiro-da-lua' }
  ],

  quiz: {
    perguntas: [
      {
        p: 'Você já leu quadrinhos de super-herói?',
        opcoes: [
          { t: 'Nunca, quero começar agora', pontos: { 'nunca-li': 2 } },
          { t: 'Li alguns, faz tempo', pontos: { 'nunca-li': 1, filmes: 1 } },
          { t: 'Leio bastante', pontos: { classicos: 2 } }
        ]
      },
      {
        p: 'O que te trouxe até aqui?',
        opcoes: [
          { t: 'Os filmes e séries', pontos: { filmes: 2 } },
          { t: 'Curiosidade pelos personagens', pontos: { 'nunca-li': 1, filmes: 1 } },
          { t: 'Quero conhecer a história da editora', pontos: { classicos: 2 } }
        ]
      },
      {
        p: 'Que tipo de história você prefere?',
        opcoes: [
          { t: 'Curta, com começo, meio e fim', pontos: { 'nunca-li': 2 } },
          { t: 'Ação moderna, estilo cinema', pontos: { filmes: 2 } },
          { t: 'As que todo mundo cita', pontos: { classicos: 2 } }
        ]
      }
    ]
  },

  guia: [
    { ano: 1939, era: 'Era de Ouro', titulo: 'Marvel Comics #1', texto: 'A Timely lança a revista que apresenta o Tocha Humana original e Namor.' },
    { ano: 1941, era: 'Era de Ouro', titulo: 'Captain America Comics #1', texto: 'O Capitão América estreia já dando um soco em Hitler na capa.' },
    { ano: 1961, era: 'Era de Prata', titulo: 'Fantastic Four #1', texto: 'Começa a "Era Marvel": heróis com problemas de gente comum.' },
    { ano: 1962, era: 'Era de Prata', titulo: 'Amazing Fantasy #15', texto: 'Primeira aparição do Homem-Aranha. No mesmo ano estreiam Hulk e Thor.' },
    { ano: 1963, era: 'Era de Prata', titulo: 'The Avengers #1 e The X-Men #1', texto: 'As duas equipes mais famosas estreiam no mesmo mês.' },
    { ano: 1975, era: 'Era de Bronze', titulo: 'Giant-Size X-Men #1', texto: 'Nova formação internacional: Tempestade, Noturno, Colossus e Wolverine.' },
    { ano: 1980, era: 'Era de Bronze', titulo: 'A Saga da Fênix Negra', texto: 'Uncanny X-Men #129 a #137, uma das histórias mais lembradas da editora.' },
    { ano: 1986, era: 'Era Moderna', titulo: 'Demolidor: A Queda de Murdock', texto: 'Daredevil #227 a #233: a vida de Matt Murdock desmontada peça por peça.' },
    { ano: 2006, era: 'Era Moderna', titulo: 'Guerra Civil', texto: 'Uma lei de registro de heróis coloca o Capitão América contra o Homem de Ferro.' }
  ],

  faq: [
    { p: 'Por onde começo a ler Marvel?', r: 'Escolha um personagem de que você goste e leia uma história fechada dele. O quiz e as trilhas desta página já trazem sugestões em ordem para cada perfil.' },
    { p: 'Preciso ler tudo em ordem?', r: 'Não. A maioria das fases funciona sozinha. Se aparecer um nome que você não conhece, a própria história costuma explicar o necessário.' },
    { p: 'O que é uma "fase" de um herói?', r: 'É o período em que uma mesma equipe criativa cuidou do personagem. Cada fase tem um tom próprio, por isso dá para pular direto para a que mais combina com você.' },
    { p: 'O que são as Eras de Ouro, Prata e Bronze?', r: 'São fases dos quadrinhos americanos. Ouro vai do fim dos anos 30 aos 50, Prata começa nos anos 60 com o Quarteto Fantástico, e Bronze cobre os anos 70 e começo dos 80, com histórias mais adultas.' },
    { p: 'O que é a Terra-616?', r: 'É o nome do universo principal dos quadrinhos da Marvel. Outras realidades ganham outros números, como a Terra-1610, do selo Ultimate.' },
    { p: 'Minha lista de leitura fica salva?', r: 'Fica, mas só neste navegador. As fases que você marca como lidas são guardadas no próprio aparelho, sem cadastro e sem enviar nada para lugar nenhum.' },
    { p: 'Onde ler de forma legal?', r: 'Em bancas, livrarias e lojas de quadrinhos, que vendem edições nacionais e encadernados; em bibliotecas públicas; e no aplicativo oficial de leitura digital da própria Marvel.' },
    { p: 'Este site é oficial da Marvel?', r: 'Não. É um projeto de fã e de estudo de front-end, sem fins comerciais. Personagens, nomes e imagens pertencem aos seus donos.' }
  ]
};
