import { useState, useEffect } from "react";
import svgPaths from "./svg-l5kh1qv57t";
import ModalComponent from "./Modal-162-936";
import SuccessModal from "./Modal-163-1139";

// Province data organized by region
const provincesByRegion: Record<string, string[]> = {
  "NCR": ["Metro Manila"],
  "CAR": ["Abra", "Apayao", "Benguet", "Ifugao", "Kalinga", "Mountain Province"],
  "Region I": ["Ilocos Norte", "Ilocos Sur", "La Union", "Pangasinan"],
  "Region II": ["Batanes", "Cagayan", "Isabela", "Nueva Vizcaya", "Quirino"],
  "Region III": ["Aurora", "Bataan", "Bulacan", "Nueva Ecija", "Pampanga", "Tarlac", "Zambales"],
  "Region IV-A": ["Batangas", "Cavite", "Laguna", "Quezon", "Rizal"],
  "Region IV-B": ["Marinduque", "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Romblon"],
  "Region V": ["Albay", "Camarines Norte", "Camarines Sur", "Catanduanes", "Masbate", "Sorsogon"],
  "Region VI": ["Aklan", "Antique", "Capiz", "Guimaras", "Iloilo", "Negros Occidental"],
  "Region VII": ["Bohol", "Cebu", "Negros Oriental", "Siquijor"],
  "Region VIII": ["Biliran", "Eastern Samar", "Leyte", "Northern Samar", "Samar", "Southern Leyte"],
  "Region IX": ["Zamboanga del Norte", "Zamboanga del Sur", "Zamboanga Sibugay"],
  "Region X": ["Bukidnon", "Camiguin", "Lanao del Norte", "Misamis Occidental", "Misamis Oriental"],
  "Region XI": ["Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental", "Davao Oriental"],
  "Region XII": ["Cotabato", "Sarangani", "South Cotabato", "Sultan Kudarat"],
  "Region XIII": ["Agusan del Norte", "Agusan del Sur", "Dinagat Islands", "Surigao del Norte", "Surigao del Sur"],
  "BARMM": ["Basilan", "Lanao del Sur", "Maguindanao", "Sulu", "Tawi-Tawi"]
};

