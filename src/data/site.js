const media = (path) => `${import.meta.env.BASE_URL}media/${path}`;

export const site = {
  name: "AECRRU",
  legalName:
    "Agostinho Emanuel Construção, Remodelação, Reabilitação, Unip. Lda.",
  founded: 2017,
  email: "geral@aecrru.pt",
  phone: { display: "+351 211 607 204", href: "tel:+351211607204" },
  mobile: { display: "+351 910 892 786", href: "tel:+351910892786" },
  address: {
    lines: [
      "Est. Vale Mourão",
      "Rua da Bica N.º 1",
      "2635-228 Rio de Mouro",
      "Sintra, Portugal",
    ],
    mapsUrl: "https://goo.gl/maps/n6s4yYFqn47iHgXN6",
  },
  hours: "Segunda a sexta-feira, das 9h às 18h",
  socials: {
    facebook: "https://www.facebook.com/AECRRU",
    instagram: "https://www.instagram.com/aecrru/",
  },
  media: {
    icon: media("icon.png"),
    qr: media("qrcode.png"),
  },
};

export const navLinks = [
  { to: "/", label: "Início" },
  { to: "/quem-somos", label: "Quem Somos" },
  { to: "/areas-de-intervencao", label: "Áreas de Intervenção" },
  { to: "/contactos", label: "Contactos" },
];

export const pageMeta = {
  "/": { title: "AECRRU | Construção, Remodelação e Reabilitação" },
  "/quem-somos": { title: "Quem Somos | AECRRU" },
  "/areas-de-intervencao": { title: "Áreas de Intervenção | AECRRU" },
  "/contactos": { title: "Contactos | AECRRU" },
};

export const notFoundMeta = {
  title: "Página não encontrada | AECRRU",
};

export const heroSlides = [
  {
    src: media("work-type-3/type3-21.jpg"),
    alt: "Moradia contemporânea com fachada branca e caixilharia escura",
  },
  {
    src: media("work-type-3/type3-18.jpeg"),
    alt: "Moradia moderna com telhado plano e grandes envidraçados",
  },
  {
    src: media("work-type-3/type3-03.jpg"),
    alt: "Espaço exterior com piscina e zona de lazer",
  },
  {
    src: media("work-type-3/type3-11.jpeg"),
    alt: "Habitação moderna em betão com formas escultóricas",
  },
  {
    src: media("work-type-3/type3-09.jpeg"),
    alt: "Bomba de betão em obra contra um céu azul",
  },
  {
    src: media("work-type-3/type3-08.jpeg"),
    alt: "Andaimes numa fachada em reabilitação",
  },
];

export const metrics = [
  { value: "2017", label: "Ano de fundação" },
  { value: "PME", label: "Estrutura jovem e ágil" },
  { value: "4", label: "Áreas principais" },
];

export const capabilities = [
  {
    index: "01",
    title: "Construção",
    text: "Execução de edifícios comerciais, industriais e residenciais, com foco em rigor, prazo e qualidade.",
  },
  {
    index: "02",
    title: "Remodelação",
    text: "Intervenções orientadas para valorizar, modernizar e adaptar os espaços à forma como são vividos.",
  },
  {
    index: "03",
    title: "Reabilitação",
    text: "Recuperação e adaptação de edifícios públicos, privados e património construído, com soluções eficientes e atuais.",
  },
];

export const values = [
  "Excelência",
  "Eficiência",
  "Rigor",
  "Qualidade",
  "Satisfação do cliente",
];

export const about = {
  lead: "Agostinho Emanuel Construção, Remodelação & Reabilitação, Unipessoal Lda. é uma jovem PME, fundada em 2017, com grande foco na excelência e na satisfação do cliente.",
  paragraphs: [
    "Desenvolvemos as nossas atividades de construção de edifícios, bem como remodelação e reabilitação de edifícios comerciais, industriais, públicos e residenciais.",
    "Somos uma empresa em franco crescimento e em constante evolução e adaptação aos meios e recursos modernos.",
  ],
  valuesIntro:
    "Os nossos valores assentam numa base sólida de trabalho árduo em prol da excelência, eficiência e satisfação plena do cliente.",
  valuesNote:
    "Somos uma equipa jovem, qualificada e motivada. Trabalhamos em conjunto com os nossos parceiros e primamos pelo rigor e qualidade no trabalho que executamos.",
};

