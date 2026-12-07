import type { LocalizedText } from "./types";

// Editorial pages added by the SEO/AI work (block C), published only with the
// preview flag on (lib/seoPreview.ts). Every fact comes from data/artist.ts
// (the artist's own biography, biografia/*.docx) or from how the site already
// works (contact form, 48-hour reply, no public prices, wall simulator) —
// nothing else. Links inside paragraphs use [text](/spanish-path) and are
// localized when rendered (components/TopicPage.tsx).

export type TopicKey = "cubanArt" | "acquire" | "press";

export interface TopicSection {
  heading?: LocalizedText;
  paragraphs?: LocalizedText[];
  // Numbered steps (rendered as <ol>).
  steps?: LocalizedText[];
}

export interface TopicFaq {
  q: LocalizedText;
  a: LocalizedText;
}

export interface TopicPageContent {
  esPath: string;
  eyebrow: LocalizedText;
  h1: LocalizedText;
  lead: LocalizedText;
  sections: TopicSection[];
  // Artworks linked from the page (ids with a detail page).
  works?: { heading: LocalizedText; ids: string[] };
  // Visible questions and answers; mirrored 1:1 in the FAQPage JSON-LD.
  faq?: { heading: LocalizedText; items: TopicFaq[] };
  // WhatsApp buttons with a pre-written message, shown under the lead and at
  // the end of the page (2026-12-07). `id` becomes data-cta for GA.
  whatsappCtas?: { id: string; label: LocalizedText; message: LocalizedText }[];
}