// City/Municipality data organized by province (representative sample for all provinces)
const citiesByProvince: Record<string, string[]> = {
  "Metro Manila": ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Quezon City", "San Juan", "Taguig", "Valenzuela", "Pateros"],
  "Abra": ["Bangued", "Boliney", "Bucay", "Bucloc", "Daguioman", "Danglas", "Dolores", "La Paz", "Lacub", "Lagangilang", "Lagayan", "Langiden", "Licuan-Baay", "Luba", "Malibcong", "Manabo", "Peñarrubia", "Pidigan", "Pilar", "Sallapadan", "San Isidro", "San Juan", "San Quintin", "Tayum", "Tineg", "Tubo", "Villaviciosa"],
  "Apayao": ["Calanasan", "Conner", "Flora", "Kabugao", "Luna", "Pudtol", "Santa Marcela"],
  "Benguet": ["Atok", "Baguio City", "Bakun", "Bokod", "Buguias", "Itogon", "Kabayan", "Kapangan", "Kibungan", "La Trinidad", "Mankayan", "Sablan", "Tuba", "Tublay"],
  "Ifugao": ["Aguinaldo", "Alfonso Lista", "Asipulo", "Banaue", "Hingyon", "Hungduan", "Kiangan", "Lagawe", "Lamut", "Mayoyao", "Tinoc"],
  "Kalinga": ["Balbalan", "Lubuagan", "Pasil", "Pinukpuk", "Rizal", "Tabuk City", "Tanudan", "Tinglayan"],
  "Mountain Province": ["Barlig", "Bauko", "Besao", "Bontoc", "Natonin", "Paracelis", "Sabangan", "Sadanga", "Sagada", "Tadian"],
  "Ilocos Norte": ["Laoag City", "Batac City", "Bacarra", "Badoc", "Bangui", "Banna", "Burgos", "Carasi", "Currimao", "Dingras", "Dumalneg", "Marcos", "Nueva Era", "Pagudpud", "Paoay", "Pasuquin", "Piddig", "Pinili", "San Nicolas", "Sarrat", "Solsona", "Vintar"],
  "Ilocos Sur": ["Vigan City", "Candon City", "Bantay", "Burgos", "Cabugao", "Caoayan", "Cervantes", "Galimuyod", "Lidlidda", "Magsingal", "Nagbukel", "Narvacan", "Quirino", "Salcedo", "San Emilio", "San Esteban", "San Ildefonso", "San Juan", "San Vicente", "Santa", "Santa Catalina", "Santa Cruz", "Santa Lucia", "Santa Maria", "Santiago", "Santo Domingo", "Sigay", "Sinait", "Sugpon", "Suyo", "Tagudin"],
  "La Union": ["San Fernando City", "Agoo", "Aringay", "Bacnotan", "Bagulin", "Balaoan", "Bangar", "Bauang", "Burgos", "Caba", "Luna", "Naguilian", "Pugo", "Rosario", "San Gabriel", "San Juan", "Santo Tomas", "Santol", "Sudipen", "Tubao"],
  "Pangasinan": ["Dagupan City", "San Carlos City", "Urdaneta City", "Alaminos City", "Agno", "Aguilar", "Alcala", "Anda", "Asingan", "Balungao", "Bani", "Basista", "Bautista", "Bayambang", "Binalonan", "Binmaley", "Bolinao", "Bugallon", "Burgos", "Calasiao", "Dasol", "Infanta", "Labrador", "Laoac", "Lingayen", "Mabini", "Malasiqui", "Manaoag", "Mangaldan", "Mangatarem", "Mapandan", "Natividad", "Pozorrubio", "Rosales", "San Fabian", "San Jacinto", "San Manuel", "San Nicolas", "San Quintin", "Santa Barbara", "Santa Maria", "Santo Tomas", "Sison", "Sual", "Tayug", "Umingan", "Urbiztondo", "Villasis"],
  "Batanes": ["Basco", "Itbayat", "Ivana", "Mahatao", "Sabtang", "Uyugan"],
  "Cagayan": ["Tuguegarao City", "Aparri", "Baggao", "Alcala", "Allacapan", "Amulung", "Ballesteros", "Buguey", "Calayan", "Camalaniugan", "Claveria", "Enrile", "Gattaran", "Gonzaga", "Iguig", "Lal-lo", "Lasam", "Pamplona", "Peñablanca", "Piat", "Rizal", "Sanchez-Mira", "Santa Ana", "Santa Praxedes", "Santa Teresita", "Santo Niño", "Solana", "Tuao"],
  "Isabela": ["Ilagan City", "Santiago City", "Cauayan City", "Alicia", "Angadanan", "Aurora", "Benito Soliven", "Burgos", "Cabagan", "Cabatuan", "Cordon", "Delfin Albano", "Dinapigue", "Divilacan", "Echague", "Gamu", "Jones", "Luna", "Maconacon", "Mallig", "Naguilian", "Palanan", "Quezon", "Quirino", "Ramon", "Reina Mercedes", "Roxas", "San Agustin", "San Guillermo", "San Isidro", "San Manuel", "San Mariano", "San Mateo", "San Pablo", "Santa Maria", "Santo Tomas", "Tumauini"],
  "Nueva Vizcaya": ["Bayombong", "Solano", "Alfonso Castaneda", "Ambaguio", "Aritao", "Bagabag", "Bambang", "Diadi", "Dupax del Norte", "Dupax del Sur", "Kasibu", "Kayapa", "Quezon", "Santa Fe", "Villaverde"],
  "Quirino": ["Cabarroguis", "Diffun", "Maddela", "Aglipay", "Nagtipunan", "Saguday"],
  "Aurora": ["Baler", "Casiguran", "Dilasag", "Dinalungan", "Dingalan", "Dipaculao", "Maria Aurora", "San Luis"],
  "Bataan": ["Balanga City", "Abucay", "Bagac", "Dinalupihan", "Hermosa", "Limay", "Mariveles", "Morong", "Orani", "Orion", "Pilar", "Samal"],
  "Bulacan": ["Malolos City", "Meycauayan City", "San Jose del Monte City", "Angat", "Balagtas", "Baliuag", "Bocaue", "Bulakan", "Bustos", "Calumpit", "Doña Remedios Trinidad", "Guiguinto", "Hagonoy", "Marilao", "Norzagaray", "Obando", "Pandi", "Paombong", "Plaridel", "Pulilan", "San Ildefonso", "San Miguel", "San Rafael", "Santa Maria"],
  "Nueva Ecija": ["Cabanatuan City", "Gapan City", "Muñoz City", "Palayan City", "San Jose City", "Aliaga", "Bongabon", "Cabiao", "Carranglan", "Cuyapo", "Gabaldon", "General Mamerto Natividad", "General Tinio", "Guimba", "Jaen", "Laur", "Licab", "Llanera", "Lupao", "Nampicuan", "Pantabangan", "Peñaranda", "Quezon", "Rizal", "San Antonio", "San Isidro", "San Leonardo", "Santa Rosa", "Santo Domingo", "Talavera", "Talugtug", "Zaragoza"],
  "Pampanga": ["Angeles City", "San Fernando City", "Mabalacat City", "Apalit", "Arayat", "Bacolor", "Candaba", "Floridablanca", "Guagua", "Lubao", "Macabebe", "Magalang", "Masantol", "Mexico", "Minalin", "Porac", "San Luis", "San Simon", "Santa Ana", "Santa Rita", "Santo Tomas", "Sasmuan"],
  "Tarlac": ["Tarlac City", "Anao", "Bamban", "Camiling", "Capas", "Concepcion", "Gerona", "La Paz", "Mayantoc", "Moncada", "Paniqui", "Pura", "Ramos", "San Clemente", "San Jose", "San Manuel", "Santa Ignacia", "Victoria"],
  "Zambales": ["Olongapo City", "Botolan", "Cabangan", "Candelaria", "Castillejos", "Iba", "Masinloc", "Palauig", "San Antonio", "San Felipe", "San Marcelino", "San Narciso", "Santa Cruz", "Subic"],
  "Batangas": ["Batangas City", "Lipa City", "Tanauan City", "Agoncillo", "Alitagtag", "Balayan", "Balete", "Bauan", "Calaca", "Calatagan", "Cuenca", "Ibaan", "Laurel", "Lemery", "Lian", "Lobo", "Mabini", "Malvar", "Mataasnakahoy", "Nasugbu", "Padre Garcia", "Rosario", "San Jose", "San Juan", "San Luis", "San Nicolas", "San Pascual", "Santa Teresita", "Santo Tomas", "Taal", "Talisay", "Taysan", "Tingloy", "Tuy"],
  "Cavite": ["Bacoor City", "Cavite City", "Dasmariñas City", "General Trias City", "Imus City", "Tagaytay City", "Trece Martires City", "Alfonso", "Amadeo", "Carmona", "General Emilio Aguinaldo", "General Mariano Alvarez", "Indang", "Kawit", "Magallanes", "Maragondon", "Mendez", "Naic", "Noveleta", "Rosario", "Silang", "Tanza", "Ternate"],
  "Laguna": ["Biñan City", "Cabuyao City", "Calamba City", "San Pablo City", "San Pedro City", "Santa Rosa City", "Alaminos", "Bay", "Calauan", "Cavinti", "Famy", "Kalayaan", "Liliw", "Los Baños", "Luisiana", "Lumban", "Mabitac", "Magdalena", "Majayjay", "Nagcarlan", "Paete", "Pagsanjan", "Pakil", "Pangil", "Pila", "Rizal", "Santa Cruz", "Santa Maria", "Siniloan", "Victoria"],
  "Quezon": ["Lucena City", "Tayabas City", "Agdangan", "Alabat", "Atimonan", "Buenavista", "Burdeos", "Calauag", "Candelaria", "Catanauan", "Dolores", "General Luna", "General Nakar", "Guinayangan", "Gumaca", "Infanta", "Jomalig", "Lopez", "Lucban", "Macalelon", "Mauban", "Mulanay", "Padre Burgos", "Pagbilao", "Panukulan", "Patnanungan", "Perez", "Pitogo", "Plaridel", "Polillo", "Quezon", "Real", "Sampaloc", "San Andres", "San Antonio", "San Francisco", "San Narciso", "Sariaya", "Tagkawayan", "Tiaong", "Unisan"],
  "Rizal": ["Antipolo City", "Angono", "Baras", "Binangonan", "Cainta", "Cardona", "Jalajala", "Morong", "Pililla", "Rodriguez", "San Mateo", "Tanay", "Taytay", "Teresa"],
  "Marinduque": ["Boac", "Buenavista", "Gasan", "Mogpog", "Santa Cruz", "Torrijos"],
  "Occidental Mindoro": ["Mamburao", "Abra de Ilog", "Calintaan", "Looc", "Lubang", "Magsaysay", "Paluan", "Rizal", "Sablayan", "San Jose", "Santa Cruz"],
  "Oriental Mindoro": ["Calapan City", "Baco", "Bansud", "Bongabong", "Bulalacao", "Gloria", "Mansalay", "Naujan", "Pinamalayan", "Pola", "Puerto Galera", "Roxas", "San Teodoro", "Socorro", "Victoria"],
  "Palawan": ["Puerto Princesa City", "Aborlan", "Agutaya", "Araceli", "Balabac", "Bataraza", "Brooke's Point", "Busuanga", "Cagayancillo", "Coron", "Culion", "Cuyo", "Dumaran", "El Nido", "Linapacan", "Magsaysay", "Narra", "Quezon", "Rizal", "Roxas", "San Vicente", "Sofronio Española", "Taytay"],
  "Romblon": ["Romblon", "Alcantara", "Banton", "Cajidiocan", "Calatrava", "Concepcion", "Corcuera", "Ferrol", "Looc", "Magdiwang", "Odiongan", "San Agustin", "San Andres", "San Fernando", "San Jose", "Santa Fe", "Santa Maria"],
  "Albay": ["Legazpi City", "Ligao City", "Tabaco City", "Bacacay", "Camalig", "Daraga", "Guinobatan", "Jovellar", "Libon", "Malilipot", "Malinao", "Manito", "Oas", "Pio Duran", "Polangui", "Rapu-Rapu", "Santo Domingo", "Tiwi"],
  "Camarines Norte": ["Daet", "Basud", "Capalonga", "Jose Panganiban", "Labo", "Mercedes", "Paracale", "San Lorenzo Ruiz", "San Vicente", "Santa Elena", "Talisay", "Vinzons"],
  "Camarines Sur": ["Naga City", "Iriga City", "Baao", "Balatan", "Bato", "Bombon", "Buhi", "Bula", "Cabusao", "Calabanga", "Camaligan", "Canaman", "Caramoan", "Del Gallego", "Gainza", "Garchitorena", "Goa", "Lagonoy", "Libmanan", "Lupi", "Magarao", "Milaor", "Minalabac", "Nabua", "Ocampo", "Pamplona", "Pasacao", "Pili", "Presentacion", "Ragay", "Sagñay", "San Fernando", "San Jose", "Sipocot", "Siruma", "Tigaon", "Tinambac"],
  "Catanduanes": ["Virac", "Bagamanoc", "Baras", "Bato", "Caramoran", "Gigmoto", "Pandan", "Panganiban", "San Andres", "San Miguel", "Viga"],
  "Masbate": ["Masbate City", "Aroroy", "Baleno", "Balud", "Batuan", "Cataingan", "Cawayan", "Claveria", "Dimasalang", "Esperanza", "Mandaon", "Milagros", "Mobo", "Monreal", "Palanas", "Pio V. Corpuz", "Placer", "San Fernando", "San Jacinto", "San Pascual", "Uson"],
  "Sorsogon": ["Sorsogon City", "Barcelona", "Bulan", "Bulusan", "Casiguran", "Castilla", "Donsol", "Gubat", "Irosin", "Juban", "Magallanes", "Matnog", "Pilar", "Prieto Diaz", "Santa Magdalena"],
  "Aklan": ["Kalibo", "Altavas", "Balete", "Banga", "Batan", "Buruanga", "Ibajay", "Lezo", "Libacao", "Madalag", "Makato", "Malay", "Malinao", "Nabas", "New Washington", "Numancia", "Tangalan"],
  "Antique": ["San Jose", "Anini-y", "Barbaza", "Belison", "Bugasong", "Caluya", "Culasi", "Hamtic", "Laua-an", "Libertad", "Pandan", "Patnongon", "San Remigio", "Sebaste", "Sibalom", "Tibiao", "Tobias Fornier", "Valderrama"],
  "Capiz": ["Roxas City", "Cuartero", "Dao", "Dumalag", "Dumarao", "Ivisan", "Jamindan", "Maayon", "Mambusao", "Panay", "Panitan", "Pilar", "Pontevedra", "President Roxas", "Sapi-an", "Sigma", "Tapaz"],
  "Guimaras": ["Jordan", "Buenavista", "Nueva Valencia", "San Lorenzo", "Sibunag"],
  "Iloilo": ["Iloilo City", "Passi City", "Ajuy", "Alimodian", "Anilao", "Badiangan", "Balasan", "Banate", "Barotac Nuevo", "Barotac Viejo", "Batad", "Bingawan", "Cabatuan", "Calinog", "Carles", "Concepcion", "Dingle", "Dueñas", "Dumangas", "Estancia", "Guimbal", "Igbaras", "Janiuay", "Lambunao", "Leganes", "Lemery", "Leon", "Maasin", "Miagao", "Mina", "New Lucena", "Oton", "Pavia", "Pototan", "San Dionisio", "San Enrique", "San Joaquin", "San Miguel", "San Rafael", "Santa Barbara", "Sara", "Tigbauan", "Tubungan", "Zarraga"],
  "Negros Occidental": ["Bacolod City", "Bago City", "Cadiz City", "Escalante City", "Himamaylan City", "Kabankalan City", "La Carlota City", "Sagay City", "San Carlos City", "Silay City", "Sipalay City", "Talisay City", "Victorias City", "Binalbagan", "Calatrava", "Candoni", "Cauayan", "Enrique B. Magalona", "Hinigaran", "Hinoba-an", "Ilog", "Isabela", "La Castellana", "Manapla", "Moises Padilla", "Murcia", "Pontevedra", "Pulupandan", "Salvador Benedicto", "San Enrique", "Toboso", "Valladolid"],
  "Bohol": ["Tagbilaran City", "Alburquerque", "Alicia", "Anda", "Antequera", "Baclayon", "Balilihan", "Batuan", "Bien Unido", "Bilar", "Buenavista", "Calape", "Candijay", "Carmen", "Catigbian", "Clarin", "Corella", "Cortes", "Dagohoy", "Danao", "Dauis", "Dimiao", "Duero", "Garcia Hernandez", "Guindulman", "Inabanga", "Jagna", "Jetafe", "Lila", "Loay", "Loboc", "Loon", "Mabini", "Maribojoc", "Panglao", "Pilar", "President Carlos P. Garcia", "Sagbayan", "San Isidro", "San Miguel", "Sevilla", "Sierra Bullones", "Sikatuna", "Talibon", "Trinidad", "Tubigon", "Ubay", "Valencia"],
  "Cebu": ["Cebu City", "Danao City", "Lapu-Lapu City", "Mandaue City", "Talisay City", "Toledo City", "Naga City", "Carcar City", "Bogo City", "Alcantara", "Alcoy", "Alegria", "Aloguinsan", "Argao", "Asturias", "Badian", "Balamban", "Bantayan", "Barili", "Boljoon", "Borbon", "Carmen", "Catmon", "Compostela", "Consolacion", "Cordova", "Daanbantayan", "Dalaguete", "Dumanjug", "Ginatilan", "Liloan", "Madridejos", "Malabuyoc", "Medellin", "Minglanilla", "Moalboal", "Oslob", "Pilar", "Pinamungajan", "Poro", "Ronda", "Samboan", "San Fernando", "San Francisco", "San Remigio", "Santa Fe", "Santander", "Sibonga", "Sogod", "Tabogon", "Tabuelan", "Tuburan", "Tudela"],
  "Negros Oriental": ["Dumaguete City", "Bais City", "Bayawan City", "Canlaon City", "Guihulngan City", "Tanjay City", "Amlan", "Ayungon", "Bacong", "Basay", "Bindoy", "Dauin", "Jimalalud", "La Libertad", "Mabinay", "Manjuyod", "Pamplona", "San Jose", "Santa Catalina", "Siaton", "Sibulan", "Tayasan", "Valencia", "Vallehermoso", "Zamboanguita"],
  "Siquijor": ["Siquijor", "Enrique Villanueva", "Larena", "Lazi", "Maria", "San Juan"],
  "Biliran": ["Naval", "Almeria", "Biliran", "Cabucgayan", "Caibiran", "Culaba", "Kawayan", "Maripipi"],
  "Eastern Samar": ["Borongan City", "Arteche", "Balangiga", "Balangkayan", "Can-avid", "Dolores", "General MacArthur", "Giporlos", "Guiuan", "Hernani", "Jipapad", "Lawaan", "Llorente", "Maslog", "Maydolong", "Mercedes", "Oras", "Quinapondan", "Salcedo", "San Julian", "San Policarpo", "Sulat", "Taft"],
  "Leyte": ["Tacloban City", "Ormoc City", "Baybay City", "Abuyog", "Alangalang", "Albuera", "Babatngon", "Barugo", "Bato", "Burauen", "Calubian", "Capoocan", "Carigara", "Dagami", "Dulag", "Hilongos", "Hindang", "Inopacan", "Isabel", "Jaro", "Javier", "Julita", "Kananga", "La Paz", "Leyte", "MacArthur", "Mahaplag", "Matag-ob", "Matalom", "Mayorga", "Merida", "Palo", "Palompon", "Pastrana", "San Isidro", "San Miguel", "Santa Fe", "Tabango", "Tabontabon", "Tanauan", "Tolosa", "Tunga", "Villaba"],
  "Northern Samar": ["Catarman", "Allen", "Biri", "Bobon", "Capul", "Catubig", "Gamay", "Laoang", "Lapinig", "Las Navas", "Lavezares", "Lope de Vega", "Mapanas", "Mondragon", "Palapag", "Pambujan", "Rosario", "San Antonio", "San Isidro", "San Jose", "San Roque", "San Vicente", "Silvino Lobos", "Victoria"],
  "Samar": ["Calbayog City", "Catbalogan City", "Almagro", "Basey", "Calbiga", "Daram", "Gandara", "Hinabangan", "Jiabong", "Marabut", "Matuguinao", "Motiong", "Pagsanghan", "Paranas", "Pinabacdao", "San Jorge", "San Jose de Buan", "San Sebastian", "Santa Margarita", "Santa Rita", "Santo Niño", "Tagapul-an", "Talalora", "Tarangnan", "Villareal", "Zumarraga"],
  "Southern Leyte": ["Maasin City", "Anahawan", "Bontoc", "Hinunangan", "Hinundayan", "Libagon", "Liloan", "Limasawa", "Macrohon", "Malitbog", "Padre Burgos", "Pintuyan", "Saint Bernard", "San Francisco", "San Juan", "San Ricardo", "Silago", "Sogod", "Tomas Oppus"],
  "Zamboanga del Norte": ["Dapitan City", "Dipolog City", "Baliguian", "Godod", "Gutalac", "Jose Dalman", "Kalawit", "Katipunan", "La Libertad", "Labason", "Liloy", "Manukan", "Mutia", "Piñan", "Polanco", "Rizal", "Roxas", "Salug", "Sergio Osmeña Sr.", "Siayan", "Sibuco", "Sibutad", "Sindangan", "Siocon", "Sirawai", "Tampilisan"],
  "Zamboanga del Sur": ["Pagadian City", "Zamboanga City", "Aurora", "Bayog", "Dimataling", "Dinas", "Dumalinao", "Dumingag", "Guipos", "Josefina", "Kumalarang", "Labangan", "Lakewood", "Lapuyan", "Mahayag", "Margosatubig", "Midsalip", "Molave", "Pitogo", "Ramon Magsaysay", "San Miguel", "San Pablo", "Sominot", "Tabina", "Tambulig", "Tigbao", "Tukuran", "Vincenzo A. Sagun"],
  "Zamboanga Sibugay": ["Ipil", "Alicia", "Buug", "Diplahan", "Imelda", "Kabasalan", "Mabuhay", "Malangas", "Naga", "Olutanga", "Payao", "Roseller Lim", "Siay", "Talusan", "Titay", "Tungawan"],
  "Bukidnon": ["Malaybalay City", "Valencia City", "Baungon", "Cabanglasan", "Damulog", "Dangcagan", "Don Carlos", "Impasugong", "Kadingilan", "Kalilangan", "Kibawe", "Kitaotao", "Lantapan", "Libona", "Malitbog", "Manolo Fortich", "Maramag", "Pangantucan", "Quezon", "San Fernando", "Sumilao", "Talakag"],
  "Camiguin": ["Mambajao", "Catarman", "Guinsiliban", "Mahinog", "Sagay"],
  "Lanao del Norte": ["Iligan City", "Bacolod", "Baloi", "Baroy", "Kapatagan", "Kauswagan", "Kolambugan", "Lala", "Linamon", "Magsaysay", "Maigo", "Matungao", "Munai", "Nunungan", "Pantao Ragat", "Pantar", "Poona Piagapo", "Salvador", "Sapad", "Sultan Naga Dimaporo", "Tagoloan", "Tangcal", "Tubod"],
  "Misamis Occidental": ["Oroquieta City", "Ozamiz City", "Tangub City", "Aloran", "Baliangao", "Bonifacio", "Calamba", "Clarin", "Concepcion", "Don Victoriano Chiongbian", "Jimenez", "Lopez Jaena", "Panaon", "Plaridel", "Sapang Dalaga", "Sinacaban", "Tudela"],
  "Misamis Oriental": ["Cagayan de Oro City", "Gingoog City", "El Salvador City", "Alubijid", "Balingasag", "Balingoan", "Binuangan", "Claveria", "Gitagum", "Initao", "Jasaan", "Kinoguitan", "Lagonglong", "Laguindingan", "Libertad", "Lugait", "Magsaysay", "Manticao", "Medina", "Naawan", "Opol", "Salay", "Sugbongcogon", "Tagoloan", "Talisayan", "Villanueva"],
  "Davao de Oro": ["Nabunturan", "Compostela", "Laak", "Mabini", "Maco", "Maragusan", "Mawab", "Monkayo", "Montevista", "New Bataan", "Pantukan"],
  "Davao del Norte": ["Tagum City", "Panabo City", "Samal City", "Asuncion", "Braulio E. Dujali", "Carmen", "Kapalong", "New Corella", "San Isidro", "Santo Tomas", "Talaingod"],
  "Davao del Sur": ["Davao City", "Digos City", "Bansalan", "Hagonoy", "Kiblawan", "Magsaysay", "Malalag", "Matanao", "Padada", "Santa Cruz", "Sulop"],
  "Davao Occidental": ["Malita", "Don Marcelino", "Jose Abad Santos", "Santa Maria", "Sarangani"],
  "Davao Oriental": ["Mati City", "Baganga", "Banaybanay", "Boston", "Caraga", "Cateel", "Governor Generoso", "Lupon", "Manay", "San Isidro", "Tarragona"],
  "Cotabato": ["Kidapawan City", "Alamada", "Aleosan", "Antipas", "Arakan", "Banisilan", "Carmen", "Kabacan", "Libungan", "M'lang", "Magpet", "Makilala", "Matalam", "Midsayap", "Pigcawayan", "Pikit", "President Roxas", "Tulunan"],
  "Sarangani": ["Alabel", "Glan", "Kiamba", "Maasim", "Maitum", "Malapatan", "Malungon"],
  "South Cotabato": ["General Santos City", "Koronadal City", "Banga", "Lake Sebu", "Norala", "Polomolok", "Santo Niño", "Surallah", "T'Boli", "Tampakan", "Tantangan", "Tupi"],
  "Sultan Kudarat": ["Tacurong City", "Isulan", "Bagumbayan", "Columbio", "Esperanza", "Kalamansig", "Lambayong", "Lebak", "Lutayan", "Palimbang", "President Quirino", "Senator Ninoy Aquino"],
  "Agusan del Norte": ["Butuan City", "Cabadbaran City", "Buenavista", "Carmen", "Jabonga", "Kitcharao", "Las Nieves", "Magallanes", "Nasipit", "Remedios T. Romualdez", "Santiago", "Tubay"],
  "Agusan del Sur": ["Bayugan City", "Bunawan", "Esperanza", "La Paz", "Loreto", "Prosperidad", "Rosario", "San Francisco", "San Luis", "Santa Josefa", "Sibagat", "Talacogon", "Trento", "Veruela"],
  "Dinagat Islands": ["Basilisa", "Cagdianao", "Dinagat", "Libjo", "Loreto", "San Jose", "Tubajon"],
  "Surigao del Norte": ["Surigao City", "Alegria", "Bacuag", "Burgos", "Claver", "Dapa", "Del Carmen", "General Luna", "Gigaquit", "Mainit", "Malimono", "Pilar", "Placer", "San Benito", "San Francisco", "San Isidro", "Santa Monica", "Sison", "Socorro", "Tagana-an", "Tubod"],
  "Surigao del Sur": ["Bislig City", "Tandag City", "Barobo", "Bayabas", "Cagwait", "Cantilan", "Carmen", "Carrascal", "Cortes", "Hinatuan", "Lanuza", "Lianga", "Lingig", "Madrid", "Marihatag", "San Agustin", "San Miguel", "Tagbina", "Tago"],
  "Basilan": ["Isabela City", "Lamitan City", "Akbar", "Al-Barka", "Hadji Mohammad Ajul", "Hadji Muhtamad", "Lantawan", "Maluso", "Sumisip", "Tabuan-Lasa", "Tipo-Tipo", "Tuburan", "Ungkaya Pukan"],
  "Lanao del Sur": ["Marawi City", "Bacolod-Kalawi", "Balabagan", "Balindong", "Bayang", "Binidayan", "Buadiposo-Buntong", "Bubong", "Butig", "Calanogas", "Kapai", "Kapatagan", "Lumba-Bayabao", "Lumbaca-Unayan", "Lumbatan", "Lumbayanague", "Madalum", "Madamba", "Maguing", "Malabang", "Marantao", "Marogong", "Masiu", "Mulondo", "Pagayawan", "Piagapo", "Picong", "Poona Bayabao", "Pualas", "Saguiaran", "Sultan Dumalondong", "Tagoloan II", "Tamparan", "Taraka", "Tubaran", "Tugaya", "Wao"],
  "Maguindanao": ["Cotabato City", "Shariff Aguak", "Ampatuan", "Barira", "Buldon", "Buluan", "Datu Abdullah Sangki", "Datu Blah T. Sinsuat", "Datu Odin Sinsuat", "Datu Paglas", "Datu Piang", "Datu Saudi-Ampatuan", "Datu Unsay", "Gen. S. K. Pendatun", "Guindulungan", "Kabuntalan", "Mamasapano", "Mangudadatu", "Matanog", "Northern Kabuntalan", "Pagalungan", "Paglat", "Pandag", "Parang", "Rajah Buayan", "Shariff Saydona Mustapha", "South Upi", "Sultan Kudarat", "Sultan Mastura", "Sultan sa Barongis", "Sultan Sumagka", "Talayan", "Talitay", "Upi"],
  "Sulu": ["Jolo", "Banguingui", "Hadji Panglima Tahil", "Indanan", "Kalingalan Caluang", "Lugus", "Luuk", "Maimbung", "Old Panamao", "Omar", "Pandami", "Panglima Estino", "Pangutaran", "Parang", "Pata", "Patikul", "Siasi", "Talipao", "Tapul"],
  "Tawi-Tawi": ["Bongao", "Languyan", "Mapun", "Panglima Sugala", "Sapa-Sapa", "Sibutu", "Simunul", "Sitangkai", "South Ubian", "Tandubas", "Turtle Islands"]
};

