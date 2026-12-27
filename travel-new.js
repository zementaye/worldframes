// "Try something new": lesser-known things to eat, drink, see and do. Edit freely.
// Tags: E eat, D drink, S see, X do. Items are split by ";". The key '' is the whole country.
(() => {
const more = (code, places) => {
  const c = (window.TRAVEL[code] ||= { T: [], C: {} });
  c.N = {};
  for (const [place, list] of Object.entries(places)) {
    c.N[place] = list.split(';');
    if (place) c.C[place] ||= [];
  }
};
more('et', {
  '': 'E|Chechebsa, torn flatbread with spiced butter and honey;E|Genfo, barley porridge with a butter well;E|Dulet, spiced minced tripe and liver;D|Keneto, a sweet non-alcoholic barley drink;D|Buna qela, coffee husk or leaf drinks;X|Try a round of gebeta, the board game;X|Hear an azmari sing improvised verses about you',
  'Addis Ababa': 'S|Red Terror Martyrs Memorial Museum;S|Zoma Museum, art and architecture in a garden;S|Ethnological Museum in Haile Selassie\'s old palace;X|Ethio-jazz night',
  'Lalibela (north)': 'S|Asheton Maryam monastery up the mountain;X|Catch the Saturday market',
  'Gondar (north)': 'S|Wolleka village pottery;S|Kuskuam palace ruins',
  'Bahir Dar (north)': 'S|Zege peninsula coffee forest walk;X|Watch tankwa papyrus boats being used',
  'Axum (north)': 'S|Debre Damo monastery (men only, climbed by rope)',
  'Harar (east)': 'S|Koremi village of the Argobba;D|Coffee leaf tea (kuti);E|Hulbet marak, a fenugreek dip',
  'Bale: Goba and Robe (southeast)': 'X|Look for the giant mole-rat on Sanetti;S|Dirre Sheikh Hussein shrine (long trip)',
  'Hawassa (south)': 'X|Soak at the Wondo Genet hot springs;E|Amicho or other enset dishes',
  'Arba Minch (south)': 'S|Konso terraced villages;E|Fosese, moringa with dumplings;D|Cheka, a Konso grain drink',
  'Jimma (southwest)': 'S|Kafa forests where coffee grows wild;D|Fresh forest honey tej',
});
more('cn', {
  '': 'E|Biang biang noodles;E|Guoqiao "crossing the bridge" rice noodles;E|Stinky tofu;E|Jianbing from a morning cart;D|Suanmeitang, sour plum drink;D|Butter tea;X|Join the morning tai chi or dancing in a park;X|Ride a high-speed sleeper train',
  Beijing: 'S|798 Art District;S|Jinshanling, a quieter stretch of the Great Wall;D|Douzhi, fermented mung bean drink;X|Cycle the hutong lanes',
  Shanghai: 'S|1933 Old Millfun, a concrete maze of a building;S|Zhujiajiao water town;X|Sunday marriage market in People\'s Park',
  Chengdu: 'X|Slow afternoon in a People\'s Park teahouse with an ear cleaner;X|Watch Sichuan face changing opera;S|Sanxingdui museum masks;E|Rabbit head',
  "Xi'an": 'E|Roujiamo;E|Yangrou paomo, bread soaked in lamb soup;X|Cycle on top of the city wall',
  'Yunnan (Dali, Lijiang)': 'E|Rushan, fried milk fan;S|Shaxi old market town;X|Hike Tiger Leaping Gorge',
  'Guizhou': 'E|Sour fish soup;S|Zhaoxing Dong village drum towers;S|Huangguoshu waterfall',
  Zhangjiajie: 'S|Sandstone pillar forest;X|Cable car to Tianmen Mountain',
});
more('ke', { '': 'E|Mutura, Kenyan blood sausage;E|Irio;D|Muratina at a ceremony', Nairobi: 'S|Karura Forest caves;X|Matatu art ride', Mombasa: 'E|Viazi karai;S|Gede ruins near Watamu;S|Haller Park', 'Lamu': 'X|Dhow sail;S|Car-free old town' });
more('tz', { '': 'E|Urojo, Zanzibar mix soup;E|Ndizi nyama;D|Mbege banana brew', Zanzibar: 'X|Night food at Forodhani;S|Jozani Forest red colobus', Arusha: 'S|Lake Natron;X|Visit Hadzabe country respectfully', Moshi: 'S|Chemka hot springs' });
more('rw', { '': 'E|Isombe, cassava leaves;D|Ikivuguto fermented milk', Kigali: 'S|Inema Arts Center', Musanze: 'S|Musanze caves;X|Golden monkey trek', 'Lake Kivu': 'X|Congo Nile Trail;X|Singing fishermen at dusk' });
more('ug', { '': 'E|Luwombo, stew steamed in banana leaves;D|Bushera', Kampala: 'S|Ndere cultural show', Jinja: 'X|Village bike tour', 'Lake Bunyonyi': 'X|Dugout canoe between islands' });
more('dj', { '': 'E|Skoudehkaris;E|Yemeni-style baked fish', 'Djibouti City': 'S|Lake Abbe limestone chimneys;S|Day Forest' });
more('eg', { '': 'E|Feteer meshaltet;E|Molokhia;D|Sahlab;D|Sugar cane juice', Cairo: 'S|Al-Muizz Street at night;S|Manial Palace', Luxor: 'S|Deir el-Medina workers tombs', Alexandria: 'S|Catacombs of Kom el Shoqafa', Siwa: 'X|Float in salt lakes;S|Shali fortress' });
more('ma', { '': 'E|Rfissa;E|Bissara bean soup;E|Msemen;D|Almond and avocado juice', Marrakech: 'S|Agafay stone desert', Fes: 'S|Volubilis Roman ruins', Chefchaouen: 'X|Hike to Akchour waterfalls', Essaouira: 'X|Gnawa music;S|Argan cooperative' });
more('za', { '': 'E|Bobotie;E|Malva pudding;D|Amasi', 'Cape Town': 'S|Bo-Kaap and a Cape Malay cooking class;S|Babylonstoren garden', Johannesburg: 'S|Cradle of Humankind caves', Durban: 'S|Victoria Street spice market', 'Drakensberg': 'S|San rock art;X|Amphitheatre hike' });
more('gh', { '': 'E|Red red;E|Kelewele;D|Palm wine', Accra: 'S|Fantasy coffin workshops in Teshie', 'Cape Coast': 'S|Nzulezu stilt village', Kumasi: 'S|Kente weaving at Bonwire;S|Manhyia Palace', Tamale: 'S|Larabanga mosque;X|Mole walking safari' });
more('ng', { '': 'E|Ofada rice with ayamase;E|Nkwobi;D|Kunu', Lagos: 'S|New Afrika Shrine;X|Boat to Tarkwa Bay', Abuja: 'X|Jabi Lake evening', Osogbo: 'S|Osun-Osogbo sacred grove' });
more('sn', { '': 'E|Yassa;E|Thiakry;D|Cafe Touba', Dakar: 'X|Pirogue to Ngor Island;S|Museum of Black Civilisations', 'Saint-Louis': 'S|Djoudj bird park', 'Saloum Delta': 'X|Canoe through mangroves' });
more('ae', { '': 'E|Regag flatbread;E|Harees;D|Camel milk', Dubai: 'S|Al Qudra lakes;S|Alserkal Avenue galleries', 'Abu Dhabi': 'S|Al Ain oasis;X|Mangrove kayaking', 'Ras Al Khaimah': 'X|Jebel Jais mountain drive' });
more('sa', { '': 'E|Jareesh;E|Mutabbaq;D|Sobia', Riyadh: 'S|Edge of the World cliffs', Jeddah: 'X|Snorkel in the Red Sea', AlUla: 'S|Jabal Ikmah inscriptions', Abha: 'S|Rijal Almaa village' });
more('tr', { '': 'E|Menemen;E|Kokorec;D|Salgam, turnip juice;D|Boza', Istanbul: 'S|Balat streets;X|Soak in a hamam', Cappadocia: 'S|Derinkuyu underground city', Gaziantep: 'E|Beyran soup;S|Zeugma mosaics', Trabzon: 'S|Sumela monastery' });
more('it', { '': 'E|Lampredotto, Florentine tripe roll;E|Arancini;D|Chinotto', Rome: 'S|Quartiere Coppede;S|Aventine keyhole', Florence: 'S|Bardini Garden', Venice: 'X|Cicchetti bar crawl;S|Burano lace island', Naples: 'S|Underground Naples', Matera: 'S|Sassi cave dwellings' });
more('fr', { '': 'E|Aligot;E|Socca;D|Sirop with water', Paris: 'S|Petite Ceinture old railway;S|Musee de la Chasse', Nice: 'S|Eze hill village', Lyon: 'X|Find the traboules passageways', Strasbourg: 'E|Tarte flambee' });
more('es', { '': 'E|Salmorejo;E|Pimientos de Padron;D|Tinto de verano', Madrid: 'S|Temple of Debod at sunset', Barcelona: 'S|Bunkers del Carmel viewpoint', Seville: 'S|Italica Roman ruins', 'Basque Country': 'E|Pintxos crawl;S|Gaztelugatxe' });
more('pt', { '': 'E|Francesinha;E|Alheira sausage;D|Ginjinha', Lisbon: 'S|National Tile Museum', Porto: 'S|Douro valley train', Sintra: 'S|Quinta da Regaleira well' });
more('gb', { '': 'E|Scotch egg;E|Welsh rarebit;D|Dandelion and burdock', London: 'S|Leighton House;S|God\'s Own Junkyard neon', Edinburgh: 'S|Dean Village', Manchester: 'S|John Rylands Library', York: 'X|Walk the city walls' });
more('de', { '': 'E|Maultaschen;E|Flammkuchen;D|Apfelschorle', Berlin: 'S|Teufelsberg listening station;X|Swim at a lake', Munich: 'X|Watch river surfers on the Eisbach', Hamburg: 'S|Miniatur Wunderland' });
more('nl', { '': 'E|Raw herring;E|Kibbeling;D|Chocomel', Amsterdam: 'X|Free ferry to NDSM wharf', Utrecht: 'X|Canal wharf cafes', Giethoorn: 'X|Boat through the village' });
more('ch', { '': 'E|Alplermagronen;D|Rivella', Zurich: 'X|Swim in the river Limmat', Interlaken: 'S|Lauterbrunnen waterfalls', Bern: 'X|Float down the Aare in summer' });
more('gr', { '': 'E|Loukoumades;E|Saganaki;D|Mountain tea', Athens: 'S|Anafiotika lanes', Santorini: 'S|Akrotiri excavations', Meteora: 'S|Cliff-top monasteries' });
more('us', { '': 'E|Gumbo;E|Frybread;D|Root beer float', 'New York': 'S|The Cloisters;E|Food tour of Jackson Heights', 'Washington DC': 'S|Dumbarton Oaks gardens', 'Los Angeles': 'S|Museum of Jurassic Technology', 'San Francisco': 'S|Wave Organ;S|Seward Street slides', 'New Orleans': 'X|Second line parade' });
more('ca', { '': 'E|Butter tart;E|Bannock;D|Caesar cocktail', Toronto: 'S|Scarborough Bluffs', Vancouver: 'X|Lynn Canyon suspension bridge', Montreal: 'E|Montreal bagels hot from a wood oven' });
more('br', { '': 'E|Acaraje;E|Tapioca crepe;D|Caldo de cana', 'Rio de Janeiro': 'S|Parque Lage;X|Santa Teresa tram', 'Sao Paulo': 'S|Batman Alley', Salvador: 'X|Watch capoeira;S|Pelourinho' });
more('mx', { '': 'E|Chapulines, toasted grasshoppers;E|Huitlacoche quesadilla;D|Tejate;D|Pulque', 'Mexico City': 'X|Trajinera boats in Xochimilco', Cancun: 'S|Ek Balam ruins', Oaxaca: 'S|Hierve el Agua' });
more('ar', { '': 'E|Provoleta;E|Locro;D|Fernet with cola', 'Buenos Aires': 'S|El Ateneo bookshop;X|San Telmo Sunday market', Salta: 'S|Hill of Seven Colours' });
more('pe', { '': 'E|Anticuchos;E|Causa;D|Emoliente', Lima: 'S|Huaca Pucllana', Cusco: 'S|Maras salt pans;S|Moray terraces', Puno: 'X|Stay on Lake Titicaca' });
more('jp', { '': 'E|Okonomiyaki;E|Natto;D|Amazake;X|Sleep in a temple lodging', Tokyo: 'S|Gotokuji lucky cat temple;X|Yanaka old streets', Kyoto: 'S|Otagi Nenbutsu-ji statues', Osaka: 'E|Kushikatsu', Naoshima: 'S|Art island museums' });
more('kr', { '': 'E|Hotteok;E|Sannakji, live octopus (choking risk, chew well);D|Makgeolli', Seoul: 'S|Ikseon-dong alleys;X|Night in a jjimjilbang', Busan: 'S|Haedong Yonggungsa sea temple', Jeonju: 'E|Bibimbap in its home town;S|Hanok village' });
more('in', { '': 'E|Pani puri;E|Litti chokha;D|Sol kadhi', Delhi: 'S|Agrasen ki Baoli stepwell', Agra: 'S|Mehtab Bagh view', Jaipur: 'S|Panna Meena stepwell', Mumbai: 'S|Banganga Tank', Kerala: 'X|Backwater boat;X|Watch Kathakali' });
more('th', { '': 'E|Khao soi;E|Sai ua sausage;D|Butterfly pea drink', Bangkok: 'S|Bang Krachao green lung', 'Chiang Mai': 'S|Wat Pha Lat forest temple', Phuket: 'S|Old Town shophouses', Sukhothai: 'X|Cycle the ruins' });
more('id', { '': 'E|Rendang;E|Gado-gado;D|Es cendol;D|Jamu herbal tonic', Bali: 'S|Sidemen valley', Yogyakarta: 'E|Gudeg, young jackfruit stew;X|Make batik', 'Flores': 'X|See Komodo dragons' });
more('au', { '': 'E|Barramundi;E|Lamington;D|Lemon myrtle tea;X|Aboriginal-led walking tour', Sydney: 'S|Wendy Whiteley\'s Secret Garden', Melbourne: 'X|Penguins at St Kilda', Hobart: 'S|MONA museum' });
})();
