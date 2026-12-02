import { zaklad } from './url';

/**
 * Všetky texty stránky. Nastavenia webu (logo, GTM, kontakt…) sú v site.ts.
 */

export const seo = {
  titulok: 'GS Solar — Fotovoltaika',
  popis:
    'Inštalácia fotovoltaických panelov vám zníži účty za elektrinu a zvýši hodnotu vašej nehnuteľnosti. Zabezpečíme všetko od návrhu až po inštaláciu a revíziu.',
};

export const hero = {
  nadpis: 'Plaťte menej za elektrinu',
  podnadpis: 'vďaka vlastnej fotovoltaike',
  text: 'Získajte fotovoltaiku na kľúč, navrhnutú podľa skutočnej spotreby vašej domácnosti. V GS Solar zabezpečíme všetko od individuálneho návrhu až po odbornú montáž a následný servis – vlastným tímom, bez subdodávateľov.',
  cta: 'Mám záujem',
  obrazok: zaklad('/images/naseprace3jpg1.webp'),
};

/** Dve sekcie pod sebou — Pre domácnosti / Pre firmy (text vľavo, obrázok vpravo) */
export const ponuky = [
  {
    titulok: 'Pre domácnosti',
    /** Text môže obsahovať HTML (napr. <b> pre zvýraznenie súm) */
    text: 'Vyrábajte si vlastnú elektrinu, znížte závislosť od dodávateľov energie a ušetrite na mesačných účtoch. Vďaka štátnemu príspevku až do <b>1 150 €</b>* a možnosti financovania na splátky môže byť fotovoltaika pre vašu domácnosť ešte výhodnejšia.',
    benefity: [
      'Štátny príspevok až do 1 150 €*',
      'Návrh podľa reálnej spotreby',
      'Možnosť financovania na splátky',
      'Inteligentný hybridný menič',
      'Záručný aj pozáručný servis',
      'Cenová ponuka do 24 hodín zdarma',
    ],
    cta: 'Mám záujem',
    poznamka: '* Výška príspevku závisí od splnenia podmienok programu Zelená domácnostiam',
    ikona: zaklad('/images/icon_71a58e7f.svg'),
    obrazok: zaklad('/images/WhatsAppImage20240510at06573810.jpeg'),
    farbaKarty: 'light' as const,
  },
  {
    titulok: 'Pre firmy',
    text: 'Znížte prevádzkové náklady svojej firmy a využívajte vlastnú elektrinu priamo vo vašej prevádzke. S fotovoltaikou môžete dlhodobo optimalizovať výdavky na energie a pri splnení podmienok získať štátny príspevok až do <b>50 000 €</b>* z programu Zelená podnikom.',
    benefity: [
      'Štátny príspevok až do 50 000 €*',
      'Riešenia pre malé a stredné podniky',
      'Kvalitné a overené komponenty',
      'Záručný aj pozáručný servis',
      'Cenová ponuka zdarma',
    ],
    cta: 'Mám záujem',
    poznamka: '* Výška príspevku závisí od splnenia podmienok a dostupnosti príslušnej etapy programu Zelená podnikom',
    ikona: zaklad('/images/icon_6d4af6ed.svg'),
    obrazok: zaklad('/images/WhatsAppImage20240510at065834101.jpeg'),
    farbaKarty: 'pale' as const,
  },
];

export const strechy = {
  nadpis: 'Montujeme na každý typ strechy',
  polozky: [
    {
      text: 'Konštrukcia na trapézové plechové strechy',
      ikona: zaklad('/images/img-3a279efc-93x93.png'),
    },
    {
      text: 'Konštrukcia na škridlovú strechu',
      ikona: zaklad('/images/img-b9aafd09-80x80.png'),
    },
    {
      text: 'Konštrukcia na falcované plechové strechy',
      ikona: zaklad('/images/img-9442a469-81x81.png'),
    },
    {
      text: 'Konštrukcia strechy s fatrafolom / gumoasfaltom',
      ikona: zaklad('/images/img-3a279efc-93x93.png'),
    },
  ],
};

export const statistiky = [
  {
    cislo: '3 000+',
    popis: 'Nainštalovaných panelov',
    ikona: zaklad('/images/icon_311a299e.svg'),
  },
  {
    cislo: '4-6 rokov',
    popis: 'Priemerná návratnosť investície',
    ikona: zaklad('/images/icon_1048a2bf.svg'),
  },
  {
    cislo: '300+',
    popis: 'Spokojných zákazníkov',
    ikona: zaklad('/images/icon_43cdd71a.svg'),
  },
];

export const postup = {
  nadpis: 'Ako postupujeme?',
  cta: 'Chcem cenovú ponuku',
  kroky: [
    'Obhliadka a poradenstvo ohľadom systému',
    'Vytvorenie projektovej dokumentácie a inštalácia',
    'Revízna správa a odovzdanie diela',
    'Vybavíme za vás všetku byrokraciu',
  ],
};