// Barangay data organized by city/municipality (representative sample for major cities)
const barangaysByCity: Record<string, string[]> = {
  "Manila": ["Barangay 1", "Barangay 2", "Binondo", "Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo"],
  "Quezon City": ["Alicia", "Amihan", "Aurora", "Bagbag", "Bahay Toro", "Balingasa", "Batasan Hills", "Blue Ridge A", "Blue Ridge B", "Commonwealth", "Culiat", "Fairview", "Holy Spirit", "Kamuning", "Katipunan", "Kristong Hari", "Libis", "Loyola Heights", "Matandang Balara", "New Era", "Novaliches Proper", "Payatas", "Project 4", "Project 6", "Project 8", "Quirino District", "Sauyo", "Talipapa", "Teachers Village", "UP Campus", "White Plains"],
  "Makati": ["Bangkal", "Bel-Air", "Carmona", "Cembo", "Comembo", "Dasmariñas", "East Rembo", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olimpia", "Palanan", "Pembo", "Pinagkaisahan", "Pio del Pilar", "Pitogo", "Poblacion", "Rizal", "San Antonio", "San Isidro", "San Lorenzo", "Santa Cruz", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela", "West Rembo"],
  "Pasig": ["Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kalawaan", "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Palatiw", "Pinagbuhatan", "Pineda", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Jose", "San Miguel", "San Nicolas", "Santa Cruz", "Santa Lucia", "Santa Rosa", "Santo Tomas", "Santolan", "Sumilang", "Ugong"],
  "Taguig": ["Bagumbayan", "Bambang", "Calzada", "Central Bicutan", "Central Signal Village", "Fort Bonifacio", "Hagonoy", "Ibayo-Tipas", "Katuparan", "Ligid-Tipas", "Lower Bicutan", "Maharlika Village", "Napindan", "New Lower Bicutan", "North Signal Village", "Palingon", "Pinagsama", "San Miguel", "Santa Ana", "South Signal Village", "Tanyag", "Tuktukan", "Upper Bicutan", "Ususan", "Wawa", "Western Bicutan"],
  "Caloocan": ["Barangay 1", "Barangay 2", "Bagumbong", "Bagong Silang", "Camarin", "Deparo", "Kaybiga", "Llano", "Longos", "Maypajo", "Marulas", "Sangandaan", "Tala", "Talipapa"],
  "Muntinlupa": ["Alabang", "Bayanan", "Buli", "Cupang", "Poblacion", "Putatan", "Sucat", "Tunasan"],
  "Parañaque": ["Baclaran", "BF Homes", "Don Bosco", "Don Galo", "La Huerta", "Marcelo Green", "Merville", "Moonwalk", "San Antonio", "San Dionisio", "San Isidro", "San Martin de Porres", "Santo Niño", "Sun Valley", "Tambo", "Vitalez"],
  "Pasay": ["Barangay 1", "Barangay 2", "Baclaran", "Malibay", "Maricaban", "San Rafael", "San Roque", "Santo Niño", "Tramo", "Villamor"],
  "Baguio City": ["A. Bonifacio-Caguioa-Rimando", "Abbott Road", "Alfonso Tabora", "Asin Road", "Aurora Hill Proper", "Bakakeng Central", "Bakakeng North", "Balsigan", "Bayan Park East", "Bayan Park West", "Camp 7", "Camp 8", "Camp Allen", "Campo Filipino", "City Camp Central", "Gibraltar", "Greenwater Village", "Guisad Central", "Happy Homes", "Hillside", "Honeymoon", "Irisan", "Kabayanihan", "Kagitingan", "Legarda", "Loakan Proper", "Lourdes Subdivision", "Lucnab", "Malcolm Square", "Manuel A. Roxas", "Military Cut-off", "Mines View Park", "Modern Site East", "New Lucban", "Outlook Drive", "Pacdal", "Padre Burgos", "Phil-Am", "Pinget", "Pinsao Proper", "Poliwes", "Pucsusan", "Quezon Hill", "Quirino Hill", "Rizal Monument Area", "Rock Quarry", "Saint Joseph Village", "Salud Mitra", "San Antonio Village", "San Luis Village", "San Roque Village", "Sanitary Camp", "Santo Rosario", "Santo Tomas Proper", "Scout Barrio", "Session Road Area", "South Drive", "Teodora Alonzo", "Trancoville"],
  "Cebu City": ["Adlaon", "Apas", "Bacayan", "Banilad", "Basak Pardo", "Basak San Nicolas", "Binaliw", "Bonbon", "Budla-an", "Buhisan", "Bulacao", "Busay", "Calamba", "Capitol Site", "Carreta", "Cogon Pardo", "Day-as", "Duljo", "Ermita", "Guadalupe", "Guba", "Hipodromo", "Inayawan", "Kalubihan", "Kalunasan", "Kamagayan", "Kamputhaw", "Kasambagan", "Kinasang-an", "Lahug", "Lorega", "Luz", "Mabini", "Mabolo", "Malubog", "Mambaling", "Pahina Central", "Pardo", "Pari-an", "Pasil", "Pit-os", "Poblacion", "Punta Princesa", "Quiot", "Sambag I", "Sambag II", "San Antonio", "San Jose", "San Nicolas", "San Roque", "Santa Cruz", "Sapangdaku", "Sawang Calero", "Sinsin", "Sirao", "Suba", "Sudlon I", "Sudlon II", "T. Padilla", "Tabunan", "Tagbao", "Taptap", "Tejero", "Tinago", "Tisa", "Toong", "Zapatera"],
  "Davao City": ["Acacia", "Agdao", "Bago Aplaya", "Baguio District", "Balengaeng", "Baliok", "Bangkas Heights", "Bato", "Bayabas", "Binugao", "Bucana", "Buda", "Buhangin Proper", "Bunawan Proper", "Cadalian", "Calinan Proper", "Callawa", "Catalunan Grande", "Catalunan Pequeño", "Cawayan", "Centro", "Communal", "Crossing Bayabas", "Dacudao", "Dumoy", "Eden", "Fatima", "Gov. Vicente Duterte", "Gumalang", "Ilang", "Indangan", "Inayangan", "Kilate", "Lacson", "Lamanan", "Langub", "Lapu-Lapu", "Leon Garcia", "Ma-a", "Mabuhay", "Magtuod", "Mahayag", "Malabog", "Malagos", "Mandug", "Mapula", "Matina Aplaya", "Matina Crossing", "Matina Pangi", "Mintal", "Mulig", "New Carmen", "Panacan", "Paquibato Proper", "Riverside", "Salapawan", "San Antonio", "San Isidro", "Santo Niño", "Sasa", "Sirawan", "Talomo Proper", "Talomo River", "Tamayong", "Tamugan", "Tibungco", "Tigatto", "Toril Proper", "Tugbok Proper", "Ula", "Waan"],
  "Iloilo City": ["Aguinaldo", "Airport", "Balabago", "Balantang", "Bantud", "Benedicto", "Bonifacio", "Buntatala", "Caingin", "Calumpang", "Compania", "Cubay", "Danao", "Dungon A", "Dungon B", "Edganzon", "Fajardo", "Flores", "General Hughes", "Gloria", "Hipodromo", "Inday", "Ingore", "Jalandoni", "Jereos", "La Paz", "Lanit", "Lapuz Norte", "Lapuz Sur", "Liberation", "Lopez Jaena", "Macarthur", "Magsaysay", "Mandurriao", "Maria Cristina", "Molo", "Mohon", "Nabitasan", "Ortiz", "Poblacion", "Quezon", "Rizal", "San Antonio", "San Felix", "San Isidro", "San Jose", "San Juan", "San Pedro", "San Rafael", "San Vicente", "Santa Cruz", "Santa Rosa", "Santo Niño", "Tabuc Suba", "Taft North", "Taft South", "Tagbac", "Tanza", "Timawa", "Ungka"],
  "Cagayan de Oro City": ["Agusan", "Baikingon", "Balulang", "Barangay 1", "Barangay 10", "Barangay 17", "Barangay 25", "Barangay 40", "Bayabas", "Besigan", "Bonbon", "Bugo", "Bulua", "Camaman-an", "Canito-an", "Carmen", "Cugman", "Dansolihon", "F.S. Catanico", "Gusa", "Indahag", "Iponan", "Kauswagan", "Lapasan", "Lumbia", "Macabalan", "Macasandig", "Mambuaya", "Nazareth", "Patag", "Puerto", "Puntod", "San Simon", "Tablon", "Taglimao", "Tignapoloan", "Tuburan", "Tumpagon"],
  "Angeles City": ["Agapito del Rosario", "Amsic", "Anunas", "Balibago", "Capaya", "Claro M. Recto", "Cuayan", "Cutcut", "Cutud", "Lourdes Northwest", "Lourdes Sur", "Margot", "Pampang", "Pulung Maragul", "Salapungan", "San Jose", "San Nicolas", "Santa Teresita", "Santo Cristo", "Santo Domingo", "Santo Rosario", "Sapalibutad", "Sapangbato", "Tabun"],
  "Antipolo City": ["Bagong Nayon", "Beverly Hills", "Calawis", "Cupang", "Dalig", "Dela Paz", "Inarawan", "Mambugan", "Mayamot", "San Isidro", "San Jose", "San Luis", "San Roque", "Santa Cruz", "Santo Niño", "Tak-Tak"],
  "Calamba City": ["Bagong Kalsada", "Banadero", "Banlic", "Barandal", "Batino", "Bucal", "Bunggo", "Burol", "Canlubang", "Halang", "Hornos", "Kay-Anlog", "La Mesa", "Laguerta", "Lawa", "Lecheria", "Lingga", "Looc", "Mabato", "Majada Labas", "Makiling", "Mapagong", "Masili", "Maunong", "Mayapa", "Milagrosa", "Paciano Rizal", "Palingon", "Palo-Alto", "Pansol", "Parian", "Poblacion", "Punta", "Puting Lupa", "Real", "Saimsim", "Sampiruhan", "San Cristobal", "San Jose", "San Juan", "Sirang Lupa", "Sucol", "Turbina", "Ulango", "Uwisan"],
  "General Santos City": ["Apopong", "Baluan", "Batomelong", "Buayan", "Bula", "Calumpang", "City Heights", "Conel", "Dadiangas East", "Dadiangas North", "Dadiangas South", "Dadiangas West", "Fatima", "Katangawan", "Labangal", "Lagao", "Ligaya", "Mabuhay", "Olympog", "San Isidro", "San Jose", "Siguel", "Sinawal", "Tambler", "Tinagacan"],
  "Zamboanga City": ["Arena Blanco", "Ayala", "Baliwasan", "Boalan", "Bunguiao", "Busay", "Cacao", "Canelar", "Campo Islam", "Culianan", "Curuan", "Guiwan", "La Paz", "Labuan", "Landang Gua", "Landang Laum", "Lanzones", "Latuan", "Lunzuran", "Maasin", "Mampang", "Manicahan", "Mercedes", "Pasonanca", "Putik", "Recodo", "Rio Hondo", "San Jose", "San Roque", "Santa Barbara", "Santa Catalina", "Santa Maria", "Santo Niño", "Sinunoc", "Talon-Talon", "Tetuan", "Tumaga", "Victoria", "Zambowood"],
  "Bacolod City": ["Alangilan", "Alijis", "Banago", "Barangay 1", "Barangay 12", "Barangay 25", "Barangay 40", "Bata", "Cabug", "Estefania", "Felisa", "Fortune Towne", "Handumanan", "Mandalagan", "Mansilingan", "Montevista", "Pahanocoy", "Punta Taytay", "Singcang-Airport", "Sum-ag", "Tangub", "Taculing", "Villamonte", "Vista Alegre"],
  "Tagum City": ["Apokon", "Bincungan", "Busaon", "Canocotan", "Cuambogan", "La Filipina", "Liboganon", "Madaum", "Magdum", "Magugpo East", "Magugpo North", "Magugpo Poblacion", "Magugpo South", "Magugpo West", "Mankilam", "New Balamban", "Nueva Fuerza", "Pagsabangan", "Pandapan", "San Agustin", "San Isidro", "Visayan Village"],
  "Lapu-Lapu City": ["Agus", "Babag", "Bankal", "Basak", "Buaya", "Canjulao", "Calawisan", "Caubian", "Cawhagan", "Gun-ob", "Ibo", "Looc", "Mactan", "Maribago", "Marigondon", "Pajac", "Pajo", "Poblacion", "Punta Engaño", "Pusok", "Sabang", "Santa Rosa", "Subabasbas", "Talima", "Tingo", "Tungasan"],
  "Mandaue City": ["Alang-Alang", "Bakilid", "Banilad", "Basak", "Cabancalan", "Cambaro", "Canduman", "Casili", "Casuntingan", "Centro", "Cubacub", "Guizo", "Ibabao-Estancia", "Jagobiao", "Labogon", "Looc", "Maguikay", "Mantuyong", "Opao", "Pagsabungan", "Pakna-an", "Subangdaku", "Tabok", "Tawason", "Tingub", "Tipolo", "Umapad"],
  "Butuan City": ["Agao Poblacion", "Agusan Pequeño", "Ambago", "Amparo", "Ampayon", "Anticala", "Antongalon", "Bancasi", "Bading", "Basag", "Bayanihan", "Bilay", "Bit-os", "Bitan-agan", "Bobon", "Bonbon", "Bugabus", "Buhangin", "Cabcabon", "Dagohoy", "De Oro", "Diego Silang", "Don Francisco", "Doongan", "Dulag", "Florida", "Golden Ribbon", "Holy Redeemer", "Humabon", "Imadejas", "Jose Rizal", "Kinamlutan", "Lapu-Lapu", "Lemon", "Leon Kilat", "Libertad", "Limaha", "Los Angeles", "Lumbocan", "Maguinda", "Mahay", "Mahogany", "Maibu", "Mandamo", "Manila de Bugabus", "Maon", "Masao", "Maug", "Nongnong", "Obrero", "Pagatpatan", "Pianing", "Pigdaulan", "Pinamanculan", "Port Poyohon", "Rajah Soliman", "Salvacion", "San Ignacio", "San Mateo", "San Vicente", "Sikatuna", "Silongan", "Sumile", "Taguibo", "Taligaman", "Tandang Sora", "Tiniwisan", "Tungao", "Urduja", "Villa Kananga"]
};

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p10c17500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6654 8H3.33203" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px] whitespace-nowrap">Back</p>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[134.012px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[67.5px] not-italic text-[#101828] text-[14px] text-center top-[-1.2px] whitespace-nowrap">Juan Reyes Dela Cruz</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[15.988px] relative shrink-0 w-[36.063px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] text-center whitespace-nowrap">Admin</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[35.987px] relative shrink-0 w-[134.012px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2026e800} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p32ab0300} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px]" data-name="Button">
      <Container1 />
    </div>
  );
}

function Container({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-between min-h-px min-w-px relative" data-name="Container">
      <Link onClick={onBackClick} />
      <Button />
    </div>
  );
}

function FeedbackForm1({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
    </div>
  );
}

function ButtonText({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 z-[1]" data-name="Button + Text">
      <div
        className="content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0 cursor-pointer"
        data-name="Button"
        onClick={onUploadClick}
      >
        <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[5px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon > File">
          <div className="absolute inset-[45.83%_29.17%_29.17%_29.17%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 5">
              <path clipRule="evenodd" d={svgPaths.p138c1080} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[45.83%_45.83%_8.33%_45.83%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66667 9.16667">
              <path clipRule="evenodd" d={svgPaths.p2537700} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[8.34%_0.01%_19.21%_-0.02%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0017 14.4898">
              <path clipRule="evenodd" d={svgPaths.p2e28680} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[45.83%_29.17%_29.17%_29.17%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 5">
              <path clipRule="evenodd" d={svgPaths.p138c1080} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
        <p className="font-['Montserrat:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#149d20] text-[18px] whitespace-nowrap">Upload new photo</p>
      </div>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#6c757d] text-[16px] tracking-[-0.32px] whitespace-nowrap">(.jpeg and .png supported - Max size: 10 mb)</p>
    </div>
  );
}

function PhotoButtonText({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[40px] isolate items-center overflow-clip relative rounded-[10px] shrink-0 w-[1203px]" data-name="Photo + Button + Text">
      <div className="flex items-center justify-center relative shrink-0 size-[166.351px] z-[2]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.56deg]">
          <div className="bg-[#d9d9d9] rounded-[100px] size-[164.755px]" data-name="unsplash:DItYlc26zVI" />
        </div>
      </div>
      <ButtonText onUploadClick={onUploadClick} />
    </div>
  );
}

function FeedbackForm2({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">EDIT USER</p>
        <PhotoButtonText onUploadClick={onUploadClick} />
      </div>
    </div>
  );
}

function Card({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 onUploadClick={onUploadClick} />
      </div>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`First Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container5({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input value={value} onChange={onChange} placeholder="Enter first name" />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Middle Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input1({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 value={value} onChange={onChange} placeholder="Enter middle name" />
    </div>
  );
}

function Container4({ firstName, middleName, onFirstNameChange, onMiddleNameChange }: { firstName?: string; middleName?: string; onFirstNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onMiddleNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container5 value={firstName} onChange={onFirstNameChange} />
      <Container6 value={middleName} onChange={onMiddleNameChange} />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Last Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input2({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container8({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 value={value} onChange={onChange} placeholder="Enter last name" />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Suffix `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input3({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none"
        >
          <option value="" disabled>Select suffix</option>
          <option value="Jr.">Jr.</option>
          <option value="Sr.">Sr.</option>
          <option value="II">II</option>
          <option value="III">III</option>
          <option value="IV">IV</option>
          <option value="V">V</option>
          <option value="VI">VI</option>
          <option value="VII">VII</option>
          <option value="VIII">VIII</option>
          <option value="IX">IX</option>
          <option value="X">X</option>
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 value={value} onChange={onChange} placeholder="Select suffix" />
    </div>
  );
}

function Container7({ lastName, suffix, onLastNameChange, onSuffixChange }: { lastName?: string; suffix?: string; onLastNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onSuffixChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container8 value={lastName} onChange={onLastNameChange} />
      <Container9 value={suffix} onChange={onSuffixChange} />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Sex `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input4({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none"
        >
          <option value="" disabled>Select sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container11({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 value={value} onChange={onChange} placeholder="Enter sex (Male/Female)" />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Birthdate `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input5({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="date"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 value={value} onChange={onChange} placeholder="MM/DD/YYYY" />
    </div>
  );
}

function Container10({ sex, birthdate, onSexChange, onBirthdateChange }: { sex?: string; birthdate?: string; onSexChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onBirthdateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container11 value={sex} onChange={onSexChange} />
      <Container12 value={birthdate} onChange={onBirthdateChange} />
    </div>
  );
}

function PersonalInformation() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [sex, setSex] = useState("");
  const [birthdate, setBirthdate] = useState("");

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px] whitespace-nowrap">PERSONAL INFORMATION</p>
      <Container4 
        firstName={firstName}
        middleName={middleName}
        onFirstNameChange={(e) => setFirstName(e.target.value)}
        onMiddleNameChange={(e) => setMiddleName(e.target.value)}
      />
      <Container7 
        lastName={lastName}
        suffix={suffix}
        onLastNameChange={(e) => setLastName(e.target.value)}
        onSuffixChange={(e) => setSuffix(e.target.value)}
      />
      <Container10 
        sex={sex}
        birthdate={birthdate}
        onSexChange={(e) => setSex(e.target.value)}
        onBirthdateChange={(e) => setBirthdate(e.target.value)}
      />
    </div>
  );
}

function FeedbackForm3() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm3 />
      </div>
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Region `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input6({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none w-full"
        >
          <option value="" disabled>Select region</option>
          <option value="NCR">National Capital Region (NCR)</option>
          <option value="CAR">Cordillera Administrative Region (CAR)</option>
          <option value="Region I">Region I - Ilocos Region</option>
          <option value="Region II">Region II - Cagayan Valley</option>
          <option value="Region III">Region III - Central Luzon</option>
          <option value="Region IV-A">Region IV-A - CALABARZON</option>
          <option value="Region IV-B">Region IV-B - MIMAROPA</option>
          <option value="Region V">Region V - Bicol Region</option>
          <option value="Region VI">Region VI - Western Visayas</option>
          <option value="Region VII">Region VII - Central Visayas</option>
          <option value="Region VIII">Region VIII - Eastern Visayas</option>
          <option value="Region IX">Region IX - Zamboanga Peninsula</option>
          <option value="Region X">Region X - Northern Mindanao</option>
          <option value="Region XI">Region XI - Davao Region</option>
          <option value="Region XII">Region XII - SOCCSKSARGEN</option>
          <option value="Region XIII">Region XIII - Caraga</option>
          <option value="BARMM">Bangsamoro Autonomous Region in Muslim Mindanao (BARMM)</option>
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container14({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input6 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Province `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input7({ value, onChange, region }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; region?: string }) {
  const provinces = region ? (provincesByRegion[region] || []) : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          disabled={!region}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="" disabled>{region ? "Select province" : "Select region first"}</option>
          {provinces.map((province) => (
            <option key={province} value={province}>{province}</option>
          ))}
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container15({ value, onChange, region }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; region?: string }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input7 value={value} onChange={onChange} region={region} />
    </div>
  );
}

function Container13({ region, province, onRegionChange, onProvinceChange }: { region?: string; province?: string; onRegionChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onProvinceChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container14 value={region} onChange={onRegionChange} />
      <Container15 value={province} onChange={onProvinceChange} region={region} />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`City/Municipality `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input8({ value, onChange, province }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; province?: string }) {
  const cities = province ? (citiesByProvince[province] || []) : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          disabled={!province}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="" disabled>{province ? "Select city/municipality" : "Select province first"}</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container17({ value, onChange, province }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; province?: string }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input8 value={value} onChange={onChange} province={province} />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Barangay `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input9({ value, onChange, city }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; city?: string }) {
  const barangays = city ? (barangaysByCity[city] || []) : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select
          value={value}
          onChange={onChange}
          disabled={!city}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="" disabled>{city ? "Select barangay" : "Select city first"}</option>
          {barangays.map((barangay) => (
            <option key={barangay} value={barangay}>{barangay}</option>
          ))}
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container18({ value, onChange, city }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; city?: string }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input9 value={value} onChange={onChange} city={city} />
    </div>
  );
}

function Container16({ city, barangay, onCityChange, onBarangayChange, province }: { city?: string; barangay?: string; onCityChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onBarangayChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; province?: string }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container17 value={city} onChange={onCityChange} province={province} />
      <Container18 value={barangay} onChange={onBarangayChange} city={city} />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Email Address</p>
    </div>
  );
}

function Input10({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="email"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder="Enter email address"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container20({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input10 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel11() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Telephone/Cellphone Number</p>
    </div>
  );
}

function Input11({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="tel"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder="Enter telephone or cellphone number"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container21({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel11 />
      <Input11 value={value} onChange={onChange} />
    </div>
  );
}

function Container19({ email, telephone, onEmailChange, onTelephoneChange }: { email?: string; telephone?: string; onEmailChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onTelephoneChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container20 value={email} onChange={onEmailChange} />
      <Container21 value={telephone} onChange={onTelephoneChange} />
    </div>
  );
}

function PrimitiveLabel12() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Specific Address `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input12({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder="Enter street, building number, landmarks, etc."
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel12 />
      <Input12 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel13() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Office/Division</p>
    </div>
  );
}

function Input13() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder=""
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container24() {
  return (
    null
  );
}

function PrimitiveLabel14() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Role</p>
    </div>
  );
}

function Input14() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder=""
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container25() {
  return (
    null
  );
}

function Container23() {
  return (
    null
  );
}

function ContactDetails() {
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [barangay, setBarangay] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [specificAddress, setSpecificAddress] = useState("");

  // Clear province when region changes
  useEffect(() => {
    setProvince("");
  }, [region]);

  // Clear city when province changes
  useEffect(() => {
    setCity("");
  }, [province]);

  // Clear barangay when city changes
  useEffect(() => {
    setBarangay("");
  }, [city]);

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px] whitespace-nowrap">CONTACT DETAILS</p>
      <Container13 
        region={region} 
        province={province}
        onRegionChange={(e) => setRegion(e.target.value)} 
        onProvinceChange={(e) => setProvince(e.target.value)}
      />
      <Container16 
        city={city}
        barangay={barangay}
        onCityChange={(e) => setCity(e.target.value)}
        onBarangayChange={(e) => setBarangay(e.target.value)}
        province={province}
      />
      <Container19 
        email={email}
        telephone={telephone}
        onEmailChange={(e) => setEmail(e.target.value)}
        onTelephoneChange={(e) => setTelephone(e.target.value)}
      />
      <Container22 
        value={specificAddress}
        onChange={(e) => setSpecificAddress(e.target.value)}
      />
      <Container23 />
    </div>
  );
}

function FeedbackForm4() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <ContactDetails />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <FeedbackForm4 />
    </div>
  );
}

