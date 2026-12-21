/* Star of Vydrica – property data, default pricing and texts (EN/SK).
   Everything marked "sample" is placeholder content to be replaced. */
window.VY = window.VY || {};

VY.property = {
  id: 'vydrica-a1',
  name: 'Star of Vydrica',
  guests: 4, bedrooms: 2, beds: 3, baths: 1, size: 78,
  images: {
    exterior: 'assets/img/exterior.svg', living: 'assets/img/living.svg', bedroom: 'assets/img/bedroom.svg',
    kitchen: 'assets/img/kitchen.svg', bathroom: 'assets/img/bathroom.svg', night: 'assets/img/night.svg'
  },
  contact: { email: 'rent@starofvydrica.sk', phone: '+421 900 000 000' } // sample
};

VY.defaults = {
  nightly: 129, weekend: 149, cleaning: 45, cityTax: 3, minNights: 2, maxGuests: 4,
  checkIn: '15:00', checkOut: '11:00', freeCancelDays: 7, instant: true,
  stripePct: 1.5, stripeFixed: 0.25
};

VY.amenities = [
  { g: 'bath', items: [['shower-head','Walk-in shower','Sprchový kút'],['wind','Hair dryer','Fén'],['sparkles','Shampoo & body wash','Šampón a sprchový gél'],['flame','Hot water','Teplá voda'],['shirt','Towels & bathrobes','Uteráky a župany']] },
  { g: 'bed', items: [['washing-machine','Washer & dryer','Práčka so sušičkou'],['bed-double','Premium linens','Kvalitné obliečky'],['moon','Blackout blinds','Zatemňovacie žalúzie'],['baby','Crib on request','Detská postieľka na požiadanie'],['shirt','Iron & board','Žehlička a doska']] },
  { g: 'kitchen', items: [['refrigerator','Fridge & freezer','Chladnička s mrazničkou'],['cooking-pot','Induction hob & oven','Indukčná doska a rúra'],['coffee','Espresso machine','Kávovar na espresso'],['microwave','Microwave','Mikrovlnka'],['utensils','Dishwasher & tableware','Umývačka a riad']] },
  { g: 'services', items: [['wifi','Fast Wi-Fi','Rýchle Wi-Fi'],['air-vent','Air conditioning','Klimatizácia'],['heater','Floor heating','Podlahové kúrenie'],['arrow-up-down','Elevator','Výťah'],['key-round','Self check-in','Samostatný check-in'],['square-parking','Garage parking','Parkovanie v garáži'],['tv','Smart TV 65"','Smart TV 65"'],['shield-check','Smoke detector & first aid','Detektor dymu a lekárnička']] }
];
VY.highlights = [['wifi','wifi'],['air-vent','ac'],['heater','heat'],['arrow-up-down','lift'],['cooking-pot','kitchen'],['washing-machine','washer'],['sun','loggia'],['tv','tv'],['square-parking','parking'],['key-round','selfin']];

