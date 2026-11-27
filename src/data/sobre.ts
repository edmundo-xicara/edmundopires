import type { Localized } from "./home";

/** A photo pinned beside a chapter. `logo` frames it on white instead of cropping it to fill. */
export type SobrePhoto = {
  src: string;
  alt: Localized;
  caption: Localized;
  shape?: "portrait" | "wide" | "photo"; // 4:5, 4:3, 3:2
  logo?: boolean;
  /** Clicking the photo opens this page in a new tab */
  href?: string;
  credit?: { author: string; href: string; license: string; licenseHref: string };
};

export type SobreCert = { title: Localized; courses: number; hours: number; date: Localized; href: string };

export type SobreChannel = { name: string; avatar: string; role: Localized };

/** One chapter of the story. In `text`, **words** are set in bold. */
export type SobreChapter = {
  id: string;
  years: string;
  place: Localized;
  title: Localized;
  text: Localized[];
  note?: Localized;
  photos: SobrePhoto[];
  certs?: SobreCert[];
  channels?: SobreChannel[];
  route?: boolean;
};

export const sobreChapters: SobreChapter[] = [
  {
    id: "vicosa",
    years: "2019",
    place: { pt: "Viçosa, MG", en: "Viçosa, Brazil" },
    title: { pt: "Um ano de física", en: "A year of physics" },
    text: [
      {
        pt: "Saí de Lafaiete para estudar Física na **UFV**. Fiquei um ano. Não virei físico, mas aprendi a desmontar um problema até entender como ele funciona por dentro.",
        en: "I left Lafaiete to study Physics at **UFV**, the Federal University of Viçosa. I stayed one year. I didn't become a physicist, but I learned to take a problem apart until I understand how it works inside.",
      },
    ],
    route: true,
    photos: [
      {
        src: "/sobre/ufv-predio-principal.webp",
        alt: { pt: "Prédio principal da UFV, com palmeiras imperiais em volta", en: "UFV's main building, surrounded by royal palms" },
        caption: { pt: "o prédio principal", en: "the main building" },
        shape: "wide",
        credit: {
          author: "Mateus S. Figueiredo",
          href: "https://commons.wikimedia.org/wiki/File:Universidade_Federal_de_Vi%C3%A7osa_-_Pr%C3%A9dio_principal,_2015.jpg",
          license: "CC BY-SA 4.0",
          licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
        },
      },
      {
        src: "/sobre/ufv-quatro-pilastras.webp",
        alt: { pt: "As Quatro Pilastras, portão de entrada da UFV", en: "The Quatro Pilastras, UFV's entrance gate" },
        caption: { pt: "as Quatro Pilastras", en: "the Quatro Pilastras gate" },
        shape: "wide",
        credit: {
          author: "Josue Marinho",
          href: "https://commons.wikimedia.org/wiki/File:Vi%C3%A7osa_MG_Brasil_-_Universidade_Federal_de_Vi%C3%A7osa_-_panoramio.jpg",
          license: "CC BY 3.0",
          licenseHref: "https://creativecommons.org/licenses/by/3.0/",
        },
      },
    ],
  },
  {
    id: "pandemia",
    years: "2020 – 2023",
    place: { pt: "De volta a Lafaiete", en: "Back in Lafaiete" },
    title: { pt: "A pandemia virou escola", en: "The pandemic became school" },
    text: [
      {
        pt: "Voltei para casa e, com o mundo parado, comecei a programar com cursos online, a maioria na **Alura**. Não parei mais: segui estudando mesmo depois de começar a trabalhar, de Python a React.",
        en: "I went back home and, with the world on pause, started learning to code through online courses, mostly at **Alura**. I never stopped: I kept studying even after I started working, from Python to React.",
      },
      {
        pt: "Também entrei em **Ciência da Computação** pelo Descomplica. Tranquei o curso para me dedicar aos projetos que já estavam acontecendo.",
        en: "I also enrolled in **Computer Science** at Descomplica. I paused the degree to focus on the projects that were already happening.",
      },
    ],
    note: { pt: "3 formações, 19 cursos, 188 horas", en: "3 tracks, 19 courses, 188 hours" },
    photos: [
      {
        src: "/logos/alura.svg",
        alt: { pt: "Logo da Alura", en: "Alura logo" },
        caption: { pt: "onde comecei", en: "where I started" },
        shape: "wide",
        logo: true,
      },
    ],
    certs: [
      {
        title: { pt: "Python com Orientação a Objetos", en: "Object-Oriented Python" },
        courses: 9,
        hours: 93,
        date: { pt: "set 2022", en: "Sep 2022" },
        href: "https://cursos.alura.com.br/degree/certificate/8d97a54c-8649-4bf8-8846-8c4704965228",
      },
      {
        title: { pt: "Aplicações Web Acessíveis", en: "Accessible Web Applications" },
        courses: 3,
        hours: 20,
        date: { pt: "mar 2023", en: "Mar 2023" },
        href: "https://cursos.alura.com.br/degree/certificate/10311e51-0852-4fe5-949e-07fcf28a1f4e",
      },
      {
        title: { pt: "React com TypeScript", en: "React with TypeScript" },
        courses: 7,
        hours: 75,
        date: { pt: "jul 2023", en: "Jul 2023" },
        href: "https://cursos.alura.com.br/degree/certificate/00b12d67-f637-48af-b595-998f2ca2fd6e",
      },
    ],
  },
  {
    id: "tinocando",
    years: "2022 – 2025",
    place: { pt: "YouTube", en: "YouTube" },
    title: { pt: "Três anos dentro de um canal grande", en: "Three years inside a big channel" },
    text: [
      {
        pt: "No **TinocandoTV** comecei na pesquisa e acabei coordenando o andamento do canal inteiro: pauta, roteiro, produção e prazo. Foi lá que escrevi minhas primeiras automações de verdade, porque a rotina de um canal desse tamanho pedia.",
        en: "At **TinocandoTV** I started in research and ended up coordinating the whole channel: topics, scripts, production and deadlines. That's where I wrote my first real automations, because the routine of a channel that size called for them.",
      },
      { pt: "No caminho peguei freelas para outros canais.", en: "Along the way I freelanced for other channels." },
    ],
    channels: [
      { name: "TinocandoTV", avatar: "/channels/tino-avatar.webp", role: { pt: "3 anos", en: "3 years" } },
      { name: "Estranha História", avatar: "/channels/eh-avatar.webp", role: { pt: "freela", en: "freelance" } },
      { name: "Nostalgia", avatar: "/channels/nost-avatar.webp", role: { pt: "freela", en: "freelance" } },
    ],
    photos: [
      {
        src: "/sobre/mec-livros.webp",
        alt: { pt: "Edmundo e o Tinoco apontando para o painel do MEC Livros num evento", en: "Edmundo and Tinoco pointing at the MEC Livros panel at an event" },
        caption: { pt: "MEC Livros, com o Tinoco", en: "MEC Livros, with Tinoco" },
        shape: "photo",
      },
    ],
  },
  {
    id: "hoje",
    years: "2026",
    place: { pt: "Belo Horizonte, MG", en: "Belo Horizonte, Brazil" },
    title: { pt: "Dev numa produtora", en: "A developer at a production company" },
    text: [
      {
        pt: "Este ano entrei na **Hemisfério Criativo**, uma produtora audiovisual de Belo Horizonte, como desenvolvedor. É o primeiro lugar onde tudo o que aprendi trabalha junto.",
        en: "This year I joined **Hemisfério Criativo**, an audiovisual production company in Belo Horizonte, as a developer. It's the first place where everything I've learned works together.",
      },
      {
        pt: "Eu sei como uma produção funciona por dentro, então sei onde ela perde tempo. Meu trabalho é criar as automações que tiram esse peso da equipe.",
        en: "I know how a production works from the inside, so I know where it loses time. My job is to build the automations that take that weight off the team.",
      },
    ],
    note: { pt: "os dois mundos, enfim no mesmo lugar", en: "both worlds, finally in one place" },
    photos: [
      {
        src: "/sobre/hemisferio-criativo.webp",
        alt: { pt: "Logo da Hemisfério Criativo", en: "Hemisfério Criativo logo" },
        caption: { pt: "Hemisfério Criativo, BH", en: "Hemisfério Criativo, BH" },
        shape: "wide",
        logo: true,
        href: "http://hemisferiocriativo.com.br/",
      },
    ],
  },
];
