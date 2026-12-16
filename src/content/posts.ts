import ajustes from "@/assets/blog/ajustes.jpg";
import cuidados from "@/assets/blog/cuidados.jpg";
import medidas from "@/assets/blog/medidas.jpg";
import prova from "@/assets/blog/prova.jpg";
import sobMedida from "@/assets/blog/sob-medida.jpg";
import tecidos from "@/assets/blog/tecidos.jpg";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateLabel: string;
  minutes: number;
  cover: string;
  coverAlt: string;
  body: PostBlock[];
};

// Mais recente primeiro.
const posts: Post[] = [
  {
    slug: "vestido-sob-medida-do-croqui-a-ultima-prova",
    title: "Vestido sob medida: do primeiro croqui à última prova",
    excerpt:
      "Quanto tempo leva, quantas provas são necessárias e o que acontece em cada etapa de uma peça feita só para você.",
    category: "Sob medida",
    date: "2026-12-10",
    dateLabel: "10 de dezembro de 2026",
    minutes: 5,
    cover: sobMedida,
    coverAlt: "Manequim de costura com um vestido vermelho de linho ainda alinhavado",
    body: [
      {
        type: "p",
        text: "Uma peça sob medida não começa na máquina de costura. Começa em uma conversa: para onde você vai usar, como gosta de se sentir na roupa, o que nunca serviu direito nas peças prontas. É dessa conversa que sai o desenho.",
      },
      { type: "h2", text: "1. Conversa e croqui" },
      {
        type: "p",
        text: "Na primeira visita olhamos referências, tocamos nos tecidos e desenhamos juntas. Vale trazer fotos, uma peça de que você goste e o sapato que pretende usar, porque a altura do salto muda o comprimento da barra.",
      },
      { type: "h2", text: "2. Medidas e molde" },
      {
        type: "p",
        text: "Tiramos as medidas do corpo e fazemos um molde só seu. Em peças mais estruturadas, costuramos antes uma prova em tecido simples, para acertar o caimento sem arriscar o tecido definitivo.",
      },
      { type: "h2", text: "3. Provas" },
      {
        type: "p",
        text: "A maioria das peças pede de duas a três provas. Na primeira a roupa ainda está alinhavada e cheia de alfinetes: é o momento de mexer em tudo. Na última, só conferimos barra, fechos e acabamento.",
      },
      { type: "h2", text: "Quando começar" },
      {
        type: "p",
        text: "Para festas e casamentos, o ideal é procurar o ateliê com dois a três meses de antecedência. Assim sobra tempo para escolher o tecido com calma e fazer todas as provas sem correria.",
      },
    ],
  },
  {
    slug: "barra-ajuste-ou-reforma-o-que-vale-a-pena",
    title: "Barra, ajuste ou reforma: o que vale a pena consertar",
    excerpt:
      "Nem toda peça parada no armário está perdida. Veja quais consertos resolvem de verdade e quais não compensam.",
    category: "Consertos",
    date: "2026-12-02",
    dateLabel: "2 de dezembro de 2026",
    minutes: 4,
    cover: ajustes,
    coverAlt: "Barra de calça azul-marinho dobrada e presa com alfinetes sobre a mesa",
    body: [
      {
        type: "p",
        text: "Quase todo mundo tem uma calça comprida demais, uma camisa larga nos ombros ou um vestido que ficou apertado. Antes de doar, vale perguntar: dá para consertar? Na maior parte das vezes, dá.",
      },
      { type: "h2", text: "Consertos que quase sempre compensam" },
      {
        type: "list",
        items: [
          "Barra de calça, saia e vestido, inclusive mantendo a barra original do jeans.",
          "Ajuste de cintura e de lateral em calças, saias e camisas.",
          "Troca de zíper, botões e forro gasto.",
          "Encurtar mangas e alças.",
        ],
      },
      { type: "h2", text: "Consertos que pedem uma avaliação" },
      {
        type: "p",
        text: "Mexer em ombros de blazer, aumentar uma peça que não tem sobra de costura ou mudar o modelo inteiro são trabalhos possíveis, mas mais demorados. Nesses casos olhamos a peça por dentro antes de dar um orçamento.",
      },
      { type: "h2", text: "Uma regra simples" },
      {
        type: "p",
        text: "Se o tecido é bom e você gosta da peça, consertar costuma valer a pena. Se o tecido já está fino, desbotado ou com bolinhas, o ajuste fica bonito por pouco tempo.",
      },
    ],
  },
  {
    slug: "como-tirar-suas-medidas-em-casa",
    title: "Como tirar suas medidas em casa sem erro",
    excerpt:
      "Um passo a passo com fita métrica para busto, cintura, quadril e comprimentos, do jeito que usamos no ateliê.",
    category: "Guias",
    date: "2026-11-24",
    dateLabel: "24 de novembro de 2026",
    minutes: 4,
    cover: medidas,
    coverAlt: "Fita métrica amarela sobre linho cru ao lado de um caderno de anotações",
    body: [
      {
        type: "p",
        text: "Medidas bem tiradas economizam uma prova. Você só precisa de uma fita métrica flexível, um espelho e, se possível, alguém para ajudar nas costas.",
      },
      { type: "h2", text: "Antes de começar" },
      {
        type: "list",
        items: [
          "Use roupa justa e fina, ou só a roupa de baixo que pretende usar com a peça.",
          "Fique em pé, com postura natural, sem encolher a barriga.",
          "A fita deve encostar no corpo sem apertar: um dedo precisa passar por baixo.",
        ],
      },
      { type: "h2", text: "As medidas principais" },
      {
        type: "list",
        items: [
          "Busto: na parte mais cheia, com a fita reta nas costas.",
          "Cintura: na parte mais fina do tronco, geralmente dois dedos acima do umbigo.",
          "Quadril: na parte mais larga, com os pés juntos.",
          "Comprimento: do ombro, junto ao pescoço, até onde a peça deve terminar.",
        ],
      },
      {
        type: "p",
        text: "Anote tudo em centímetros e tire cada medida duas vezes. Se os números forem diferentes, tire uma terceira. No ateliê conferimos tudo de novo, mas chegar com as medidas ajuda muito na hora do orçamento.",
      },
    ],
  },
  {
    slug: "linho-algodao-ou-viscose-como-escolher-o-tecido",
    title: "Linho, algodão ou viscose: como escolher o tecido",
    excerpt:
      "O tecido decide o caimento, o conforto e a durabilidade da roupa. Um guia rápido para não errar na escolha.",
    category: "Tecidos",
    date: "2026-11-12",
    dateLabel: "12 de novembro de 2026",
    minutes: 4,
    cover: tecidos,
    coverAlt: "Pilha de tecidos dobrados em linho, algodão e viscose em tons naturais",
    body: [
      {
        type: "p",
        text: "O mesmo molde vira roupas completamente diferentes dependendo do tecido. Por isso a escolha vem antes do corte, e vale conhecer o comportamento de cada fibra.",
      },
      { type: "h2", text: "Linho" },
      {
        type: "p",
        text: "Fresco, resistente e com textura bonita. Amassa, e isso faz parte do charme. Ótimo para camisas, calças soltas e vestidos de verão.",
      },
      { type: "h2", text: "Algodão" },
      {
        type: "p",
        text: "O mais versátil. Tricoline para camisas, sarja para calças, popeline para vestidos. É fácil de lavar e aceita bem ajustes futuros.",
      },
      { type: "h2", text: "Viscose" },
      {
        type: "p",
        text: "Leve e com muito movimento, cai bem em saias e vestidos fluidos. Pede mais cuidado na lavagem, porque pode encolher e perder a forma.",
      },
      {
        type: "p",
        text: "Na dúvida, traga a ideia da peça e escolhemos juntas. Tocar o tecido e vê-lo sobre o corpo resolve mais do que qualquer foto.",
      },
    ],
  },
  {
    slug: "como-se-preparar-para-a-primeira-prova",
    title: "Como se preparar para a primeira prova",
    excerpt:
      "O que levar, o que vestir e o que observar no espelho para aproveitar bem o momento mais importante da peça.",
    category: "Sob medida",
    date: "2026-10-28",
    dateLabel: "28 de outubro de 2026",
    minutes: 3,
    cover: prova,
    coverAlt: "Máquina de costura antiga sobre mesa de madeira com linho cru e linha vermelha",
    body: [
      {
        type: "p",
        text: "A primeira prova é quando a roupa sai do papel. Ela ainda está alinhavada, com sobras de tecido e alfinetes, e é exatamente por isso que tudo pode ser ajustado.",
      },
      { type: "h2", text: "O que levar" },
      {
        type: "list",
        items: [
          "O sapato que você vai usar com a peça.",
          "A roupa de baixo certa, principalmente o sutiã.",
          "Acessórios que mudam o caimento, como cinto ou meia-calça.",
        ],
      },
      { type: "h2", text: "O que observar" },
      {
        type: "p",
        text: "Sente, levante os braços, caminhe. A roupa precisa funcionar em movimento, não só parada na frente do espelho. Se algo incomoda, fale na hora: apertado no braço, decote alto, barra comprida. É para isso que a prova existe.",
      },
    ],
  },
  {
    slug: "cinco-cuidados-para-a-roupa-durar-mais",
    title: "Cinco cuidados para a roupa durar muito mais",
    excerpt:
      "Pequenos hábitos na hora de lavar, secar e guardar que evitam a maior parte dos consertos que chegam ao ateliê.",
    category: "Cuidados",
    date: "2026-10-15",
    dateLabel: "15 de outubro de 2026",
    minutes: 3,
    cover: cuidados,
    coverAlt: "Camisas claras e azul-marinho passadas, penduradas em cabides de madeira",
    body: [
      {
        type: "p",
        text: "Boa parte das peças que chegam para conserto poderia ter durado mais com cuidados simples. Estes são os cinco que mais fazem diferença.",
      },
      {
        type: "list",
        items: [
          "Leia a etiqueta antes da primeira lavagem, não depois do estrago.",
          "Feche zíperes e vire a peça do avesso antes de lavar.",
          "Seque à sombra: o sol direto desbota e resseca o tecido.",
          "Guarde malhas dobradas e camisas em cabides largos.",
          "Conserte cedo. Um ponto solto hoje é uma costura aberta na semana que vem.",
        ],
      },
      {
        type: "p",
        text: "E quando algo descosturar, soltar ou apertar, traga a peça. Quanto antes o conserto, mais simples ele é.",
      },
    ],
  },
];

export function getAllPosts(): Post[] {
  return posts;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getCategories(): string[] {
  return Array.from(new Set(posts.map((post) => post.category)));
}

export function getRelatedPosts(slug: string, count: number): Post[] {
  const current = getPost(slug);
  const others = posts.filter((post) => post.slug !== slug);
  const sameCategory = others.filter((post) => post.category === current?.category);
  const rest = others.filter((post) => post.category !== current?.category);
  return [...sameCategory, ...rest].slice(0, count);
}