function PrimitiveLabel15() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Office/Division</p>
    </div>
  );
}

function Input15({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container27({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel15 />
      <Input15 value={value} onChange={onChange} placeholder="Enter assigned office/division" />
    </div>
  );
}

function PrimitiveLabel16() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Role</p>
    </div>
  );
}

function Input16({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container28({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel16 />
      <Input16 value={value} onChange={onChange} placeholder="Enter assigned role" />
    </div>
  );
}

function Container26({ assignedOffice, assignedRole, onAssignedOfficeChange, onAssignedRoleChange }: { assignedOffice?: string; assignedRole?: string; onAssignedOfficeChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onAssignedRoleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container27 value={assignedOffice} onChange={onAssignedOfficeChange} />
      <Container28 value={assignedRole} onChange={onAssignedRoleChange} />
    </div>
  );
}

function PrimitiveLabel17() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Username</p>
    </div>
  );
}

function Input17({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container30({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative" data-name="Container">
      <PrimitiveLabel17 />
      <Input17 value={value} onChange={onChange} placeholder="Enter username" />
    </div>
  );
}

function PrimitiveLabel18() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Password</p>
    </div>
  );
}

function Input18({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="password"
          value={value}
          onChange={onChange}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          placeholder={placeholder}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container31({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative" data-name="Container">
      <PrimitiveLabel18 />
      <Input18 value={value} onChange={onChange} placeholder="Enter password" />
    </div>
  );
}

function Container29({ username, password, onUsernameChange, onPasswordChange }: { username?: string; password?: string; onUsernameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onPasswordChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex gap-[24px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <Container30 value={username} onChange={onUsernameChange} />
      <Container31 value={password} onChange={onPasswordChange} />
    </div>
  );
}

function ContactDetails1() {
  const [assignedOffice, setAssignedOffice] = useState("");
  const [assignedRole, setAssignedRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <Container26 
        assignedOffice={assignedOffice}
        assignedRole={assignedRole}
        onAssignedOfficeChange={(e) => setAssignedOffice(e.target.value)}
        onAssignedRoleChange={(e) => setAssignedRole(e.target.value)}
      />
      <Container29 
        username={username}
        password={password}
        onUsernameChange={(e) => setUsername(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
      />
    </div>
  );
}

function FeedbackForm5() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <ContactDetails1 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <FeedbackForm5 />
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px] whitespace-nowrap">Back</p>
    </div>
  );
}

function Button2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px] whitespace-nowrap">Save changes</p>
    </div>
  );
}

