/**
 * Centrinis redaguojamas UAB „Aljuva“ duomenų failas.
 * Prieš realų svetainės viešinimą visus kontaktus, darbo laiką, paslaugas,
 * įvertinimo informaciją ir nuomos pasiūlymus turi patvirtinti įmonės savininkas.
 */

export type ServiceCategory = 'technine-prieziura' | 'remontas' | 'diagnostika';

export type InquiryType = 'remontas' | 'autodalys' | 'nuoma' | 'saugojimas';

export type VehicleSystemId = 'chassis' | 'brakes' | 'engine' | 'wheels';

export interface ContactDepartment {
  id: string;
  title: string;
  phones: { label: string; href: string }[];
  email: string;
  note?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  description: string;
  details: string[];
  priceLabel: string;
  visualType: 'photo' | 'schematic';
  imageUrl?: string;
  imageAlt?: string;
  schematicKey?:
    | 'wheels'
    | 'ac'
    | 'oil'
    | 'chassis'
    | 'brakes'
    | 'electronics'
    | 'engine'
    | 'transmission'
    | 'cooling'
    | 'inspection';
}

export interface ProblemOption {
  id: string;
  title: string;
  serviceId: string;
  relatedSystem: VehicleSystemId | null;
  summary: string;
  whatToDiscuss: string[];
  safetyNotice?: string;
}

export interface VehicleSystemInfo {
  id: VehicleSystemId;
  label: string;
  shortDesc: string;
  purpose: string;
  checkPoints: string[];
  relatedServiceId: string;
}