export const recenzie = {
  nadpis: 'Recenzie zákazníkov',
  cta: 'Kontaktujte nás',
  polozky: [
    {
      meno: 'Ondrej Oravec',
      text: 'So spoločnosťou GS Solar som bol nadmieru spokojný. Montovali mi 10 KW menič a 7 KW solárne panely s predprípravou na batérie. Od prvotného kontaktu a nacenenia prebiehalo všetko profesionálne a na úrovni. Všetko čo bolo povedané, bolo dodržané aj montáž v dohodnutom termíne. Odporúčam všetkými 10.',
    },
    {
      meno: 'Miroslav Dinga',
      text: 'Mnohé firmy by sa mali od týchto pánov učiť! Výborný, profi a pritom ľudský prístup. Páni prišli, obzreli dom, navrhli ako by to mohlo celé vypadať a fungovať, nebránili sa urobiť aj zmeny (aby nám vyhovoval vizuál na dome a neboli všade lišty) a za 2 týždne komplet odovzdaná hotová 10.5 KW fotovoltalika bez líšt a viditeľných káblov.',
    },
    {
      meno: 'Rastislav Slovák',
      text: 'So spoločnosťou GS Solar som veľmi spokojný. Prišli, obzreli, navrhli. Behom týždňa vybavili s distribučkou. Namontovali a zapojili. Behom mesiaca to už fungovalo. Profíci, vrelo odporúčam.',
    },
    {
      meno: 'Rastislav Kočiš',
      text: 'GS Solar nám inštalovali 10kWp fotovoltaiku. Sme veľmi spokojní a do budúcna ich iste oslovíme, ak budeme rozširovať. Profesionálny prístup, výborná komunikácia. Za jeden deň nám to namontovali a oživili. Vybavili všetky povolenia s elektrárňami až po záverečnú revíznu správu, nikde sme nemuseli chodiť. Boli aj promptní, od prvého oslovenia do troch týždňov urobené aj s revíznou správou. Dobrá cena a platili sme po uskutočnení prác pred vystavením revíznej správy. Doručujeme.',
    },
    {
      meno: 'Patrícia Mladá',
      text: 'Radi by sme sa poďakovali firme za profesionálnu realizáciu fotovoltiky. Od prvého kontaktu až po finálnu montáž prebehlo všetko bez problémov a podľa dohody. Priebežne nás informovali o každom kroku realizácie. Veľké plus dávame za vybavenie všetkej potrebnej administratívy a papierovačiek. Montáž prebehla načas, pracovníci boli veľmi šikovní, slušní. Taktiež oceňujeme aj odborné poradenstvo, ochotne nám zodpovedali všetky otázky, ktoré sme mali. S výsledkom sme maximálne spokojní, nemáme čo vytknúť a firmu určite budeme odporúčať.',
    },
  ],
};

export const faq = {
  nadpis: 'Často kladené otázky',
  polozky: [
    {
      otazka: 'Čo je fotovoltaická elektráreň a ako funguje?',
      odpovede: [
        'Je to systém, ktorý vyrába elektrickú energiu zo slnečného žiarenia. Obsahuje striedač, ktorý jednosmerný prúd premení na striedavý. Fotovoltaická elektráreň prednostne zásobuje energiou vašu domácnosť. Pokiaľ je energie zo slnka málo (nepriaznivé počasie, noc), začne systém čerpať zo siete.',
      ],
    },
    {
      otazka: 'Na akú svetovú stranu by mala byť orientovaná?',
      odpovede: [
        'Pre inštaláciu je najvhodnejšia svetová strana juh a kombinácia strán východ západ. Naopak, nevhodná svetová strana pre fotovoltaiku je sever.',
      ],
    },
    {
      otazka: 'Aký je postup v prípade záujmu o fotovoltaickú elektráreň?',
      odpovede: [
        'Predložíte nám informácie o ročnej spotrebe elektrickej energie. Na základe analýzy spotreby vypracujeme cenovú kalkuláciu vrátane energetických ziskov.',
        'Vo vygenerovanom PDF dokumente cenovej ponuky nájdete podrobný cenový rozpis vrátane podrobnej energetickej predikcie pre jednotlivé mesiace.',
        'Nasledujú legislatívne kroky: pošleme žiadosť o rezervovanú kapacitu vášmu distribútorovi a oznámenie na stavebnom úrade.',
        'Po vybavení formalít prichádzajú na rad montáž a spustenie do prevádzky.',
      ],
    },
  ],
};

