// Suggestions for the travel checklist. Edit freely: T = things for the whole country,
// C = extra things per city. Each item starts with a tag: E eat, D drink, S see, X do.
window.TRAVEL = {
  et: {
    T: ['E|Shiro wat with injera', 'E|Doro wat', 'E|Kitfo (ask for lebleb if you want it lightly cooked)', 'E|Tere siga, raw beef (parasite risk: choose a busy, trusted butcher house)', 'E|Beyaynetu, the fasting platter', 'E|Firfir for breakfast', 'D|Coffee at a full jebena ceremony', 'D|Tej, honey wine', 'D|Spris, layered fresh juice', 'X|Learn to say ameseginalehu (thank you)', 'X|Share a gursha with a new friend', 'X|Dance eskista'],
    C: {
      'Addis Ababa': ['S|National Museum (see Lucy)', 'S|Holy Trinity Cathedral', 'S|Unity Park', 'X|Walk around Merkato market', 'X|Hike up to Entoto', 'D|Macchiato at Tomoca', 'X|Traditional music and dinner at a cultural restaurant'],
      'Lalibela (north)': ['S|The rock-hewn churches', 'S|Church of Saint George (Bete Giyorgis)', 'S|Yemrehanna Kristos church', 'D|Tej at a local tej bet'],
      'Gondar (north)': ['S|Fasil Ghebbi royal enclosure', 'S|Debre Berhan Selassie church', 'S|Fasilides Bath', 'X|Trek in the Simien Mountains and watch geladas'],
      'Bahir Dar (north)': ['X|Boat trip to the Lake Tana monasteries', 'S|Blue Nile Falls', 'E|Fresh fish from Lake Tana'],
      'Axum (north)': ['S|The stelae field', 'S|Saint Mary of Zion', 'S|Yeha temple'],
      'Mekelle (north)': ['S|Rock churches of Gheralta', 'S|Yohannes IV palace museum', 'E|Tihlo, barley balls with meat sauce'],
      'Semera / Danakil (northeast)': ['S|Erta Ale volcano', 'S|Dallol colour fields', 'S|Salt caravans (go only with a tour)'],
      'Harar (east)': ['S|Walk the old walled city (Jugol)', 'X|Watch the hyena feeding at night', 'S|Arthur Rimbaud house', 'D|Harar coffee'],
      'Dire Dawa (east)': ['X|Visit the Kefira market', 'S|The old railway station'],
      'Bale: Goba and Robe (southeast)': ['X|Hike in Bale Mountains National Park', 'S|Ethiopian wolf on the Sanetti Plateau', 'S|Mountain nyala at Dinsho', 'S|Harenna Forest', 'S|Sof Omar Caves'],
      'Hawassa (south)': ['X|Morning fish market on Lake Hawassa', 'E|Fish with mitmita by the lake', 'S|Monkeys in Amora Gedel park'],
      'Arba Minch (south)': ['X|Boat on Lake Chamo to see crocodiles and hippos', 'S|Nech Sar National Park', 'S|Dorze village bamboo houses', 'E|Kurkufa, a southern dish'],
      'Jimma (southwest)': ['S|Aba Jifar palace', 'X|Visit a coffee farm'],
    },
  },
};
// compact entries for other countries: [country list, {city: list}]
(() => {
const add = (code, T, C = {}) => { window.TRAVEL[code] = { T: T.split(';'), C: Object.fromEntries(Object.entries(C).map(([k, v]) => [k, v.split(';')])) }; };
add('ke', 'E|Nyama choma;E|Ugali with sukuma wiki;D|Kenyan tea (chai);X|Go on a safari', { Nairobi: 'S|Nairobi National Park;S|Giraffe Centre;S|Karen Blixen Museum', Mombasa: 'S|Fort Jesus;X|Walk the Old Town;E|Swahili biryani', 'Maasai Mara': 'X|Game drive;X|Balloon safari (pricey)' });
add('tz', 'E|Pilau;E|Chipsi mayai;D|Coffee from the Kilimanjaro slopes', { Zanzibar: 'S|Stone Town;X|Spice farm tour;X|Swim at Nungwi', Arusha: 'X|Serengeti or Ngorongoro safari', Moshi: 'S|Mount Kilimanjaro views;X|Materuni waterfall hike' });
add('rw', 'E|Brochettes;D|Rwandan coffee;X|Join Umuganda if invited', { Kigali: 'S|Genocide Memorial;X|Kimironko market', Musanze: 'X|Gorilla trek (expensive permit)' });
add('ug', 'E|Rolex (egg chapati);E|Matoke;X|Spot wildlife', { Kampala: 'S|Kasubi Tombs;X|Boda tour', Jinja: 'S|Source of the Nile;X|Rafting' });
add('dj', 'E|Fah-fah stew;D|Spiced tea', { 'Djibouti City': 'S|Lake Assal;X|Swim with whale sharks (seasonal)' });
add('eg', 'E|Koshari;E|Ful and taameya;D|Karkade', { Cairo: 'S|Pyramids of Giza;S|Grand Egyptian Museum;X|Khan el-Khalili market', Luxor: 'S|Valley of the Kings;S|Karnak temple', Alexandria: 'S|Bibliotheca Alexandrina;E|Seafood' });
add('ma', 'E|Tagine;E|Couscous on Friday;D|Mint tea', { Marrakech: 'S|Jemaa el-Fnaa;S|Majorelle Garden', Fes: 'S|The old medina and tanneries', Chefchaouen: 'X|Wander the blue streets' });
add('za', 'E|Braai;E|Bunny chow;D|Rooibos', { 'Cape Town': 'S|Table Mountain;S|Robben Island;S|Boulders Beach penguins', Johannesburg: 'S|Apartheid Museum;X|Tour Soweto', Durban: 'E|Bunny chow where it began' });
add('gh', 'E|Jollof rice;E|Waakye;D|Sobolo', { Accra: 'S|Kwame Nkrumah Memorial Park;X|Makola market', 'Cape Coast': 'S|Cape Coast Castle;X|Kakum canopy walk' });
add('ng', 'E|Jollof rice;E|Suya;D|Zobo', { Lagos: 'S|Nike Art Gallery;S|Lekki Conservation Centre', Abuja: 'S|Zuma Rock' });
add('sn', 'E|Thieboudienne;D|Ataya tea;D|Bissap', { Dakar: 'S|Goree Island;S|African Renaissance Monument' });
add('ae', 'E|Shawarma;E|Luqaimat;D|Karak chai', { Dubai: 'S|Burj Khalifa;X|Abra ride on the Creek;X|Desert safari', 'Abu Dhabi': 'S|Sheikh Zayed Grand Mosque;S|Louvre Abu Dhabi' });
add('sa', 'E|Kabsa;D|Arabic coffee with dates', { Riyadh: 'S|At-Turaif in Diriyah', Jeddah: 'S|Al-Balad old town', AlUla: 'S|Hegra tombs' });
add('tr', 'E|Kebab;E|Baklava;D|Turkish tea', { Istanbul: 'S|Hagia Sophia;S|Grand Bazaar;X|Bosphorus ferry', Cappadocia: 'X|Balloon at sunrise;S|Goreme cave churches' });
add('it', 'E|Pasta made locally;E|Gelato;D|Espresso at the bar', { Rome: 'S|Colosseum;S|Vatican Museums;X|Coin in the Trevi Fountain', Florence: 'S|Uffizi;S|The Duomo', Venice: 'X|Vaporetto on the Grand Canal', Naples: 'E|Pizza margherita;S|Pompeii' });
add('fr', 'E|Croissant;E|Crepes;X|Cheese from a market', { Paris: 'S|Eiffel Tower;S|Louvre;X|Walk along the Seine', Nice: 'X|Promenade des Anglais', Lyon: 'E|Lunch in a bouchon' });
add('es', 'E|Tapas;E|Paella;D|Horchata', { Madrid: 'S|Prado Museum;E|Churros with chocolate', Barcelona: 'S|Sagrada Familia;S|Park Guell', Seville: 'X|Flamenco show;S|Alcazar' });
add('pt', 'E|Pastel de nata;E|Bacalhau', { Lisbon: 'X|Ride tram 28;S|Belem Tower', Porto: 'S|Dom Luis bridge;D|Port wine' });
add('gb', 'E|Fish and chips;E|Sunday roast;D|Tea', { London: 'S|British Museum;S|Tower of London;X|Walk the South Bank', Edinburgh: 'S|Edinburgh Castle;X|Climb Arthur\'s Seat', Manchester: 'S|Old Trafford' });
add('de', 'E|Currywurst;E|Pretzel;X|Visit a Christmas market in season', { Berlin: 'S|Brandenburg Gate;S|East Side Gallery', Munich: 'S|Marienplatz;X|English Garden' });
add('nl', 'E|Stroopwafel;X|Ride a bike', { Amsterdam: 'S|Rijksmuseum;S|Anne Frank House;X|Canal cruise' });
add('ch', 'E|Fondue;E|Swiss chocolate', { Zurich: 'X|Walk the old town', Interlaken: 'S|Jungfraujoch;X|Lake boat ride' });
add('gr', 'E|Souvlaki;E|Greek salad', { Athens: 'S|Acropolis;X|Plaka stroll', Santorini: 'X|Sunset at Oia' });
add('us', 'E|A classic burger;E|BBQ;X|Watch a live game', { 'New York': 'S|Statue of Liberty;S|Central Park;X|Walk Brooklyn Bridge', 'Washington DC': 'S|Smithsonian museums;E|Ethiopian food around U Street', 'Los Angeles': 'S|Griffith Observatory', 'San Francisco': 'S|Golden Gate Bridge' });
add('ca', 'E|Poutine;E|Maple syrup treats', { Toronto: 'S|CN Tower;X|Day trip to Niagara Falls', Vancouver: 'X|Cycle Stanley Park', Montreal: 'S|Old Montreal' });
add('br', 'E|Feijoada;E|Pao de queijo;D|Caipirinha', { 'Rio de Janeiro': 'S|Christ the Redeemer;S|Sugarloaf;X|Copacabana', 'Sao Paulo': 'S|Paulista Avenue' });
add('mx', 'E|Tacos al pastor;E|Mole;D|Agua fresca', { 'Mexico City': 'S|Teotihuacan;S|Anthropology Museum', Cancun: 'S|Chichen Itza;X|Swim in a cenote' });
add('ar', 'E|Asado;E|Empanadas;D|Mate', { 'Buenos Aires': 'X|Tango show;S|La Boca' });
add('pe', 'E|Ceviche;D|Chicha morada', { Lima: 'S|Miraflores cliffs', Cusco: 'S|Machu Picchu;S|Sacred Valley' });
add('cn', 'E|Dumplings;E|Hot pot;D|Chinese tea', { Beijing: 'S|Great Wall;S|Forbidden City', Shanghai: 'X|Walk the Bund', Guangzhou: 'E|Dim sum' });
add('jp', 'E|Ramen;E|Sushi;D|Matcha;X|Bathe in an onsen', { Tokyo: 'S|Senso-ji;X|Shibuya crossing', Kyoto: 'S|Fushimi Inari;S|Kinkaku-ji', Osaka: 'E|Takoyaki in Dotonbori' });
add('kr', 'E|Bibimbap;E|Korean BBQ', { Seoul: 'S|Gyeongbokgung;X|Myeongdong street food', Busan: 'S|Gamcheon Culture Village' });
add('in', 'E|Biryani;E|Masala dosa;D|Masala chai', { Delhi: 'S|Red Fort;S|Qutub Minar', Agra: 'S|Taj Mahal', Jaipur: 'S|Amber Fort', Mumbai: 'S|Gateway of India;E|Vada pav' });
add('th', 'E|Pad thai;E|Mango sticky rice;D|Thai iced tea', { Bangkok: 'S|Grand Palace;S|Wat Arun', 'Chiang Mai': 'S|Doi Suthep;X|Night market', Phuket: 'X|Island hopping' });
add('id', 'E|Nasi goreng;E|Satay;D|Indonesian coffee', { Bali: 'S|Ubud rice terraces;S|Uluwatu temple', Yogyakarta: 'S|Borobudur;S|Prambanan' });
add('au', 'E|Meat pie;D|Flat white', { Sydney: 'S|Opera House;X|Bondi to Coogee walk', Melbourne: 'X|Laneway cafes;X|Great Ocean Road' });
})();