export interface RentalOffer {
  id: string;
  title: string;
  transmission: string;
  fuel: string;
  pricePerDay: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  alt: string;
  isDemoPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const GENERATED_IMAGES = {
  heroWorkshop: '/src/assets/images/hero_workshop_1798471073598.jpg',
  galleryBay: '/src/assets/images/gallery_bay_1798471074959.jpg',
  serviceBrakes: '/src/assets/images/service_brakes_1798471074925.jpg',
  serviceEngine: '/src/assets/images/service_engine_1798471074960.jpg',
  partsWarehouse: '/src/assets/images/parts_warehouse_1798471074820.jpg',
  roadsideAssistance: '/src/assets/images/roadside_assistance_1798471074138.jpg',
} as const;

export const COMPANY_INFO = {
  brand: 'Aljuva',
  legalName: 'UAB „Aljuva“',
  address: 'Kauno g. 49A, LT-20118 Ukmergė',
  streetAddress: 'Kauno g. 49A',
  cityPostal: 'LT-20118 Ukmergė',
  companyCode: '182943831',
  vatCode: 'LT829438314',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kauno+g.+49A,+LT-20118+Ukmerg%C4%97',
  existingWebsiteUrl: 'https://aljuva.lt/',
  existingContactsUrl: 'https://aljuva.lt/kontaktai.html',
  existingRentalUrl: 'https://aljuva.lt/automobiliu-nuoma.html',
  workingHours: [
    { days: 'Pirmadienis – penktadienis', hours: '8.00 – 18.00' },
    { days: 'Šeštadienis', hours: '8.00 – 14.00' },
    { days: 'Sekmadienis', hours: 'Nedirbame' },
  ],
  roadsideHoursNote: 'Techninė pagalba kelyje: 24/7 (skirta tik pagalbai kelyje)',
  foundingYearNote: {
    showInDemo: true,
    year: 1991,
    verificationNote:
      'Esama svetainė mini veiklos pradžią 1991 m. Prieš viešinimą šį faktą patvirtinkite su savininku.',
  },
  // Užsakovo pateiktas įvertinimas demonstracijai (neįtraukiamas į AggregateRating)
  demoRating: {
    enabled: true,
    score: '4,5',
    maxScore: '5',
    reviewCount: 373,
    googleProfileUrl: '', // Įrašykite tikrą patvirtintą Google profilio nuorodą
    note: 'Užsakovo pateikta demonstracinė informacija. Prieš viešinimą patvirtinkite šaltinį ir aktualumą.',
  },
  technicalExpertiseNotice: {
    enabled: false, // Įjunkite tik savininkui patvirtinus paslaugą ir jos sąlygas
    text: 'Dėl techninės ekspertizės pažymų išdavimo sąlygų ir galimybių teiraukitės telefonu.',
  },
} as const;

export const CONTACTS: Record<string, ContactDepartment> = {
  administration: {
    id: 'administration',
    title: 'Bendroji informacija ir administracija',
    phones: [{ label: '+370 618 08300', href: 'tel:+37061808300' }],
    email: 'info@aljuva.lt',
  },
  service: {
    id: 'service',
    title: 'Autoservisas',
    phones: [
      { label: '+370 618 24600', href: 'tel:+37061824600' },
      { label: '+370 618 20770', href: 'tel:+37061820770' },
    ],
    email: 'donatas@aljuva.lt',
  },
  parts: {
    id: 'parts',
    title: 'Autodalių parduotuvė',
    phones: [{ label: '+370 618 18060', href: 'tel:+37061818060' }],
    email: 'parduotuve@aljuva.lt',
  },
  rental: {
    id: 'rental',
    title: 'Automobilių nuoma',
    phones: [{ label: '+370 612 96446', href: 'tel:+37061296446' }],
    email: 'regina@aljuva.lt',
  },
  roadside: {
    id: 'roadside',
    title: 'Techninė pagalba kelyje',
    phones: [{ label: '+370 614 66400', href: 'tel:+37061466400' }],
    email: 'info@aljuva.lt',
    note: '24/7 — skirta tik techninei pagalbai kelyje',
  },
};

export const INQUIRY_TYPES: Record<
  InquiryType,
  {
    label: string;
    departmentTitle: string;
    recipientEmail: string;
    phoneLabel: string;
    phoneHref: string;
    submitSubjectPrefix: string;
  }
> = {
  remontas: {
    label: 'Remontas',
    departmentTitle: 'Autoservisas',
    recipientEmail: 'donatas@aljuva.lt',
    phoneLabel: '+370 618 24600',
    phoneHref: 'tel:+37061824600',
    submitSubjectPrefix: 'Registracija autoserviso paslaugai',
  },
  autodalys: {
    label: 'Autodalys',
    departmentTitle: 'Autodalių parduotuvė',
    recipientEmail: 'parduotuve@aljuva.lt',
    phoneLabel: '+370 618 18060',
    phoneHref: 'tel:+37061818060',
    submitSubjectPrefix: 'Užklausa dėl autodalių',
  },
  nuoma: {
    label: 'Nuoma',
    departmentTitle: 'Automobilių nuoma',
    recipientEmail: 'regina@aljuva.lt',
    phoneLabel: '+370 612 96446',
    phoneHref: 'tel:+37061296446',
    submitSubjectPrefix: 'Užklausa dėl automobilio nuomos',
  },
  saugojimas: {
    label: 'Saugojimas',
    departmentTitle: 'Administracija',
    recipientEmail: 'info@aljuva.lt',
    phoneLabel: '+370 618 08300',
    phoneHref: 'tel:+37061808300',
    submitSubjectPrefix: 'Užklausa dėl automobilio saugojimo',
  },
};

export const SERVICE_FILTERS: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Visos' },
  { id: 'technine-prieziura', label: 'Techninė priežiūra' },
  { id: 'remontas', label: 'Remontas' },
  { id: 'diagnostika', label: 'Diagnostika' },
];