function Frame({ onBackClick, onSubmitClick }: { onBackClick?: () => void; onSubmitClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button1 onClick={onBackClick} />
      <Button2 onClick={onSubmitClick} />
    </div>
  );
}

export default function FeedbackForm({ onBackClick }: { onBackClick?: () => void }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleUploadClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSuccessModalOpen = () => {
    setIsSuccessModalOpen(true);
  };

  const handleCloseSuccessModal = () => {
    setIsSuccessModalOpen(false);
  };

  const handleOkClick = () => {
    setIsSuccessModalOpen(false);
    // Navigate to User Management User Accounts Page
    if (onBackClick) {
      onBackClick();
    }
  };

  return (
    <>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="FeedbackForm">
        <FeedbackForm1 onBackClick={onBackClick} />
        <Card onUploadClick={handleUploadClick} />
        <Card1 />
        <Card2 />
        <Card3 />
        <Frame onBackClick={onBackClick} onSubmitClick={handleSuccessModalOpen} />
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={handleCloseModal}>
          <div className="w-[600px]" onClick={(e) => e.stopPropagation()}>
            <ModalComponent onClose={handleCloseModal} />
          </div>
        </div>
      )}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={handleCloseSuccessModal}>
          <div className="w-[600px]" onClick={(e) => e.stopPropagation()}>
            <SuccessModal onOkClick={handleOkClick} />
          </div>
        </div>
      )}
    </>
  );
}