export const topicPages: Record<"cubanArt" | "acquire", TopicPageContent> = {
  cubanArt: {
    esPath: "/arte-cubano-generacion-80",
    eyebrow: { es: "Arte cubano", en: "Cuban art" },
    h1: {
      es: "Segundo Planes y la generación de los 80 del arte cubano",
      en: "Segundo Planes and the 1980s generation of Cuban art",
    },
    lead: {
      es: "Segundo Planes (Pinar del Río, Cuba, 1965) pertenece a la generación de los 80 de la plástica cubana, la del llamado renacimiento del arte cubano. Es, además, precursor del performance en la isla. Su trayectoria suma 43 años de trabajo entre Cuba, México, Europa y Estados Unidos.",
      en: "Segundo Planes (Pinar del Río, Cuba, 1965) belongs to the 1980s generation of Cuban visual art, the one known as the Cuban art renaissance. He is also a pioneer of performance art on the island. His career spans 43 years of work between Cuba, Mexico, Europe and the United States.",
    },
    sections: [
      {
        heading: { es: "Formación: de Pinar del Río a La Habana", en: "Training: from Pinar del Río to Havana" },
        paragraphs: [
          {
            es: "Nació el 18 de enero de 1965 en Pinar del Río. En 1975 ingresó en la Escuela Provincial de Arte de su ciudad y en 1979 se trasladó a La Habana, donde continuó sus estudios en la Escuela Nacional de Arte (ENA) y en el Instituto Superior de Arte (ISA).",
            en: "He was born on January 18, 1965, in Pinar del Río. In 1975 he entered his city's Escuela Provincial de Arte, and in 1979 he moved to Havana, where he continued his studies at the Escuela Nacional de Arte (ENA) and the Instituto Superior de Arte (ISA).",
          },
          {
            es: "Se graduó del ISA en 1989. Su trabajo de tesis fue un performance: «La vida es una mierda y el mundo está loco».",
            en: "He graduated from the ISA in 1989. His thesis work was a performance: “La vida es una mierda y el mundo está loco.”",
          },
        ],
      },
      {
        heading: { es: "Primera individual, 1983", en: "First solo show, 1983" },
        paragraphs: [
          {
            es: "Su primera exposición individual, «Sobre los aborígenes», tuvo lugar en 1983 en la Escuela Nacional de Arte, en La Habana, durante sus años de estudio en esa ciudad.",
            en: "His first solo exhibition, “Sobre los aborígenes,” took place in 1983 at the Escuela Nacional de Arte in Havana, during his years of study in that city.",
          },
          {
            es: "Ese mismo año realizó los performances «Ensayos sobre el sueño (asesinando lo onírico)», «Experimentando con soles negros» y «Sobre el tiempo, el movimiento y el espacio». En 1984 presentó «Una caja de cristal encima del cielo» en la I Bienal de La Habana. Es precursor del performance en Cuba; la documentación de esas acciones está en [Performance](/performance).",
            en: "That same year he made the performances “Ensayos sobre el sueño (asesinando lo onírico),” “Experimentando con soles negros” and “Sobre el tiempo, el movimiento y el espacio.” In 1984 he presented “Una caja de cristal encima del cielo” at the 1st Havana Biennial. He is a pioneer of performance art in Cuba; the documentation of those actions is under [Performance](/performance).",
          },
        ],
      },
      {
        heading: { es: "Los años ochenta en Cuba", en: "The 1980s in Cuba" },
        paragraphs: [
          {
            es: "En Pinar del Río expuso «Homenaje a los becados 1 y 2» en 1985 y 1986, y de 1985 a 1989 obtuvo el Primer Premio del Salón Provincial. En 1989 presentó «Soy un estúpido» en el Castillo de la Fuerza (Museo Nacional de Bellas Artes), en La Habana, y en 1990 «No soy yo, ni el otro; ni alguno ni ninguno» en Galería Habana.",
            en: "In Pinar del Río he showed “Homenaje a los becados 1 y 2” in 1985 and 1986, and from 1985 to 1989 he won First Prize at the Provincial Salon. In 1989 he presented “Soy un estúpido” at the Castillo de la Fuerza (Museo Nacional de Bellas Artes) in Havana, and in 1990 “No soy yo, ni el otro; ni alguno ni ninguno” at Galería Habana.",
          },
          {
            es: "En esos años recibió el Primer Premio en el IV Salón Nacional de Premiados y, en el V Salón Nacional de Premiados, el Primer Premio, el Premio de la Asociación Internacional de Críticos de Arte (AICA) y un Premio de Adquisición, ambos en el Museo Nacional de Bellas Artes de La Habana. También obtuvo el Primer Premio en el I Salón de Pintura Contemporánea Juan Francisco Elso Padilla y un premio en el I Festival de la Creación y la Investigación Artística del ISA.",
            en: "In those years he received First Prize at the 4th National Salon of Prizewinners and, at the 5th National Salon of Prizewinners, First Prize, the International Association of Art Critics (AICA) Prize and an Acquisition Prize, both at the Museo Nacional de Bellas Artes in Havana. He also won First Prize at the 1st Juan Francisco Elso Padilla Salon of Contemporary Painting and a prize at the 1st Festival of Artistic Creation and Research of the ISA.",
          },
        ],
      },
      {
        heading: { es: "Después de los 80: México y el mundo", en: "After the 1980s: Mexico and beyond" },
        paragraphs: [
          {
            es: "Desde los años noventa buena parte de sus exposiciones individuales han tenido lugar en México. En Monterrey expuso en la Galería Ramis Barquet (1993 y 1995), en el museo MARCO y en el Museo Metropolitano (2001), en el Centro de las Artes de Nuevo León (2006), en la Galería GE (2011 y 2012) y en la Galería Estereo (2024). Participó en el I, II y III Premio MARCO, en la VIII Bienal de Pintura Rufino Tamayo y en la III Bienal Monterrey FEMSA.",
            en: "Since the 1990s many of his solo exhibitions have taken place in Mexico. In Monterrey he exhibited at Galería Ramis Barquet (1993 and 1995), the MARCO museum and the Museo Metropolitano (2001), the Centro de las Artes de Nuevo León (2006), Galería GE (2011 and 2012) and Galería Estereo (2024). He took part in the 1st, 2nd and 3rd MARCO Prize, the 8th Rufino Tamayo Painting Biennial and the 3rd FEMSA Monterrey Biennial.",
          },
          {
            es: "Fuera de México ha expuesto en Miami, Granada, Cuenca (Ecuador) y Rennes (Francia), entre otras ciudades, y en las ferias Art Miami, MACO y ARCO. Su obra está en las colecciones del Museo Nacional de Bellas Artes de La Habana, el museo MARCO, la Fundación Cisneros Fontanals (CIFO), el MEIAC de Badajoz y la colección CEMEX, entre otras. Hoy reparte su residencia entre Monterrey y La Habana. La trayectoria completa está en la [biografía](/sobre-mi).",
            en: "Outside Mexico he has exhibited in Miami, Granada, Cuenca (Ecuador) and Rennes (France), among other cities, and at the Art Miami, MACO and ARCO fairs. His work is in the collections of the Museo Nacional de Bellas Artes in Havana, the MARCO museum, the Cisneros Fontanals Art Foundation (CIFO), the MEIAC in Badajoz and the CEMEX collection, among others. He now divides his time between Monterrey and Havana. His full career is in the [biography](/sobre-mi).",
          },
        ],
      },
    ],
    works: {
      heading: { es: "Obras en el catálogo", en: "Works in the catalogue" },
      ids: ["obra-13", "obra-14", "obra-16", "obra-104", "obra-113"],
    },
  },

  acquire: {
    esPath: "/como-adquirir-obra",
    eyebrow: { es: "Adquirir obra", en: "Acquiring artwork" },
    h1: {
      es: "Cómo adquirir obra de Segundo Planes",
      en: "How to acquire artwork by Segundo Planes",
    },
    // Formal register (owner, 2026-12-07): never say "no public price"; the
    // wording is "to learn the cost or valuation, contact any official channel".
    lead: {
      es: "La obra de Segundo Planes, artista cubano de la generación de los 80, se atiende de manera personalizada. Para conocer el costo o la valuación de una obra, así como su disponibilidad, es necesario establecer contacto por cualquiera de los medios oficiales: formulario de contacto, correo electrónico o WhatsApp. También es posible concertar una visita, con cita previa, para conocer la obra en persona.",
      en: "The work of Segundo Planes, a Cuban artist of the 1980s generation, is handled on a personal basis. To learn the cost or valuation of a work, as well as its availability, please get in touch through any of the official channels: the contact form, email or WhatsApp. A visit to see the work in person can also be arranged by appointment.",
    },
    // Decisions of the owner (2026-12-07): cost only on request through the
    // official channels; visits by appointment are possible. Nothing here
    // about certificates, shipping, returns, payment or invoicing until the
    // artist confirms them (docs/seo/ESTRATEGIA-PREGUNTAS-2026-12-07.md).
    whatsappCtas: [
      {
        id: "topic-acquire-whatsapp-prices",
        label: { es: "Solicitar costo y disponibilidad", en: "Request cost and availability" },
        message: {
          es: "Buen día. Me gustaría recibir información sobre la obra disponible de Segundo Planes y su costo.",
          en: "Good day. I would like to receive information about the available works by Segundo Planes and their cost.",
        },
      },
      {
        id: "topic-acquire-whatsapp-visit",
        label: { es: "Agendar una visita", en: "Schedule a visit" },
        message: {
          es: "Buen día. Me gustaría agendar una visita para conocer en persona la obra de Segundo Planes.",
          en: "Good day. I would like to schedule a visit to see the work of Segundo Planes in person.",
        },
      },
    ],
    sections: [
      {
        heading: { es: "Proceso de adquisición", en: "Acquisition process" },
        steps: [
          {
            es: "Seleccione la obra de su interés en el [catálogo](/obra). Cada ficha indica la técnica, las medidas y el año cuando están confirmados, así como el estado de la obra.",
            en: "Select the work of interest in the [catalogue](/obra). Each page states the technique, dimensions and year when confirmed, as well as the status of the work.",
          },
          {
            es: "Solicite el costo desde la ficha de la obra. La opción «Solicitar información y precio» abre el formulario de [contacto](/contacto) con la obra ya identificada; la opción «Consultar por WhatsApp» inicia la conversación con el título de la obra ya indicado. La relación completa de obra disponible también puede solicitarse por WhatsApp o por correo electrónico.",
            en: "Request the cost from the artwork's page. The “Request information and price” option opens the [contact](/contacto) form with the work already identified; the “Enquire on WhatsApp” option starts the conversation with the title of the work already stated. The full list of available works can also be requested on WhatsApp or by email.",
          },
          {
            es: "La respuesta, con el costo y la disponibilidad de la obra, se envía en un plazo de 48 horas hábiles.",
            en: "A reply with the cost and availability of the work is sent within 48 business hours.",
          },
          {
            es: "Si desea apreciar la obra antes de tomar una decisión, puede concertar una visita con cita previa.",
            en: "Should you wish to see the work before making a decision, a visit can be arranged by appointment.",
          },
        ],
        paragraphs: [
          {
            es: "En las fichas con medidas confirmadas, la herramienta «Ver en tu pared» permite cargar una fotografía del espacio y visualizar en él la obra antes de establecer contacto.",
            en: "On pages with confirmed dimensions, the “View on your wall” tool allows you to upload a photograph of the space and preview the work in it before getting in touch.",
          },
        ],
      },
      {
        heading: { es: "Conocer la obra en persona", en: "Viewing the work in person" },
        paragraphs: [
          {
            es: "La obra puede apreciarse en persona con cita previa. Para concertar la visita, indique por WhatsApp o mediante el formulario de [contacto](/contacto) las obras de su interés; se le confirmarán el lugar, la fecha y el horario.",
            en: "The work can be viewed in person by appointment. To arrange a visit, indicate the works of interest on WhatsApp or through the [contact](/contacto) form; the place, date and time will then be confirmed.",
          },
        ],
      },
      {
        heading: { es: "Información de cada ficha", en: "Information on each artwork page" },
        paragraphs: [
          {
            es: "Cada ficha reúne título, año, técnica y medidas cuando están confirmados; cuando falta un dato, se indica «por confirmar». También señala el estado de la obra e incluye la opción de solicitar su costo. La imagen puede ampliarse a pantalla completa para apreciar la pintura en detalle.",
            en: "Each page brings together title, year, technique and dimensions when confirmed; when a detail is missing, it reads “to be confirmed”. It also states the status of the work and includes the option to request its cost. The image can be enlarged to full screen to view the painting in detail.",
          },
        ],
      },
      {
        heading: { es: "Sobre el artista", en: "About the artist" },
        paragraphs: [
          {
            es: "Segundo Planes nació en Pinar del Río, Cuba, en 1965, se formó en la Escuela Nacional de Arte y el Instituto Superior de Arte de La Habana y es precursor del performance en Cuba. Cuenta con 43 años de producción entre Cuba, México, Europa y Estados Unidos. Para mayor contexto, consulte [la generación de los 80](/arte-cubano-generacion-80) y su [biografía](/sobre-mi).",
            en: "Segundo Planes was born in Pinar del Río, Cuba, in 1965, trained at the Escuela Nacional de Arte and the Instituto Superior de Arte in Havana, and is a pioneer of performance art in Cuba. He has 43 years of work between Cuba, Mexico, Europe and the United States. For further context, see [the 1980s generation](/arte-cubano-generacion-80) and his [biography](/sobre-mi).",
          },
        ],
      },
      {
        heading: { es: "Quiénes pueden adquirir obra", en: "Who can acquire work" },
        paragraphs: [
          {
            es: "Coleccionistas particulares, galerías e instituciones. La obra de Segundo Planes forma parte de colecciones como las del Museo Nacional de Bellas Artes de La Habana, el museo MARCO de Monterrey, la Fundación Cisneros Fontanals para las Artes (CIFO) de Miami, el Museo de Arte Moderno de Cuenca y la colección CEMEX, así como de colecciones privadas en Puerto Rico, Panamá, Italia, México, Estados Unidos y España, entre otros países.",
            en: "Private collectors, galleries and institutions. The work of Segundo Planes is part of collections such as those of the Museo Nacional de Bellas Artes in Havana, the MARCO museum in Monterrey, the Cisneros Fontanals Art Foundation (CIFO) in Miami, the Museo de Arte Moderno de Cuenca and the CEMEX collection, as well as private collections in Puerto Rico, Panama, Italy, Mexico, the United States and Spain, among other countries.",
          },
        ],
      },
      {
        heading: { es: "Galerías e instituciones", en: "Galleries and institutions" },
        paragraphs: [
          {
            es: "Además de la adquisición de obra, el formulario de contacto permite proponer una exposición o colaboración, plantear un encargo o realizar una solicitud de prensa, seleccionando el motivo correspondiente. Algunas de sus exposiciones anteriores se documentan en [Exposiciones](/exposiciones), y el material de referencia sobre el artista, en [Prensa](/prensa).",
            en: "Besides the acquisition of work, the contact form allows you to propose an exhibition or collaboration, discuss a commission or submit a press request by selecting the corresponding reason. Some of his past exhibitions are documented under [Exhibitions](/exposiciones), and reference material on the artist under [Press](/prensa).",
          },
        ],
      },
    ],
    works: {
      heading: { es: "Algunas obras del catálogo", en: "Some works from the catalogue" },
      ids: ["obra-15", "obra-17", "obra-44", "obra-111", "obra-115"],
    },
    faq: {
      heading: { es: "Preguntas frecuentes", en: "Frequently asked questions" },
      items: [
        {
          q: {
            es: "¿Cuánto cuesta una obra de Segundo Planes?",
            en: "How much does a work by Segundo Planes cost?",
          },
          a: {
            es: "Cada obra tiene un costo propio. Para conocer el costo o la valuación de una pieza es necesario establecer contacto por cualquiera de los medios oficiales: formulario de contacto, correo electrónico o WhatsApp. La respuesta incluye también la disponibilidad de la obra.",
            en: "Each work has its own cost. To learn the cost or valuation of a piece, please get in touch through any of the official channels: the contact form, email or WhatsApp. The reply also includes the availability of the work.",
          },
        },
        {
          q: {
            es: "¿Cómo puedo solicitar la relación de obra disponible?",
            en: "How can I request the list of available works?",
          },
          a: {
            es: "Puede solicitarse por WhatsApp, por correo electrónico o mediante la página de contacto. La relación se envía por el mismo medio.",
            en: "It can be requested on WhatsApp, by email or through the contact page, and is sent through the same channel.",
          },
        },
        {
          q: {
            es: "¿Es posible ver la obra en persona antes de adquirirla?",
            en: "Is it possible to see the work in person before acquiring it?",
          },
          a: {
            es: "Sí, con cita previa. Una vez indicadas las obras de su interés, se confirman el lugar, la fecha y el horario de la visita.",
            en: "Yes, by appointment. Once the works of interest have been indicated, the place, date and time of the visit are confirmed.",
          },
        },
        {
          q: { es: "¿Cuál es el tiempo de respuesta?", en: "What is the response time?" },
          a: {
            es: "Las consultas se responden en un plazo de 48 horas hábiles.",
            en: "Enquiries are answered within 48 business hours.",
          },
        },
        {
          q: {
            es: "¿Una galería o institución puede proponer una exposición?",
            en: "Can a gallery or institution propose an exhibition?",
          },
          a: {
            es: "Sí. En la página de contacto, seleccione el motivo «Exposición o colaboración» y describa su propuesta.",
            en: "Yes. On the contact page, select “Exhibition or collaboration” and describe your proposal.",
          },
        },
        {
          q: { es: "¿Es posible proponer un encargo?", en: "Is it possible to propose a commission?" },
          a: {
            es: "Un encargo puede plantearse desde la página de contacto, seleccionando el motivo «Encargo».",
            en: "A commission can be proposed from the contact page by selecting “Commission”.",
          },
        },
      ],
    },
  },
};