export const prace = {
  nadpis: 'Niektoré naše práce',
  obrazky: [
    { src: zaklad('/images/img-5b9b6f30-330x185.jpg'), alt: 'Realizácia fotovoltaiky' },
    { src: zaklad('/images/img-b2f004ef-331x185.jpg'), alt: 'Realizácia fotovoltaiky' },
    { src: zaklad('/images/img-9af0b6dc-329x185.jpg'), alt: 'Realizácia fotovoltaiky' },
    { src: zaklad('/images/img-ce26990a-330x185.jpg'), alt: 'Realizácia fotovoltaiky' },
    { src: zaklad('/images/img-1c3b9064-329x185.jpg'), alt: 'Realizácia fotovoltaiky' },
    { src: zaklad('/images/img-f6f6b656-328x184.jpg'), alt: 'Realizácia fotovoltaiky' },
  ],
};

export const blog = {
  nadpis: 'Navštívte náš blog',
  text: 'Chcete sa dozvedieť o fotovoltaike viac? Tak navštívte náš blog.',
  cta: 'Klik na blogové články',
};

export const footer = {
  copyright: '© 2025 GS Solar',
};

/** Polia popup formulára (KontaktPopup.astro) — odosiela sa cez Netlify Forms */
type Pole =
  | {
      typ: 'text' | 'email' | 'tel' | 'textarea';
      name: string;
      label: string;
      placeholder?: string;
      povinne?: boolean;
      /** Pole zaberá celý riadok formulára (inak sú polia v dvoch stĺpcoch) */
      celyRiadok?: boolean;
    }
  | {
      typ: 'select';
      name: string;
      label: string;
      placeholder: string;
      moznosti: string[];
      povinne?: boolean;
      celyRiadok?: boolean;
    }
  | {
      /** Skupina zaškrtávacích políčok — dá sa vybrať viac možností naraz */
      typ: 'checkboxy';
      name: string;
      label: string;
      moznosti: string[];
      /** Musí byť zaškrtnutá aspoň jedna možnosť */
      povinne?: boolean;
    };

export const formular = {
  nazovFormulara: 'cenova-ponuka',
  polia: [
    {
      typ: 'text',
      name: 'meno',
      label: 'Meno a priezvisko',
      placeholder: 'Meno a priezvisko',
      povinne: true,
      celyRiadok: true,
    },
    { typ: 'email', name: 'email', label: 'Email', placeholder: 'Email', povinne: true },
    { typ: 'tel', name: 'telefon', label: 'Telefón', placeholder: 'Telefón', povinne: true },
    {
      typ: 'select',
      name: 'rocna-spotreba',
      label: 'Aká je vaša približná ročná spotreba elektriny v kWh?',
      placeholder: 'Vyberte z možností',
      povinne: true,
      moznosti: [
        'Do 4 000 kWh (mesačne 60 €)',
        '4 000 – 6 000 kWh (mesačne 60 – 90 €)',
        '6 000 – 8 000 kWh (mesačne 90 – 120 €)',
        '8 000 kWh a viac (mesačne nad 120 €)',
      ],
    },
    {
      typ: 'select',
      name: 'rozpocet',
      label: 'Aký je váš rozpočet na inštaláciu fotovoltaiky?',
      placeholder: 'Vyberte z možností',
      povinne: true,
      moznosti: ['Do 5 000 €', '5 000 – 7 000 €', '7 000 – 10 000 €', 'Viac ako 10 000 €'],
    },
    {
      typ: 'checkboxy',
      name: 'vyuzitie-energie',
      label: 'Aké je vaše súčasné využitie elektrickej energie?',
      povinne: true,
      moznosti: [
        'Varenie',
        'Vykurovanie',
        'Svietenie',
        'Ohrev vody',
        'Spotrebiče',
        'Tepelné čerpadlo',
        'Klíma',
        'Nabíjanie elektromobilu',
      ],
    },
    {
      typ: 'select',
      name: 'zvysenie-spotreby',
      label: 'Plánujete v budúcnosti zvýšiť spotrebu elektriny novým využitím?',
      placeholder: 'Vyberte možnosť',
      povinne: true,
      moznosti: ['Áno', 'Nie'],
    },
    {
      typ: 'select',
      name: 'nacenenie-baterie',
      label: 'Máte záujem o nacenenie batérie?',
      placeholder: 'Vyberte možnosť',
      povinne: true,
      moznosti: ['Áno', 'Nie'],
    },
    { typ: 'text', name: 'adresa-instalacie', label: 'Aká je adresa inštalácie?', povinne: true, celyRiadok: true },
  ] satisfies Pole[],
  gdpr: {
    text: 'Súhlasím so spracovaním osobných údajov',
    url: 'https://gssolar.sk/ochrana-sukromia/',
  },
  odoslat: 'Odoslať dopyt',
};

export const dakujeme = {
  nadpis: 'Ďakujeme za váš dopyt!',
  text: 'Vaša žiadosť bola úspešne odoslaná. Ozveme sa vám do 24 hodín s návrhom riešenia a orientačnou kalkuláciou.',
  tlacidlo: 'Späť na hlavnú stránku',
};