VY.i18n = {
  en: {
    'hero.brace':'{riverside}','b.t1':'Book.','b.t2':'{your stay}','x.t1':'Experience.','k.t1':'Contact.','k.t2':'{say hello}',
    'nav.home':'Home','nav.exp':'Experience','nav.contact':'Contact','nav.book':'Book now',
    'menu.mail':'Mail','menu.phone':'Phone','menu.addr':'Address','menu.addrv':'Vydrica, Bratislava – Old Town',
    'hero.sub':'A two-bedroom riverside apartment beneath Bratislava Castle – the Old Town a short walk away, the Danube right outside.',
    'st.guests':'guests','st.bedrooms':'bedrooms','st.beds':'beds','st.baths':'bathroom','st.size':'m²',
    'g.view':'View photos','g.sample':'Illustrations – real photos coming soon',
    'c.h1':'Riverside','c.h2':'calm',
    'c.p1':'The apartment sits in the new Vydrica quarter, between the castle hill and the Danube embankment. Floor-to-ceiling windows, warm oak floors and a calm, light palette make it a home rather than a hotel room.',
    'c.p2':'Two separate bedrooms, a living room with a fully equipped kitchen and a loggia facing the river give room for families, friends or a longer work stay.',
    'c.p3':'Everything is within walking distance: the Old Town, the castle, galleries, cafés and the riverside promenade. The garage spot means you can arrive by car and forget about it.',
    'c.p4':'You book directly with the developer – no platform fees, a personal contact and a flexible approach to check-in.',
    'd.t':'Direct booking','d.p':'Book with the owner – no platform fees','d.b':'Best rate',
    'hl.wifi':'Fast Wi-Fi','hl.ac':'Air conditioning','hl.heat':'Floor heating','hl.lift':'Elevator','hl.kitchen':'Full kitchen','hl.washer':'Washer & dryer','hl.loggia':'River loggia','hl.tv':'Smart TV 65"','hl.parking':'Garage parking','hl.selfin':'Self check-in',
    'am.all':'View all amenities','am.title':'Amenities','am.bath':'Bathroom','am.bed':'Bedroom & laundry','am.kitchen':'Kitchen & dining','am.services':'Services & features',
    'bk.h1':'Book','bk.h2':'your stay','bk.arr':'Arrival','bk.dep':'Departure','bk.guests':'Guests','bk.add':'Add date','bk.search':'Search',
    'bk.adults':'Adults','bk.adultsS':'13 years and older','bk.children':'Children','bk.childrenS':'2–12 years','bk.infants':'Infants','bk.infantsS':'Under 2 – free',
    'bk.max':'Max {n} guests','bk.done':'Done',
    'dp.free':'Available','dp.occ':'Booked','dp.sel':'Your stay','dp.pickA':'Choose your arrival','dp.pickD':'Choose your departure','dp.min':'Minimum stay is {n} nights','dp.clear':'Clear','dp.nights':'{n} nights','dp.night':'1 night','dp.blocked':'Some nights in this range are booked',
    'res.nights':'{n} nights · {g}','res.excl':'incl. cleaning, excl. city tax','res.book':'Book now','res.pick':'Choose your dates to see the price','res.free':'Free cancellation until {d}',
    'g.adult':'adult','g.adults':'adults','g.child':'child','g.children':'children',
    'rm.h1':'The','rm.h2':'rooms',
    'rm.living':'Living room','rm.livingP':'Large windows to the river, a deep sofa and a dining table for six.',
    'rm.kitchen':'Kitchen','rm.kitchenP':'Induction hob, oven, dishwasher and an espresso machine with fresh coffee.',
    'rm.master':'Master bedroom','rm.masterP':'King-size bed, blackout blinds and a built-in wardrobe.',
    'rm.bedroom':'Second bedroom','rm.bedroomP':'Two single beds that join into a double – ideal for kids or friends.',
    'rm.bath':'Bathroom','rm.bathP':'Walk-in shower, backlit mirror, towels and toiletries.',
    'rm.loggia':'Loggia','rm.loggiaP':'Evenings above the Danube with a view of the bridge lights.',
    'loc.h1':'Steps from','loc.h2':'the old town','loc.p':'Vydrica connects the castle hill with the Danube. Walk to the main square in minutes, cross the river for a park run, or just sit on the promenade.',
    'loc.more':'Explore the area',
    'rules.h':'Good to know','rules.in':'Check-in','rules.out':'Check-out','rules.smoke':'No smoking','rules.party':'No parties','rules.pets':'Pets on request','rules.reg':'Accommodation register no.','rules.regv':'to be added',
    'wide.h1':'Live','wide.h2':'by the river',
    'f.res':'Apartment','f.links':'Links','f.privacy':'Privacy','f.terms':'Terms','f.admin':'Admin (demo)','f.rights':'© 2026 All rights reserved.','f.dev':'Rented directly by the developer',
    'sample':'Sample content – to be replaced'
  },
  sk: {
    'hero.brace':'{pri dunaji}','b.t1':'Rezervácia.','b.t2':'{váš pobyt}','x.t1':'Okolie.','k.t1':'Kontakt.','k.t2':'{ozvite sa}',
    'nav.home':'Domov','nav.exp':'Okolie','nav.contact':'Kontakt','nav.book':'Rezervovať',
    'menu.mail':'E-mail','menu.phone':'Telefón','menu.addr':'Adresa','menu.addrv':'Vydrica, Bratislava – Staré Mesto',
    'hero.sub':'Dvojspálňový apartmán pri Dunaji pod Bratislavským hradom – Staré Mesto pár minút pešo, Dunaj priamo pred domom.',
    'st.guests':'hostia','st.bedrooms':'spálne','st.beds':'postele','st.baths':'kúpeľňa','st.size':'m²',
    'g.view':'Pozrieť fotky','g.sample':'Ilustrácie – reálne fotky doplníme',
    'c.h1':'Pokoj','c.h2':'pri rieke',
    'c.p1':'Apartmán je v novej štvrti Vydrica, medzi hradným kopcom a dunajským nábrežím. Okná od podlahy po strop, teplé dubové podlahy a svetlé farby z neho robia domov, nie hotelovú izbu.',
    'c.p2':'Dve samostatné spálne, obývačka s plne vybavenou kuchyňou a lodžia s výhľadom na rieku dávajú priestor rodinám, priateľom aj dlhšiemu pracovnému pobytu.',
    'c.p3':'Všetko je na dosah pešo: Staré Mesto, hrad, galérie, kaviarne aj promenáda. Parkovanie v garáži znamená, že prídete autom a viac ho neriešite.',
    'c.p4':'Rezervujete priamo u developera – bez poplatkov platforiem, s osobným kontaktom a flexibilným check-inom.',
    'd.t':'Priama rezervácia','d.p':'Rezervujte u majiteľa – bez poplatkov platforiem','d.b':'Najlepšia cena',
    'hl.wifi':'Rýchle Wi-Fi','hl.ac':'Klimatizácia','hl.heat':'Podlahové kúrenie','hl.lift':'Výťah','hl.kitchen':'Plná kuchyňa','hl.washer':'Práčka so sušičkou','hl.loggia':'Lodžia k rieke','hl.tv':'Smart TV 65"','hl.parking':'Parkovanie v garáži','hl.selfin':'Samostatný check-in',
    'am.all':'Všetko vybavenie','am.title':'Vybavenie','am.bath':'Kúpeľňa','am.bed':'Spálňa a pranie','am.kitchen':'Kuchyňa a stolovanie','am.services':'Služby a vybavenie',
    'bk.h1':'Rezervujte','bk.h2':'svoj pobyt','bk.arr':'Príchod','bk.dep':'Odchod','bk.guests':'Hostia','bk.add':'Pridať dátum','bk.search':'Hľadať',
    'bk.adults':'Dospelí','bk.adultsS':'od 13 rokov','bk.children':'Deti','bk.childrenS':'2–12 rokov','bk.infants':'Bábätká','bk.infantsS':'do 2 rokov – zdarma',
    'bk.max':'Maximálne {n} hostia','bk.done':'Hotovo',
    'dp.free':'Voľné','dp.occ':'Obsadené','dp.sel':'Váš pobyt','dp.pickA':'Vyberte príchod','dp.pickD':'Vyberte odchod','dp.min':'Minimálny pobyt sú {n} noci','dp.clear':'Vymazať','dp.nights':'{n} nocí','dp.night':'1 noc','dp.blocked':'Niektoré noci v tomto termíne sú obsadené',
    'res.nights':'{n} nocí · {g}','res.excl':'vrátane upratovania, bez miestnej dane','res.book':'Rezervovať','res.pick':'Vyberte termín a uvidíte cenu','res.free':'Bezplatné zrušenie do {d}',
    'g.adult':'dospelý','g.adults':'dospelí','g.child':'dieťa','g.children':'deti',
    'rm.h1':'Izby','rm.h2':'a priestory',
    'rm.living':'Obývačka','rm.livingP':'Veľké okná k rieke, hlboká sedačka a jedálenský stôl pre šiestich.',
    'rm.kitchen':'Kuchyňa','rm.kitchenP':'Indukčná doska, rúra, umývačka a kávovar s čerstvou kávou.',
    'rm.master':'Hlavná spálňa','rm.masterP':'Manželská posteľ king-size, zatemnenie a vstavaná skriňa.',
    'rm.bedroom':'Druhá spálňa','rm.bedroomP':'Dve samostatné postele, ktoré sa dajú spojiť – ideálne pre deti či priateľov.',
    'rm.bath':'Kúpeľňa','rm.bathP':'Sprchový kút, podsvietené zrkadlo, uteráky a kozmetika.',
    'rm.loggia':'Lodžia','rm.loggiaP':'Večery nad Dunajom s výhľadom na svetlá mosta.',
    'loc.h1':'Pár krokov','loc.h2':'od starého mesta','loc.p':'Vydrica spája hradný kopec s Dunajom. Na Hlavné námestie dôjdete za pár minút, cez most sa dostanete do parku a na promenáde si len tak posedíte.',
    'loc.more':'Objavte okolie',
    'rules.h':'Dobré vedieť','rules.in':'Check-in','rules.out':'Check-out','rules.smoke':'Nefajčiarsky','rules.party':'Bez párty','rules.pets':'Zvieratá na požiadanie','rules.reg':'Číslo v registri ubytovania','rules.regv':'doplníme',
    'wide.h1':'Bývajte','wide.h2':'pri rieke',
    'f.res':'Apartmán','f.links':'Odkazy','f.privacy':'Ochrana údajov','f.terms':'Podmienky','f.admin':'Admin (demo)','f.rights':'© 2026 Všetky práva vyhradené.','f.dev':'Prenajíma priamo developer',
    'sample':'Ukážkový obsah – nahradíme'
  }
};