// /prensa — press kit: the 2010 book, external references and the solo shows
// documented on this site (data/exhibitions.ts).
export const pressPage = {
  esPath: "/prensa",
  eyebrow: { es: "Prensa", en: "Press" },
  h1: { es: "Prensa y bibliografía de Segundo Planes", en: "Press and bibliography of Segundo Planes" },
  lead: {
    es: "Material de referencia sobre el artista cubano Segundo Planes (Pinar del Río, 1965): el libro publicado en 2010, otras fuentes sobre su obra y las exposiciones individuales documentadas en este sitio. Para entrevistas o materiales de prensa, escribe desde [Contacto](/contacto).",
    en: "Reference material on the Cuban artist Segundo Planes (Pinar del Río, 1965): the book published in 2010, other sources on his work and the solo exhibitions documented on this site. For interviews or press materials, write from [Contact](/contacto).",
  },
  bookHeading: { es: "Libro", en: "Book" },
  bookText: {
    es: "«Segundo Planes». Universidad Autónoma de Nuevo León y Fondo Editorial de Nuevo León, 2010.",
    en: "“Segundo Planes.” Universidad Autónoma de Nuevo León and Fondo Editorial de Nuevo León, 2010.",
  },
  bookLink: { es: "Leer el libro (PDF)", en: "Read the book (PDF)" },
  sourcesHeading: { es: "Otras fuentes sobre el artista", en: "Other sources on the artist" },
  exhibitionsHeading: { es: "Exposiciones individuales", en: "Solo exhibitions" },
  exhibitionsNote: {
    es: "Exposiciones documentadas con fotografías en este sitio. La lista completa, desde 1983, está en la [biografía](/sobre-mi).",
    en: "Exhibitions documented with photographs on this site. The full list, since 1983, is in the [biography](/sobre-mi).",
  },
} satisfies Record<string, LocalizedText | string>;