const buildGallery = (title, files, coverAlt) => {
  const total = files.length;
  return files.map((file, index) => ({
    src: media(file),
    alt:
      index === 0
        ? coverAlt
        : `${title} — obra AECRRU, fotografia ${index + 1} de ${total}`,
  }));
};

const workType1Files = [
  "work-type-1/type1-03.JPG",
  "work-type-1/type1-01.JPG",
  "work-type-1/type1-02.JPG",
  "work-type-1/type1-04.JPG",
  "work-type-1/type1-05.JPG",
  "work-type-1/type1-06.jpeg",
  "work-type-1/type1-07.jpeg",
  "work-type-1/type1-08.jpg",
  "work-type-1/type1-09.jpeg",
];

const workType2Files = [
  "work-type-2/type2-03.jpeg",
  "work-type-2/type2-01.jpeg",
  "work-type-2/type2-02.jpeg",
];

const workType3Files = [
  "work-type-3/type3-18.jpeg",
  "work-type-3/type3-21.jpg",
  "work-type-3/type3-01.jpg",
  "work-type-3/type3-02.jpg",
  "work-type-3/type3-03.jpg",
  "work-type-3/type3-04.jpg",
  "work-type-3/type3-05.jpg",
  "work-type-3/type3-06.jpg",
  "work-type-3/type3-07.jpeg",
  "work-type-3/type3-08.jpeg",
  "work-type-3/type3-09.jpeg",
  "work-type-3/type3-10.jpg",
  "work-type-3/type3-11.jpeg",
  "work-type-3/type3-12.jpeg",
  "work-type-3/type3-13.jpeg",
  "work-type-3/type3-14.jpeg",
  "work-type-3/type3-15.jpeg",
  "work-type-3/type3-16.jpeg",
  "work-type-3/type3-17.jpeg",
  "work-type-3/type3-19.jpeg",
  "work-type-3/type3-20.jpeg",
  "work-type-3/type3-22.jpeg",
];

const workType4Files = [
  "work-type-4/type4-04.jpg",
  "work-type-4/type4-01.JPG",
  "work-type-4/type4-02.jpg",
  "work-type-4/type4-03.jpg",
  "work-type-4/type4-05.jpg",
];

export const workSections = [
  {
    id: "workType1",
    index: "01",
    chipTitle: "Comerciais e Industriais",
    title: "Edifícios Comerciais e Industriais",
    description:
      "Projetos orientados para desempenho técnico, imagem corporativa e durabilidade dos espaços.",
    gallery: buildGallery(
      "Edifícios Comerciais e Industriais",
      workType1Files,
      "Interior de espaço comercial renovado, com mobiliário colorido e balcão ao fundo",
    ),
  },
  {
    id: "workType2",
    index: "02",
    chipTitle: "Espaços Públicos",
    title: "Edifícios e Espaços Públicos",
    description:
      "Intervenções em contexto público com atenção a uso intensivo, segurança e continuidade operacional.",
    gallery: buildGallery(
      "Edifícios e Espaços Públicos",
      workType2Files,
      "Corredor de centro comercial com lojas e iluminação embutida",
    ),
  },
  {
    id: "workType3",
    index: "03",
    chipTitle: "Residenciais",
    title: "Edifícios Residenciais",
    description:
      "Execução e valorização de espaços habitacionais com detalhe construtivo e conforto no centro da decisão.",
    gallery: buildGallery(
      "Edifícios Residenciais",
      workType3Files,
      "Moradia moderna com telhado plano e grandes envidraçados",
    ),
  },
  {
    id: "workType4",
    index: "04",
    chipTitle: "Reabilitação e Remodelação",
    title: "Reabilitação e Remodelação",
    description:
      "Atualização de edifícios existentes com soluções mais eficientes, funcionais e contemporâneas.",
    gallery: buildGallery(
      "Reabilitação e Remodelação",
      workType4Files,
      "Moradia reabilitada com revestimento branco e telhado de telha",
    ),
  },
];

export const contactIntro = [
  "Estamos ao seu dispor de segunda a sexta-feira, das 9h às 18h.",
  "Fale connosco para pedidos de orçamento, esclarecimentos técnicos ou acompanhamento de obra.",
];
