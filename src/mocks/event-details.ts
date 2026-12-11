import type { EventDetail } from "../api/types";
import { events } from "./events";

const descriptions: Record<string, string> = {
  "festival-som-da-mata":
    "Uma celebração da música brasileira em meio à natureza. Curta artistas incríveis, áreas de convivência e uma tarde especial no parque.",
  "conferencia-futuro-digital":
    "Um encontro para quem quer entender as mudanças que a tecnologia traz para os negócios. Palestras, conversas e conexões com profissionais do setor.",
  "samba-na-praca":
    "Uma roda de samba aberta para celebrar os clássicos e os novos talentos. Traga a energia e aproveite uma tarde cheia de música no coração da cidade.",
  "sabores-do-nordeste":
    "Uma viagem pelos sabores e tradições da culinária nordestina. Conheça receitas, ingredientes e histórias de quem mantém essa cultura viva.",
  "noite-do-jazz":
    "Uma noite dedicada ao jazz, com músicos convidados e repertório que passeia por diferentes épocas. Uma experiência intimista para ouvir e descobrir.",
  "dev-summit-brasil":
    "Um dia de conteúdo e troca para quem constrói produtos digitais. A programação reúne tecnologia, inovação e conversas com especialistas.",
  "arraia-da-vila":
    "Vista sua roupa caipira e venha aproveitar uma festa junina para toda a família. Teremos música, brincadeiras e comidas típicas.",
  "festival-do-cafe":
    "Descubra cafés especiais produzidos em diferentes regiões do Brasil. Degustações e conversas com produtores fazem parte do encontro.",
  "anavitória-ao-vivo":
    "Uma apresentação especial com canções que marcaram a trajetória da dupla. Prepare-se para uma noite de música e encontros inesquecíveis.",
  "produto-em-foco":
    "Uma conferência para compartilhar ideias e práticas de criação de produtos digitais. Aprenda com profissionais e conecte-se com a comunidade.",
  "baile-da-lapa":
    "A pista da Lapa recebe uma noite de dança, música brasileira e muita alegria. Chame os amigos e venha celebrar até tarde.",
  "rota-dos-queijos":
    "Conheça queijos artesanais e produtores que valorizam ingredientes locais. Uma experiência saborosa para explorar novos aromas e combinações.",
  "rock-no-parque":
    "Um encontro ao ar livre com bandas de rock e muita energia. Aproveite os shows e a programação preparada para curtir o dia inteiro.",
  "ia-na-pratica":
    "Um encontro para entender aplicações reais de inteligência artificial. Veja demonstrações, converse com especialistas e leve novas ideias para o trabalho.",
  "festa-tropical":
    "Uma noite de ritmos tropicais à beira-mar. Dance, encontre os amigos e aproveite a atmosfera descontraída de Fortaleza.",
  "cozinha-afetiva":
    "Aprenda receitas que guardam histórias e lembranças. Uma oficina prática para cozinhar, compartilhar e saborear cada etapa.",
  "festival-vozes":
    "Vozes e estilos diferentes se encontram em uma celebração da música brasileira. Uma programação para cantar junto e conhecer novos artistas.",
  "design-tech-meetup":
    "Uma conversa aberta sobre como design e tecnologia se encontram na criação de produtos. Compartilhe experiências e faça novas conexões.",
  "baile-de-mascaras":
    "Uma noite especial com música, dança e cenografia inspirada nos bailes de máscaras. Venha celebrar em um cenário histórico de Salvador.",
  "feira-da-comida-mineira":
    "Receitas tradicionais, ingredientes locais e o acolhimento da cozinha mineira. Passeie pela feira e descubra sabores feitos com carinho.",
  "orquestra-ao-luar":
    "Uma apresentação de grandes obras da música em um cenário único. Aproveite uma noite de concerto e beleza ao ar livre.",
  "conecta-startups":
    "Um encontro para aproximar empreendedores, investidores e pessoas que constroem novas soluções. Troque experiências e amplie sua rede.",
  "pagode-no-quintal":
    "Uma tarde de pagode, encontros e bons momentos no quintal. O repertório reúne clássicos para cantar do começo ao fim.",
  "brunch-com-sabor":
    "Um brunch com ingredientes frescos e receitas cheias de sabor. Aproveite a manhã para experimentar e conhecer produtores locais.",
};

const addresses: Record<string, string> = {
  "festival-som-da-mata":
    "Av. Pedro Álvares Cabral, 5300 — Vila Mariana, São Paulo — SP",
  "conferencia-futuro-digital":
    "Rua Frei Caneca, 569 — Consolação, São Paulo — SP",
  "samba-na-praca": "Praça Mauá, 1 — Centro, Rio de Janeiro — RJ",
  "sabores-do-nordeste": "Praça do Arsenal, s/n — Recife Antigo, Recife — PE",
  "noite-do-jazz": "Av. Afonso Pena, 1537 — Centro, Belo Horizonte — MG",
  "dev-summit-brasil":
    "Av. Gov. Gustavo Richard, 850 — Centro, Florianópolis — SC",
};

export const eventDetails: EventDetail[] = events.map((event, index) => {
  const soldOut = event.soldOut;
  const price = event.minPriceCents;
  const isDevConf = event.slug === "dev-summit-brasil";
  const batches = isDevConf
    ? [
        {
          id: `${event.id}-1`,
          name: "Lote 1",
          priceCents: 8000,
          remaining: 0,
          soldOut: true,
        },
        {
          id: `${event.id}-2`,
          name: "Lote 2",
          priceCents: 12000,
          remaining: 12,
          soldOut: false,
        },
      ]
    : soldOut
      ? [
          {
            id: `${event.id}-1`,
            name: "Lote 1",
            priceCents: price,
            remaining: 0,
            soldOut: true,
          },
          {
            id: `${event.id}-2`,
            name: "Lote 2",
            priceCents: price + 2000,
            remaining: 0,
            soldOut: true,
          },
        ]
      : [
          {
            id: `${event.id}-1`,
            name: "Lote 1",
            priceCents: price,
            remaining: 24 + (index % 15),
            soldOut: false,
          },
          {
            id: `${event.id}-2`,
            name: "Lote 2",
            priceCents: price + 2500,
            remaining: 40 + (index % 10),
            soldOut: false,
          },
        ];
  return {
    ...event,
    ...(isDevConf
      ? {
          title: "DevConf Brasil 2027",
          city: "São Paulo",
          venueName: "Centro de Convenções Frei Caneca",
          minPriceCents: 12000,
        }
      : {}),
    description:
      descriptions[event.slug] ??
      "Um evento para viver novas experiências e conhecer pessoas. Aproveite uma programação especial preparada com muito carinho.",
    address: event.remote
      ? null
      : {
          venueName: event.venueName ?? "Local do evento",
          addressLine: addresses[event.slug] ?? `${event.venueName}, s/n`,
          city: event.city ?? "",
          uf: "SP",
        },
    remote: event.remote,
    status: "UPCOMING",
    minPriceCents:
      soldOut && !isDevConf
        ? price
        : Math.min(
            ...batches
              .filter((batch) => !batch.soldOut)
              .map((batch) => batch.priceCents),
          ),
    batches,
  };
});