// Intro of /performance (C2): 2–3 paragraphs, from the biography only.
export const performanceIntro: LocalizedText[] = [
  {
    es: "Segundo Planes es precursor del performance en Cuba. En 1983, mientras estudiaba en La Habana, realizó «Ensayos sobre el sueño (asesinando lo onírico)», «Experimentando con soles negros» y «Sobre el tiempo, el movimiento y el espacio».",
    en: "Segundo Planes is a pioneer of performance art in Cuba. In 1983, while studying in Havana, he made “Ensayos sobre el sueño (asesinando lo onírico),” “Experimentando con soles negros” and “Sobre el tiempo, el movimiento y el espacio.”",
  },
  {
    es: "En 1984 presentó «Una caja de cristal encima del cielo» en la I Bienal de La Habana, y en 1989 su trabajo de tesis en el Instituto Superior de Arte fue el performance «La vida es una mierda y el mundo está loco».",
    en: "In 1984 he presented “Una caja de cristal encima del cielo” at the 1st Havana Biennial, and in 1989 his thesis work at the Instituto Superior de Arte was the performance “La vida es una mierda y el mundo está loco.”",
  },
  {
    es: "Aquí se reúnen las acciones documentadas en este sitio, con fotografías cuando existen. Su contexto, dentro de la generación de los 80, está en [Arte cubano de los 80](/arte-cubano-generacion-80).",
    en: "Below are the actions documented on this site, with photographs where they exist. Their context, within the 1980s generation, is in [Cuban art of the 1980s](/arte-cubano-generacion-80).",
  },
];