export const DEFAULT_PRICE_TEXT = 'Kaina derinama įvertinus automobilį';

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'ratai-padangos',
    number: '01',
    title: 'Ratų ir padangų remontas bei priežiūra',
    category: 'technine-prieziura',
    categoryLabel: 'Techninė priežiūra',
    description:
      'Sezoninis padangų keitimas, ratų balansavimas ir pažeistų padangų remontas lengviesiems automobiliams.',
    details: ['Montavimas ir balansavimas', 'Slėgio ir protektoriaus patikra', 'Pradūrimų remontas'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'wheels',
  },
  {
    id: 'kondicionieriai',
    number: '02',
    title: 'Kondicionierių patikra, pildymas ir remontas',
    category: 'technine-prieziura',
    categoryLabel: 'Techninė priežiūra',
    description:
      'Klimato kontrolės sistemos sandarumo patikra, šaltnešio pildymas bei aptiktų gedimų šalinimas.',
    details: ['Sandarumo patikra', 'Sistemos pildymas', 'Kompresoriaus ir žarnų diagnostika'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'ac',
  },
  {
    id: 'alyva-filtrai',
    number: '03',
    title: 'Alyvos ir filtrų keitimas',
    category: 'technine-prieziura',
    categoryLabel: 'Techninė priežiūra',
    description:
      'Planinis variklio alyvos, alyvos, oro, kuro ir salono filtrų keitimas pagal gamintojo rekomendacijas.',
    details: ['Alyvos parinkimas pagal automobilį', 'Visų filtrų keitimas', 'Vizuali nuotėkių apžiūra'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'oil',
  },
  {
    id: 'vaziuokle',
    number: '04',
    title: 'Važiuoklės patikra ir remontas',
    category: 'remontas',
    categoryLabel: 'Remontas',
    description:
      'Pakabos elementų, šarnyrų, traukių, amortizatorių ir įvorių būklės įvertinimas bei susidėvėjusių detalių keitimas.',
    details: ['Pakabos ir vairo mechanizmo patikra', 'Amortizatorių ir spyruoklių keitimas', 'Svirtys ir guoliai'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'chassis',
  },
  {
    id: 'stabdziai',
    number: '05',
    title: 'Stabdžių sistemos patikra ir remontas',
    category: 'remontas',
    categoryLabel: 'Remontas',
    description:
      'Stabdžių diskų, trinkelių, suportų, vamzdelių ir stabdžių skysčio būklės tikrinimas bei atnaujinimas.',
    details: ['Diskų ir trinkelių keitimas', 'Suportų aptarnavimas', 'Stabdžių skysčio ir linijų patikra'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'photo',
    imageUrl: GENERATED_IMAGES.serviceBrakes,
    imageAlt: 'Stabdžių disko ir suporto mazgo techninė apžiūra',
  },
  {
    id: 'elektronika',
    number: '06',
    title: 'Elektroninių sistemų remontas',
    category: 'diagnostika',
    categoryLabel: 'Diagnostika',
    description:
      'Elektroninių valdymo blokų klaidų nuskaitymas, jutiklių ir elektros instaliacijos gedimų paieška bei šalinimas.',
    details: ['Kompiuterinė klaidų patikra', 'Jutiklių ir laidynų diagnostika', 'Akumuliatoriaus ir krovimo patikra'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'electronics',
  },
  {
    id: 'variklis',
    number: '07',
    title: 'Variklio techninė priežiūra',
    category: 'diagnostika',
    categoryLabel: 'Diagnostika',
    description:
      'Reguliari variklio mazgų patikra, paskirstymo diržų, grandinių ir tarpinių keitimas, darbo sutrikimų įvertinimas.',
    details: ['Variklio darbo ir nuotėkių patikra', 'Diržų ir grandinių priežiūra', 'Uždegimo ir maitinimo sistemos'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'photo',
    imageUrl: GENERATED_IMAGES.serviceEngine,
    imageAlt: 'Modernaus automobilio variklio skyrius techninės apžiūros metu',
  },
  {
    id: 'transmisija',
    number: '08',
    title: 'Transmisijos remontas',
    category: 'remontas',
    categoryLabel: 'Remontas',
    description:
      'Sankabos komplekto, smagračio, pusašių ir pavarų dėžės mazgų patikra bei reikiamų remonto darbų aptarimas.',
    details: ['Sankabos keitimas', 'Pusašių ir lankstų patikra', 'Pavarų dėžės alyvos keitimas'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'transmission',
  },
  {
    id: 'ausinimo-sistema',
    number: '09',
    title: 'Aušinimo sistemos remontas',
    category: 'remontas',
    categoryLabel: 'Remontas',
    description:
      'Radiatoriaus, vandens siurblio, termostato ir žarnų sandarumo patikra bei aušinimo skysčio keitimas.',
    details: ['Nuotėkių paieška', 'Termostato ir siurblio keitimas', 'Aušinimo skysčio atnaujinimas'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'cooling',
  },
  {
    id: 'technine-apziura',
    number: '10',
    title: 'Paruošimas techninei apžiūrai',
    category: 'diagnostika',
    categoryLabel: 'Diagnostika',
    description:
      'Pagrindinių automobilio mazgų — žibintų, stabdžių, važiuoklės ir skysčių — išankstinė apžiūra prieš TA.',
    details: ['Pagrindinių sistemų patikra', 'Pastebėtų trūkumų sąrašas', 'Remonto darbų suderinimas'],
    priceLabel: DEFAULT_PRICE_TEXT,
    visualType: 'schematic',
    schematicKey: 'inspection',
  },
];

export const VEHICLE_SYSTEMS: Record<VehicleSystemId, VehicleSystemInfo> = {
  chassis: {
    id: 'chassis',
    label: 'Važiuoklė',
    shortDesc: 'Atraminė konstrukcija, pakabos svirtys, spyruoklės ir amortizatoriai.',
    purpose:
      'Važiuoklė sugeria kelio nelygumus, palaiko stabilią automobilio kryptį ir užtikrina ratų sukibimą su danga.',
    checkPoints: [
      'Šarnyrai, traukės ir įvorės',
      'Amortizatoriai ir spyruoklės',
      'Išmetimo sistemos tvirtinimas',
    ],
    relatedServiceId: 'vaziuokle',
  },
  brakes: {
    id: 'brakes',
    label: 'Stabdžiai',
    shortDesc: 'Stabdžių diskai, trinkelės, suportai ir hidraulinės linijos.',
    purpose:
      'Stabdžių sistema sulėtina arba sustabdo automobilį. Nuo jos būklės tiesiogiai priklauso stabdymo kelias ir vairavimo saugumas.',
    checkPoints: [
      'Diskų ir trinkelių susidėvėjimas',
      'Suportų eiga ir sandarumas',
      'Stabdžių skysčio lygis bei žarnelės',
    ],
    relatedServiceId: 'stabdziai',
  },
  engine: {
    id: 'engine',
    label: 'Variklis',
    shortDesc: 'Variklio blokas, įsiurbimo, aušinimo ir elektros mazgai.',
    purpose:
      'Variklio skyrius sukuria mechaninę galią ir maitina automobilio sistemas. Reguliari alyvos, filtrų ir aušinimo priežiūra saugo nuo rimtų gedimų.',
    checkPoints: [
      'Alyvos ir filtrų būklė',
      'Diržų ir aušinimo žarnų sandarumas',
      'Akumuliatoriaus ir elektronikos darbas',
    ],
    relatedServiceId: 'variklis',
  },
  wheels: {
    id: 'wheels',
    label: 'Ratai',
    shortDesc: 'Ratlankiai, padangos, stebulės ir tvirtinimo elementai.',
    purpose:
      'Ratai yra vienintelis automobilio kontaktas su keliu. Tinkamas slėgis, subalansuoti ratai ir sezonui tinkamos padangos lemia stabilumą.',
    checkPoints: [
      'Protektoriaus gylis ir tolygumas',
      'Ratų balansavimas',
      'Tvirtinimo varžtai ir padangų slėgis',
    ],
    relatedServiceId: 'ratai-padangos',
  },
};

export const PROBLEM_OPTIONS: ProblemOption[] = [
  {
    id: 'bildesys',
    title: 'Bildesys važiuojant',
    serviceId: 'vaziuokle',
    relatedSystem: 'chassis',
    summary:
      'Tokį požymį gali lemti susidėvėję pakabos elementai, amortizatoriai, ratų guoliai arba nepakankamai priveržti ratai. Tikslią priežastį galima nustatyti tik apžiūrėjus automobilį servise.',
    whatToDiscuss: [
      'Važiuoklės ir vairo mechanizmo patikrą ant keltuvo',
      'Ratų tvirtinimo ir guolių būklę',
      'Kada ir važiuojant kokia danga garsas girdimas labiausiai',
    ],
    safetyNotice:
      'Jei bildesys stiprus, vairą traukia į šoną arba jaučiamas nestabilumas, sustokite saugioje vietoje ir kreipkitės pagalbos kelyje.',
  },
  {
    id: 'vibruoja-stabdant',
    title: 'Stabdant vibruoja',
    serviceId: 'stabdziai',
    relatedSystem: 'brakes',
    summary:
      'Vibracija stabdymo metu dažnai siejama su stabdžių diskų, trinkelių, suportų arba pakabos mazgų būkle. Vien iš aprašymo galutinė išvada nedaroma — reikalinga gyva patikra.',
    whatToDiscuss: [
      'Stabdžių diskų ir trinkelių apžiūrą',
      'Suportų kreipiančiųjų ir stebulių patikrą',
      'Ar vibracija jaučiama per vairą, ar per pedalą',
    ],
    safetyNotice:
      'Pastebėjus sumažėjusį stabdymo efektyvumą, keistus garsus ar įspėjimo lemputę, nevairuokite toliau ir kreipkitės techninės pagalbos.',
  },
  {
    id: 'kondicionierius',
    title: 'Neveikia kondicionierius',
    serviceId: 'kondicionieriai',
    relatedSystem: 'engine',
    summary:
      'Silpnas šaldymas ar visiškai neveikianti sistema gali būti susijusi su sumažėjusiu šaltnešio kiekiu, nesandarumu, salono filtru arba kompresoriaus valdymu.',
    whatToDiscuss: [
      'Sistemos sandarumo patikrą prieš pildymą',
      'Salono filtro būklę',
      'Ar problema atsirado staiga, ar stiprėjo palaipsniui',
    ],
  },
  {
    id: 'lempute',
    title: 'Užsidegė įspėjimo lemputė',
    serviceId: 'elektronika',
    relatedSystem: 'engine',
    summary:
      'Prietaisų skydelio lemputė signalizuoja, kad valdymo blokas užfiksavo neatitikimą. Rekomenduojama atlikti kompiuterinę patikrą, nes skirtingi gedimai gali aktyvuoti tą pačią lemputę.',
    whatToDiscuss: [
      'Klaidų kodų nuskaitymą ir jų reikšmės aptarimą',
      'Kokia spalva (geltona ar raudona) šviečia lemputė',
      'Ar kartu pasikeitė variklio darbas, garsas ar temperatūra',
    ],
    safetyNotice:
      'Jei dega raudona alyvos slėgio, aušinimo ar stabdžių įspėjimo lemputė, nedelsdami saugiai sustokite ir išjunkite variklį. Susisiekite su technine pagalba.',
  },
  {
    id: 'alyva',
    title: 'Reikia keisti alyvą',
    serviceId: 'alyva-filtrai',
    relatedSystem: 'engine',
    summary:
      'Planinis alyvos ir filtrų keitimas padeda palaikyti tolygų variklio darbą ir laiku pastebėti kitus galimus skysčių nuotėkius ar nusidėvėjimus.',
    whatToDiscuss: [
      'Automobilio variklio tipą ir gamintojo reikalavimus alyvai',
      'Kuriuos filtrus verta pakeisti kartu (oro, kuro, salono)',
      'Apytikslę ridą nuo paskutinio aptarnavimo',
    ],
  },
];

// Palikite masyvą tuščią, kol savininkas patvirtins konkrečius automobilius ir kainas.
export const RENTAL_OFFERS: RentalOffer[] = [];

export const VISIT_STEPS = [
  {
    number: '01',
    title: 'Susisiekite',
    description:
      'Paskambinkite reikiamam skyriui arba užpildykite užklausos formą nurodydami automobilio markę, modelį ir klausimą.',
  },
  {
    number: '02',
    title: 'Aptarkime automobilį',
    description:
      'Trumpai įvertiname situaciją, patiksliname, kokią patikrą verta atlikti, ir suderiname jums tinkamą vizito laiką.',
  },
  {
    number: '03',
    title: 'Suderinkime darbus',
    description:
      'Apžiūrėję automobilį servise, prieš pradedant darbus aptariame reikiamą remontą, dalis, terminus ir kainą.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Aptarnavimo zona',
    caption: 'Demonstracinė iliustracija · Vieta tikrai UAB „Aljuva“ dirbtuvių nuotraukai',
    imageUrl: GENERATED_IMAGES.galleryBay,
    alt: 'Demonstracinė šviesaus modernaus autoserviso patalpos iliustracija su keltuvais',
    isDemoPlaceholder: true,
  },
  {
    id: 'gal-2',
    title: 'Stabdžių ir ratų mazgas',
    caption: 'Demonstracinė iliustracija · Vieta tikrai atliktų darbų nuotraukai',
    imageUrl: GENERATED_IMAGES.serviceBrakes,
    alt: 'Demonstracinė automobilio stabdžių disko ir suporto iliustracija',
    isDemoPlaceholder: true,
  },
  {
    id: 'gal-3',
    title: 'Variklio priežiūra',
    caption: 'Demonstracinė iliustracija · Vieta tikrai serviso nuotraukai',
    imageUrl: GENERATED_IMAGES.serviceEngine,
    alt: 'Demonstracinė automobilio variklio skyriaus iliustracija',
    isDemoPlaceholder: true,
  },
  {
    id: 'gal-4',
    title: 'Autodalių sandėlis',
    caption: 'Demonstracinė iliustracija · Vieta tikrai parduotuvės nuotraukai',
    imageUrl: GENERATED_IMAGES.partsWarehouse,
    alt: 'Demonstracinė tvarkingos autodalių parduotuvės ir lentynų iliustracija',
    isDemoPlaceholder: true,
  },
  {
    id: 'gal-5',
    title: 'Pagalba kelyje',
    caption: 'Demonstracinė iliustracija · Vieta tikrai pagalbos kelyje technikos nuotraukai',
    imageUrl: GENERATED_IMAGES.roadsideAssistance,
    alt: 'Demonstracinė techninės pagalbos kelyje automobilio iliustracija',
    isDemoPlaceholder: true,
  },
  {
    id: 'gal-6',
    title: 'Priėmimo erdvė',
    caption: 'Demonstracinė iliustracija · Vieta tikrai serviso fasado ar priėmimo nuotraukai',
    imageUrl: GENERATED_IMAGES.heroWorkshop,
    alt: 'Demonstracinė šiuolaikinio automobilių aptarnavimo centro erdvės iliustracija',
    isDemoPlaceholder: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Kaip užsiregistruoti automobilio remontui?',
    answer:
      'Patogiausia paskambinti autoservisui tel. +370 618 24600 arba +370 618 20770. Taip pat galite naudoti mygtuką „Registruotis remontui“ — forma suformuos el. laišką adresu donatas@aljuva.lt. Vizito laikas laikomas patvirtintu tik suderinus su įmone.',
  },
  {
    id: 'faq-2',
    question: 'Nuo ko priklauso remonto kaina ir trukmė?',
    answer:
      'Kaina ir darbų trukmė priklauso nuo automobilio markės, modelio, konkretaus gedimo sudėtingumo ir reikiamų detalių prieinamumo. Galutinę kainą ir terminus įvertiname apžiūrėję automobilį servise.',
  },
  {
    id: 'faq-3',
    question: 'Kaip teirautis dėl autodalių?',
    answer:
      'Skambinkite parduotuvei tel. +370 618 18060 arba pasirinkite užklausos tipą „Autodalys“ formoje. Kad greičiau rastume tinkamą detalę, nurodykite automobilio markę, modelį, pagaminimo metus ir ieškomos dalies pavadinimą (arba VIN kodą, jei jį turite).',
  },
  {
    id: 'faq-4',
    question: 'Kaip rezervuoti automobilio nuomą?',
    answer:
      'Susisiekite su nuomos skyriumi tel. +370 612 96446 arba pateikite užklausą per formos skiltį „Nuoma“, nurodydami pageidaujamas datas. Konkrečius laisvus automobilius ir sąlygas patvirtina įmonė.',
  },
  {
    id: 'faq-5',
    question: 'Kaip susisiekti su technine pagalba kelyje?',
    answer:
      'Techninė pagalba kelyje pasiekiama visą parą (24/7) atskiru telefonu +370 614 66400. Skambindami pirmiausia pasirūpinkite savo saugumu, tuomet pasakykite tikslią vietą (kelio numerį, gyvenvietę ar orientyrą), automobilio modelį ir trumpai apibūdinkite situaciją.',
  },
];