// Interface copy of the A2 acquisition page (components/AcquirePage.tsx,
// components/AcquireForm.tsx). Formal register, approved with the design on
// 2026-12-07 (docs/superpowers/specs/2026-12-07-como-adquirir-a2-design.md).
export const acquireUi = {
  heroWork: "obra-13",
  heroNote: { es: "Respuesta en un plazo de 48 horas hábiles.", en: "Reply within 48 business hours." },
  proofLabel: { es: "Obra en colecciones de", en: "Work in the collections of" },
  proof: [
    { es: "Museo Nacional de Bellas Artes, La Habana", en: "Museo Nacional de Bellas Artes, Havana" },
    { es: "MARCO, Monterrey", en: "MARCO, Monterrey" },
    { es: "CIFO, Miami", en: "CIFO, Miami" },
    { es: "Colección CEMEX", en: "CEMEX Collection" },
  ],
  replyTitle: { es: "Tarjeta de respuesta", en: "Reply card" },
  replyIntro: {
    es: "Indique sus datos y el motivo de su solicitud. La respuesta, con el costo y la disponibilidad de la obra, se envía en un plazo de 48 horas hábiles.",
    en: "Please provide your details and the reason for your request. A reply with the cost and availability of the work is sent within 48 business hours.",
  },
  channelWhatsapp: { es: "WhatsApp", en: "WhatsApp" },
  channelWhatsappSub: { es: "Solicitar costo y disponibilidad", en: "Request cost and availability" },
  channelEmail: { es: "Correo electrónico", en: "Email" },
  channelEmailSub: { es: "Escribir directamente", en: "Write directly" },
  form: {
    title: { es: "Solicitud de información", en: "Information request" },
    hint: { es: "Todos los campos son necesarios, salvo los marcados como opcionales.", en: "All fields are required except those marked optional." },
    name: { es: "Nombre", en: "Name" },
    namePh: { es: "Nombre y apellido", en: "First and last name" },
    email: { es: "Correo electrónico", en: "Email" },
    emailPh: { es: "nombre@correo.com", en: "name@email.com" },
    phone: { es: "Teléfono / WhatsApp", en: "Phone / WhatsApp" },
    phonePh: { es: "+52 81 0000 0000", en: "+1 305 000 0000" },
    artwork: { es: "Obra de interés", en: "Work of interest" },
    artworkPh: { es: "Título o referencia", en: "Title or reference" },
    optional: { es: "opcional", en: "optional" },
    motive: { es: "Motivo", en: "Reason" },
    motives: {
      cost: { es: "Costo y disponibilidad", en: "Cost and availability" },
      visit: { es: "Agendar una visita", en: "Schedule a visit" },
      exhibition: { es: "Exposición o colaboración", en: "Exhibition or collaboration" },
      commission: { es: "Encargo", en: "Commission" },
    },
    message: { es: "Mensaje", en: "Message" },
    messagePh: { es: "Obras que le interesan o espacio que desea completar.", en: "Works of interest or the space you wish to complete." },
    privacy: {
      es: "Sus datos se usan únicamente para responder a su solicitud y no se comparten con terceros.",
      en: "Your details are used only to reply to your request and are not shared with third parties.",
    },
    submit: { es: "Enviar solicitud", en: "Send request" },
    sending: { es: "Enviando…", en: "Sending…" },
    errName: { es: "Indique su nombre.", en: "Please enter your name." },
    errEmail: { es: "Indique un correo electrónico válido.", en: "Please enter a valid email." },
    successTitle: { es: "Solicitud recibida", en: "Request received" },
    successBody: {
      es: "Gracias. La respuesta se enviará al correo indicado en un plazo de 48 horas hábiles.",
      en: "Thank you. A reply will be sent to the email provided within 48 business hours.",
    },
    another: { es: "Enviar otra solicitud", en: "Send another request" },
    sendError: {
      es: "No fue posible enviar la solicitud. Puede intentarlo de nuevo o enviarla desde su correo:",
      en: "The request could not be sent. You may try again or send it from your email:",
    },
    openMail: { es: "Abrir correo", en: "Open email" },
  },
  toc: { es: "En esta página", en: "On this page" },
  tocItems: {
    process: { es: "Proceso de adquisición", en: "Acquisition process" },
    visit: { es: "Conocer la obra en persona", en: "Viewing the work in person" },
    who: { es: "Quiénes pueden adquirir obra", en: "Who can acquire work" },
    artist: { es: "Sobre el artista", en: "About the artist" },
    works: { es: "Obras del catálogo", en: "Works from the catalogue" },
    faq: { es: "Preguntas frecuentes", en: "Frequently asked questions" },
  },
  collections: [
    { name: { es: "Museo Nacional de Bellas Artes", en: "Museo Nacional de Bellas Artes" }, place: { es: "La Habana", en: "Havana" }, lead: true },
    { name: { es: "Museo MARCO", en: "MARCO museum" }, place: { es: "Monterrey", en: "Monterrey" }, lead: true },
    { name: { es: "Fundación Cisneros Fontanals para las Artes (CIFO)", en: "Cisneros Fontanals Art Foundation (CIFO)" }, place: { es: "Miami", en: "Miami" } },
    { name: { es: "Colección CEMEX", en: "CEMEX Collection" }, place: { es: "Monterrey", en: "Monterrey" } },
    { name: { es: "Museo de Arte Moderno de Cuenca", en: "Museo de Arte Moderno de Cuenca" }, place: { es: "Ecuador", en: "Ecuador" } },
    { name: { es: "Museo Extremeño e Iberoamericano de Arte Contemporáneo (MEIAC)", en: "Museo Extremeño e Iberoamericano de Arte Contemporáneo (MEIAC)" }, place: { es: "Badajoz, España", en: "Badajoz, Spain" } },
    { name: { es: "Museo de Arte del Condado de Nassau", en: "Nassau County Museum of Art" }, place: { es: "Nueva York", en: "New York" } },
  ],
  timeline: [
    { year: 1965, label: { es: "Nace en Pinar del Río", en: "Born in Pinar del Río" } },
    { year: 1979, label: { es: "Estudios en La Habana", en: "Studies in Havana" } },
    { year: 1983, label: { es: "Primera individual", en: "First solo show" } },
    { year: 1989, label: { es: "Instituto Superior de Arte", en: "Instituto Superior de Arte" } },
  ],
  catalogCta: { es: "Ver el catálogo completo", en: "View the full catalogue" },
  closeTitle: { es: "Para conocer el costo o la valuación de una obra", en: "To learn the cost or valuation of a work" },
  closeBody: {
    es: "Establezca contacto por cualquiera de los medios oficiales. La respuesta se envía en un plazo de 48 horas hábiles.",
    en: "Get in touch through any of the official channels. A reply is sent within 48 business hours.",
  },
  closeForm: { es: "Llenar la tarjeta de respuesta", en: "Fill in the reply card" },
  closeWhatsapp: { es: "Escribir por WhatsApp", en: "Write on WhatsApp" },
  mobileCost: { es: "Solicitar costo", en: "Request cost" },
  mobileVisit: { es: "Agendar visita", en: "Schedule visit" },
};
