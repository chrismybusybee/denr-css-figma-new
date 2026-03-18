import svgPaths from "./svg-4zdex19xe4";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { useState } from "react";
import UploadPhotoModal from "./Modal-142-75";

// Province data organized by region
const provincesByRegion: { [key: string]: string[] } = {
  ncr: ["Metro Manila"],
  car: ["Abra", "Apayao", "Benguet", "Ifugao", "Kalinga", "Mountain Province"],
  region1: ["Ilocos Norte", "Ilocos Sur", "La Union", "Pangasinan"],
  region2: ["Batanes", "Cagayan", "Isabela", "Nueva Vizcaya", "Quirino"],
  region3: ["Aurora", "Bataan", "Bulacan", "Nueva Ecija", "Pampanga", "Tarlac", "Zambales"],
  region4a: ["Batangas", "Cavite", "Laguna", "Quezon", "Rizal"],
  region4b: ["Marinduque", "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Romblon"],
  region5: ["Albay", "Camarines Norte", "Camarines Sur", "Catanduanes", "Masbate", "Sorsogon"],
  region6: ["Aklan", "Antique", "Capiz", "Guimaras", "Iloilo", "Negros Occidental"],
  region7: ["Bohol", "Cebu", "Negros Oriental", "Siquijor"],
  region8: ["Biliran", "Eastern Samar", "Leyte", "Northern Samar", "Samar", "Southern Leyte"],
  region9: ["Zamboanga del Norte", "Zamboanga del Sur", "Zamboanga Sibugay"],
  region10: ["Bukidnon", "Camiguin", "Lanao del Norte", "Misamis Occidental", "Misamis Oriental"],
  region11: ["Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental", "Davao Oriental"],
  region12: ["Cotabato", "Sarangani", "South Cotabato", "Sultan Kudarat"],
  region13: ["Agusan del Norte", "Agusan del Sur", "Dinagat Islands", "Surigao del Norte", "Surigao del Sur"],
  barmm: ["Basilan", "Lanao del Sur", "Maguindanao", "Sulu", "Tawi-Tawi"]
};

// Cities/Municipalities organized by province (sample data - can be extended)
const citiesByProvince: { [key: string]: string[] } = {
  "Metro Manila": ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Quezon City", "San Juan", "Taguig", "Valenzuela", "Pateros"],
  "Abra": ["Bangued", "Boliney", "Bucay", "Bucloc", "Daguioman", "Danglas", "Dolores", "La Paz", "Lacub", "Lagangilang"],
  "Apayao": ["Calanasan", "Conner", "Flora", "Kabugao", "Luna", "Pudtol", "Santa Marcela"],
  "Benguet": ["Baguio City", "Atok", "Bakun", "Bokod", "Buguias", "Itogon", "Kabayan", "Kapangan", "Kibungan", "La Trinidad", "Mankayan", "Sablan", "Tuba", "Tublay"],
  "Ifugao": ["Aguinaldo", "Alfonso Lista", "Asipulo", "Banaue", "Hingyon", "Hungduan", "Kiangan", "Lagawe", "Lamut", "Mayoyao", "Tinoc"],
  "Kalinga": ["Balbalan", "Lubuagan", "Pasil", "Pinukpuk", "Rizal", "Tabuk City", "Tanudan", "Tinglayan"],
  "Mountain Province": ["Barlig", "Bauko", "Besao", "Bontoc", "Natonin", "Paracelis", "Sabangan", "Sadanga", "Sagada", "Tadian"],
  "Ilocos Norte": ["Laoag City", "Batac City", "Adams", "Bacarra", "Badoc", "Bangui", "Banna", "Burgos", "Carasi", "Currimao", "Dingras"],
  "Ilocos Sur": ["Vigan City", "Candon City", "Alilem", "Banayoyo", "Bantay", "Burgos", "Cabugao", "Caoayan", "Cervantes"],
  "La Union": ["San Fernando City", "Agoo", "Aringay", "Bacnotan", "Bagulin", "Balaoan", "Bangar", "Bauang", "Burgos", "Caba", "Luna", "Naguilian"],
  "Pangasinan": ["Alaminos City", "Dagupan City", "San Carlos City", "Urdaneta City", "Agno", "Aguilar", "Alcala", "Anda", "Asingan", "Balungao", "Bani", "Basista"],
  "Batanes": ["Basco", "Itbayat", "Ivana", "Mahatao", "Sabtang", "Uyugan"],
  "Cagayan": ["Tuguegarao City", "Abulug", "Alcala", "Allacapan", "Amulung", "Aparri", "Baggao", "Ballesteros", "Buguey", "Calayan"],
  "Isabela": ["Cauayan City", "Ilagan City", "Santiago City", "Alicia", "Angadanan", "Aurora", "Benito Soliven", "Burgos", "Cabagan"],
  "Nueva Vizcaya": ["Alfonso Castaneda", "Ambaguio", "Aritao", "Bagabag", "Bambang", "Bayombong", "Diadi", "Dupax del Norte", "Dupax del Sur"],
  "Quirino": ["Aglipay", "Cabarroguis", "Diffun", "Maddela", "Nagtipunan", "Saguday"],
  "Aurora": ["Baler", "Casiguran", "Dilasag", "Dinalungan", "Dingalan", "Dipaculao", "Maria Aurora", "San Luis"],
  "Bataan": ["Balanga City", "Abucay", "Bagac", "Dinalupihan", "Hermosa", "Limay", "Mariveles", "Morong", "Orani", "Orion", "Pilar", "Samal"],
  "Bulacan": ["Malolos City", "Meycauayan City", "San Jose del Monte City", "Angat", "Balagtas", "Baliuag", "Bocaue", "Bulakan", "Bustos", "Calumpit"],
  "Nueva Ecija": ["Cabanatuan City", "Gapan City", "Palayan City", "San Jose City", "Science City of Muñoz", "Aliaga", "Bongabon", "Cabiao"],
  "Pampanga": ["Angeles City", "San Fernando City", "Apalit", "Arayat", "Bacolor", "Candaba", "Floridablanca", "Guagua", "Lubao", "Mabalacat"],
  "Tarlac": ["Tarlac City", "Anao", "Bamban", "Camiling", "Capas", "Concepcion", "Gerona", "La Paz", "Mayantoc", "Moncada", "Paniqui"],
  "Zambales": ["Olongapo City", "Botolan", "Cabangan", "Candelaria", "Castillejos", "Iba", "Masinloc", "Palauig", "San Antonio", "San Felipe"],
  "Batangas": ["Batangas City", "Lipa City", "Tanauan City", "Agoncillo", "Alitagtag", "Balayan", "Balete", "Bauan", "Calaca", "Calatagan"],
  "Cavite": ["Cavite City", "Tagaytay City", "Trece Martires City", "Alfonso", "Amadeo", "Bacoor", "Carmona", "Dasmariñas", "General Emilio Aguinaldo"],
  "Laguna": ["Calamba City", "San Pablo City", "Santa Rosa City", "Alaminos", "Bay", "Biñan", "Cabuyao", "Calauan", "Cavinti", "Famy"],
  "Quezon": ["Lucena City", "Tayabas City", "Agdangan", "Alabat", "Atimonan", "Buenavista", "Burdeos", "Calauag", "Candelaria", "Catanauan"],
  "Rizal": ["Antipolo City", "Angono", "Baras", "Binangonan", "Cainta", "Cardona", "Jalajala", "Morong", "Pililla", "Rodriguez", "San Mateo", "Tanay", "Taytay", "Teresa"],
  "Marinduque": ["Boac", "Buenavista", "Gasan", "Mogpog", "Santa Cruz", "Torrijos"],
  "Occidental Mindoro": ["Abra de Ilog", "Calintaan", "Looc", "Lubang", "Magsaysay", "Mamburao", "Paluan", "Rizal", "Sablayan", "San Jose", "Santa Cruz"],
  "Oriental Mindoro": ["Calapan City", "Baco", "Bansud", "Bongabong", "Bulalacao", "Gloria", "Mansalay", "Naujan", "Pinamalayan", "Pola"],
  "Palawan": ["Puerto Princesa City", "Aborlan", "Agutaya", "Araceli", "Balabac", "Bataraza", "Brooke's Point", "Busuanga", "Cagayancillo", "Coron"],
  "Romblon": ["Alcantara", "Banton", "Cajidiocan", "Calatrava", "Concepcion", "Corcuera", "Ferrol", "Looc", "Magdiwang", "Odiongan", "Romblon"],
  "Albay": ["Legazpi City", "Ligao City", "Tabaco City", "Bacacay", "Camalig", "Daraga", "Guinobatan", "Jovellar", "Libon", "Malilipot"],
  "Camarines Norte": ["Basud", "Capalonga", "Daet", "Jose Panganiban", "Labo", "Mercedes", "Paracale", "San Lorenzo Ruiz", "San Vicente", "Santa Elena"],
  "Camarines Sur": ["Iriga City", "Naga City", "Baao", "Balatan", "Bato", "Bombon", "Buhi", "Bula", "Cabusao", "Calabanga"],
  "Catanduanes": ["Bagamanoc", "Baras", "Bato", "Caramoran", "Gigmoto", "Pandan", "Panganiban", "San Andres", "San Miguel", "Viga", "Virac"],
  "Masbate": ["Masbate City", "Aroroy", "Baleno", "Balud", "Batuan", "Cataingan", "Cawayan", "Claveria", "Dimasalang", "Esperanza"],
  "Sorsogon": ["Sorsogon City", "Barcelona", "Bulan", "Bulusan", "Casiguran", "Castilla", "Donsol", "Gubat", "Irosin", "Juban"],
  "Aklan": ["Altavas", "Balete", "Banga", "Batan", "Buruanga", "Ibajay", "Kalibo", "Lezo", "Libacao", "Madalag", "Makato", "Malay"],
  "Antique": ["Anini-y", "Barbaza", "Belison", "Bugasong", "Caluya", "Culasi", "Hamtic", "Lauaan", "Libertad", "Pandan"],
  "Capiz": ["Roxas City", "Cuartero", "Dao", "Dumalag", "Dumarao", "Ivisan", "Jamindan", "Maayon", "Mambusao", "Panay"],
  "Guimaras": ["Buenavista", "Jordan", "Nueva Valencia", "San Lorenzo", "Sibunag"],
  "Iloilo": ["Iloilo City", "Passi City", "Ajuy", "Alimodian", "Anilao", "Badiangan", "Balasan", "Banate", "Barotac Nuevo", "Barotac Viejo"],
  "Negros Occidental": ["Bacolod City", "Bago City", "Cadiz City", "Escalante City", "Himamaylan City", "Kabankalan City", "La Carlota City", "Sagay City"],
  "Bohol": ["Tagbilaran City", "Alburquerque", "Alicia", "Anda", "Antequera", "Baclayon", "Balilihan", "Batuan", "Bien Unido", "Bilar"],
  "Cebu": ["Cebu City", "Lapu-Lapu City", "Mandaue City", "Alcantara", "Alcoy", "Alegria", "Aloguinsan", "Argao", "Asturias", "Badian"],
  "Negros Oriental": ["Bais City", "Bayawan City", "Canlaon City", "Dumaguete City", "Guihulngan City", "Tanjay City", "Amlan", "Ayungon", "Bacong", "Basay"],
  "Siquijor": ["Enrique Villanueva", "Larena", "Lazi", "Maria", "San Juan", "Siquijor"],
  "Biliran": ["Almeria", "Biliran", "Cabucgayan", "Caibiran", "Culaba", "Kawayan", "Maripipi", "Naval"],
  "Eastern Samar": ["Borongan City", "Arteche", "Balangiga", "Balangkayan", "Can-avid", "Dolores", "General MacArthur", "Giporlos", "Guiuan", "Hernani"],
  "Leyte": ["Tacloban City", "Abuyog", "Alangalang", "Albuera", "Babatngon", "Barugo", "Bato", "Baybay", "Burauen", "Calubian"],
  "Northern Samar": ["Allen", "Biri", "Bobon", "Capul", "Catarman", "Catubig", "Gamay", "Laoang", "Lapinig", "Las Navas"],
  "Samar": ["Calbayog City", "Catbalogan City", "Almagro", "Basey", "Calbiga", "Daram", "Gandara", "Hinabangan", "Jiabong", "Marabut"],
  "Southern Leyte": ["Maasin City", "Anahawan", "Bontoc", "Hinunangan", "Hinundayan", "Libagon", "Liloan", "Limasawa", "Macrohon", "Malitbog"],
  "Zamboanga del Norte": ["Dapitan City", "Dipolog City", "Baliguian", "Godod", "Gutalac", "Kalawit", "Katipunan", "La Libertad", "Labason", "Liloy"],
  "Zamboanga del Sur": ["Pagadian City", "Zamboanga City", "Aurora", "Bayog", "Dimataling", "Dinas", "Dumalinao", "Dumingag", "Guipos", "Josefina"],
  "Zamboanga Sibugay": ["Alicia", "Buug", "Diplahan", "Imelda", "Ipil", "Kabasalan", "Mabuhay", "Malangas", "Naga", "Olutanga"],
  "Bukidnon": ["Malaybalay City", "Valencia City", "Baungon", "Cabanglasan", "Damulog", "Dangcagan", "Don Carlos", "Impasugong", "Kadingilan", "Kalilangan"],
  "Camiguin": ["Catarman", "Guinsiliban", "Mahinog", "Mambajao", "Sagay"],
  "Lanao del Norte": ["Iligan City", "Bacolod", "Baloi", "Baroy", "Kapatagan", "Kauswagan", "Kolambugan", "Lala", "Linamon", "Magsaysay"],
  "Misamis Occidental": ["Oroquieta City", "Ozamiz City", "Tangub City", "Aloran", "Baliangao", "Bonifacio", "Calamba", "Clarin", "Concepcion", "Don Victoriano Chiongbian"],
  "Misamis Oriental": ["Cagayan de Oro City", "Gingoog City", "Alubijid", "Balingasag", "Balingoan", "Binuangan", "Claveria", "El Salvador", "Gitagum", "Initao"],
  "Davao de Oro": ["Compostela", "Laak", "Mabini", "Maco", "Maragusan", "Mawab", "Monkayo", "Montevista", "Nabunturan", "New Bataan", "Pantukan"],
  "Davao del Norte": ["Tagum City", "Asuncion", "Braulio E. Dujali", "Carmen", "Kapalong", "New Corella", "Panabo", "Samal", "San Isidro", "Santo Tomas"],
  "Davao del Sur": ["Digos City", "Bansalan", "Davao City", "Hagonoy", "Kiblawan", "Magsaysay", "Malalag", "Matanao", "Padada", "Santa Cruz", "Sulop"],
  "Davao Occidental": ["Don Marcelino", "Jose Abad Santos", "Malita", "Santa Maria", "Sarangani"],
  "Davao Oriental": ["Mati City", "Baganga", "Banaybanay", "Boston", "Caraga", "Cateel", "Governor Generoso", "Lupon", "Manay", "San Isidro", "Tarragona"],
  "Cotabato": ["Kidapawan City", "Alamada", "Aleosan", "Antipas", "Arakan", "Banisilan", "Carmen", "Kabacan", "Libungan", "M'lang"],
  "Sarangani": ["Alabel", "Glan", "Kiamba", "Maasim", "Maitum", "Malapatan", "Malungon"],
  "South Cotabato": ["General Santos City", "Koronadal City", "Banga", "Lake Sebu", "Norala", "Polomolok", "Santo Niño", "Surallah", "T'Boli", "Tampakan"],
  "Sultan Kudarat": ["Tacurong City", "Bagumbayan", "Columbio", "Esperanza", "Isulan", "Kalamansig", "Lambayong", "Lebak", "Lutayan", "Palimbang"],
  "Agusan del Norte": ["Butuan City", "Cabadbaran City", "Buenavista", "Carmen", "Jabonga", "Kitcharao", "Las Nieves", "Magallanes", "Nasipit", "Remedios T. Romualdez"],
  "Agusan del Sur": ["Bayugan City", "Bunawan", "Esperanza", "La Paz", "Loreto", "Prosperidad", "Rosario", "San Francisco", "San Luis", "Santa Josefa"],
  "Dinagat Islands": ["Basilisa", "Cagdianao", "Dinagat", "Libjo", "Loreto", "San Jose", "Tubajon"],
  "Surigao del Norte": ["Surigao City", "Alegria", "Bacuag", "Burgos", "Claver", "Dapa", "Del Carmen", "General Luna", "Gigaquit", "Mainit"],
  "Surigao del Sur": ["Bislig City", "Tandag City", "Barobo", "Bayabas", "Cagwait", "Cantilan", "Carmen", "Carrascal", "Cortes", "Hinatuan"],
  "Basilan": ["Isabela City", "Akbar", "Al-Barka", "Hadji Mohammad Ajul", "Hadji Muhtamad", "Lamitan", "Lantawan", "Maluso", "Sumisip", "Tabuan-Lasa"],
  "Lanao del Sur": ["Marawi City", "Bacolod-Kalawi", "Balabagan", "Balindong", "Bayang", "Binidayan", "Buadiposo-Buntong", "Bubong", "Bumbaran", "Butig"],
  "Maguindanao": ["Cotabato City", "Ampatuan", "Barira", "Buldon", "Buluan", "Datu Abdullah Sangki", "Datu Anggal Midtimbang", "Datu Blah T. Sinsuat", "Datu Hoffer Ampatuan", "Datu Montawal"],
  "Sulu": ["Banguingui", "Hadji Panglima Tahil", "Indanan", "Jolo", "Kalingalan Caluang", "Lugus", "Luuk", "Maimbung", "Old Panamao", "Omar"],
  "Tawi-Tawi": ["Bongao", "Languyan", "Mapun", "Panglima Sugala", "Sapa-Sapa", "Sibutu", "Simunul", "Sitangkai", "South Ubian", "Tandubas"]
};

// Barangays organized by city/municipality (sample data for major cities - can be extended)
const barangaysByCity: { [key: string]: string[] } = {
  "Makati": ["Bangkal", "Bel-Air", "Carmona", "Cembo", "Comembo", "Dasmarinas", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olympia", "Palanan", "Pembo", "Pio del Pilar", "Poblacion", "Rizal", "San Antonio", "San Isidro", "San Lorenzo", "Santa Cruz", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela"],
  "Manila": ["Binondo", "Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Andres", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo"],
  "Quezon City": ["Alicia", "Bagong Pag-asa", "Bagong Silangan", "Batasan Hills", "Commonwealth", "Culiat", "Fairview", "Greater Lagro", "Holy Spirit", "Kamuning", "Katipunan", "Libis", "Loyola Heights", "Matandang Balara", "Novaliches Proper", "Payatas", "Project 6", "Project 7", "Project 8", "Roxas", "Tandang Sora", "Teachers Village", "Tatalon", "UP Campus", "Veterans Village", "White Plains"],
  "Pasig": ["Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kalawaan", "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Pinagbuhatan", "Rosario", "San Antonio", "San Joaquin", "San Jose", "San Miguel", "Santa Cruz", "Santa Lucia", "Santolan", "Ugong"],
  "Taguig": ["Bagumbayan", "Bambang", "Central Bicutan", "Fort Bonifacio", "Hagonoy", "Maharlika Village", "Napindan", "Palingon", "Pinagsama", "San Miguel", "Santa Ana", "Tanyag", "Tuktukan", "Upper Bicutan", "Ususan", "Wawa", "Western Bicutan"],
  "Muntinlupa": ["Alabang", "Bayanan", "Buli", "Cupang", "Poblacion", "Putatan", "Sucat", "Tunasan", "Ayala Alabang"],
  "Parañaque": ["Baclaran", "BF Homes", "Don Bosco", "La Huerta", "Merville", "Moonwalk", "San Antonio", "San Dionisio", "Santo Niño", "Sun Valley", "Tambo", "Vitalez"],
  "Caloocan": ["Bagong Barrio", "Bagong Silang", "Bagumbong", "Camarin", "Dagat-Dagatan", "Grace Park", "Kaybiga", "Maypajo", "Tala", "Tonsuya"],
  "Marikina": ["Barangka", "Concepcion", "Fortune", "Jesus de la Peña", "Kalumpang", "Malanday", "Marikina Heights", "Nangka", "Parang", "San Roque", "Santa Elena", "Santo Niño", "Tumana"],
  "Valenzuela": ["Bagbaguin", "Balangkas", "Bignay", "Bisig", "Canumay", "Dalandanan", "Karuhatan", "Lawang Bato", "Mabolo", "Malanday", "Malinta", "Marulas", "Maysan", "Palasan", "Poblacion", "Punturin", "Ugong"],
  "Las Piñas": ["Almanza", "BF International", "Daniel Fajardo", "Elias Aldana", "Manuyo", "Pamplona", "Pilar", "Pulang Lupa", "Talon", "Zapote"],
  "Malabon": ["Acacia", "Baritan", "Bayan-Bayanan", "Catmon", "Concepcion", "Dampalit", "Flores", "Longos", "Muzon", "Niugan", "Panghulo", "Potrero", "San Agustin", "Santolan", "Tanong", "Tinajeros", "Tonsuya", "Tugatog"],
  "Mandaluyong": ["Addition Hills", "Bagong Silang", "Barangka", "Buayang Bato", "Burgos", "Highway Hills", "Hulo", "Mabini-J. Rizal", "Malamig", "Mauway", "New Zaniga", "Pag-asa", "Plainview", "Pleasant Hills", "Poblacion", "San Jose", "Vergara", "Wack-Wack Greenhills"],
  "Navotas": ["Bagumbayan North", "Bagumbayan South", "Bangculasi", "Daanghari", "Navotas East", "San Jose", "San Roque", "Tangos", "Tanza"],
  "San Juan": ["Addition Hills", "Balong-Bato", "Batis", "Greenhills", "Kabayanan", "Little Baguio", "Maytunas", "Pedro Cruz", "Progreso", "Salapan", "San Perfecto", "Santa Lucia", "Tibagan"],
  "Pasay": ["Barangay 1", "Barangay 76", "Malibay", "San Isidro", "San Rafael", "San Roque", "Tramo", "Villamor"],
  "Cebu City": ["Apas", "Banilad", "Basak Pardo", "Busay", "Capitol Site", "Guadalupe", "Kasambagan", "Labangon", "Lahug", "Mabolo", "Mambaling", "Pardo", "Talamban", "Zapatera"],
  "Davao City": ["Agdao", "Bago Gallera", "Buhangin", "Cabantian", "Calinan", "Catalunan Grande", "Ma-a", "Matina Aplaya", "Matina Crossing", "Panacan", "Poblacion", "Sasa", "Talomo", "Toril"],
  "Baguio City": ["Aurora Hill", "Bayan Park", "Cabinet Hill", "City Camp", "Harrison Road", "Loakan", "Session Road"],
  "Antipolo City": ["Bagong Nayon", "Beverly Hills", "Calawis", "Cupang", "Dela Paz", "Mambugan", "Mayamot", "San Isidro", "San Jose", "San Roque", "Santa Cruz"],
  "Iloilo City": ["Arevalo", "City Proper", "Jaro", "La Paz", "Lapuz", "Mandurriao", "Molo"],
  "Cagayan de Oro City": ["Agusan", "Balulang", "Bonbon", "Bulua", "Carmen", "Gusa", "Kauswagan", "Lapasan", "Macasandig", "Patag", "Puerto"],
  "General Santos City": ["Apopong", "Baluan", "Buayan", "Calumpang", "Dadiangas East", "Dadiangas North", "Dadiangas South", "Fatima", "Lagao", "San Isidro", "Siguel", "Tambler"],
  "Bacolod City": ["Alijis", "Bata", "Banago", "Estefania", "Granada", "Handumanan", "Mandalagan", "Mansilingan", "Montevista", "Singcang", "Sum-ag", "Taculing", "Tangub", "Villamonte"],
  "Zamboanga City": ["Arena Blanco", "Ayala", "Baliwasan", "Bunguiao", "Canelar", "Divisoria", "Guiwan", "La Paz", "Pasonanca", "Poblacion", "San Jose", "San Roque", "Santa Catalina", "Santa Maria", "Tetuan"],
  "Default": ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Poblacion", "San Antonio", "San Jose", "San Miguel", "Santa Cruz"]
};

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2b580770} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6673 8H3.33398" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px]" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]">Back to Home</p>
    </div>
  );
}

function Container({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackToHome} />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Client Information</p>
      </div>
    </div>
  );
}

function Frame4({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer hover:bg-[#f0f0f0] transition-colors"
      onClick={onClick}
    >
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">Generate client ID</p>
      </div>
    </div>
  );
}

function Frame5({ onGenerateClientIdClick }: { onGenerateClientIdClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame3 />
      <Frame4 onClick={onGenerateClientIdClick} />
    </div>
  );
}

function X311DslrCamera() {
  return (
    <div className="absolute inset-[11.13%_0]" data-name="_x31_1-DSLR_Camera">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.9999 31.0967">
        <g id="_x31_1-DSLR_Camera">
          <path d={svgPaths.p167ab40} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p30f13200} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function DslrCamera() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[40px] top-1/2" data-name="dslr-camera 1">
      <X311DslrCamera />
    </div>
  );
}

function Upload({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[#d9d9d9] overflow-clip relative rounded-[100px] shrink-0 size-[120px] cursor-pointer hover:bg-[#cccccc] transition-colors" 
      data-name="upload 1"
      onClick={onClick}
    >
      <DslrCamera />
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function ClientReferenceNumberInput() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Client Reference Number Input">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">Client Reference Number</p>
      <Input />
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Are your a DENR employee?</p>
    </div>
  );
}

function Input1() {
  const [selectedValue, setSelectedValue] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select 
        value={selectedValue}
        onChange={(e) => setSelectedValue(e.target.value)}
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
      >
        <option value="">Select...</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
    </div>
  );
}

function ClientReferenceNumber() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Client Reference Number">
      <ClientReferenceNumberInput />
      <Container1 />
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="FeedbackForm">
      <ClientReferenceNumber />
    </div>
  );
}

function ProfilePicture({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Profile Picture">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start relative w-full">
        <Upload onClick={onUploadClick} />
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function Card({ onUploadClick }: { onUploadClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <ProfilePicture onUploadClick={onUploadClick} />
      </div>
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">First Name</p>
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="text" 
        placeholder="Enter first name"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container4() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input2 />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Middle Name</p>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="text" 
        placeholder="Enter middle name"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container5() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input3 />
    </div>
  );
}

function Container3() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Last Name</p>
    </div>
  );
}

function Input4() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="text" 
        placeholder="Enter last name"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container7() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input4 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Suffix</p>
    </div>
  );
}

function Input5() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10">
        <option value="">Select...</option>
        <option value="jr">Jr.</option>
        <option value="sr">Sr.</option>
        <option value="ii">II</option>
        <option value="iii">III</option>
        <option value="iv">IV</option>
        <option value="v">V</option>
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Sex</p>
    </div>
  );
}

function Input6() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10">
        <option value="">Select...</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input6 />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Birthdate</p>
    </div>
  );
}

function Input7() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="date" 
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
      />
    </div>
  );
}

function Container11() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Container11 />
    </div>
  );
}

function PersonalInformation() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">PERSONAL INFORMATION</p>
      <Container3 />
      <Container6 />
      <Container9 />
    </div>
  );
}

function FeedbackForm2() {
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
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Region</p>
    </div>
  );
}

function Input8({ selectedRegion, onRegionChange }: { selectedRegion: string; onRegionChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select 
        value={selectedRegion}
        onChange={(e) => onRegionChange(e.target.value)}
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
      >
        <option value="">Select Region...</option>
        <option value="ncr">NCR - National Capital Region</option>
        <option value="car">CAR - Cordillera Administrative Region</option>
        <option value="region1">Region I - Ilocos Region</option>
        <option value="region2">Region II - Cagayan Valley</option>
        <option value="region3">Region III - Central Luzon</option>
        <option value="region4a">Region IV-A - CALABARZON</option>
        <option value="region4b">Region IV-B - MIMAROPA</option>
        <option value="region5">Region V - Bicol Region</option>
        <option value="region6">Region VI - Western Visayas</option>
        <option value="region7">Region VII - Central Visayas</option>
        <option value="region8">Region VIII - Eastern Visayas</option>
        <option value="region9">Region IX - Zamboanga Peninsula</option>
        <option value="region10">Region X - Northern Mindanao</option>
        <option value="region11">Region XI - Davao Region</option>
        <option value="region12">Region XII - SOCCSKSARGEN</option>
        <option value="region13">Region XIII - Caraga</option>
        <option value="barmm">BARMM - Bangsamoro Autonomous Region in Muslim Mindanao</option>
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container13({ selectedRegion, onRegionChange }: { selectedRegion: string; onRegionChange: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input8 selectedRegion={selectedRegion} onRegionChange={onRegionChange} />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Province</p>
    </div>
  );
}

function Input9({ selectedRegion, selectedProvince, onProvinceChange }: { selectedRegion: string; selectedProvince: string; onProvinceChange: (value: string) => void }) {
  const provinces = selectedRegion ? provincesByRegion[selectedRegion] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select 
        value={selectedProvince}
        onChange={(e) => onProvinceChange(e.target.value)}
        disabled={!selectedRegion}
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <option value="">{selectedRegion ? "Select Province..." : "Select Region first..."}</option>
        {provinces.map((province) => (
          <option key={province} value={province}>{province}</option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container14({ selectedRegion, selectedProvince, onProvinceChange }: { selectedRegion: string; selectedProvince: string; onProvinceChange: (value: string) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input9 selectedRegion={selectedRegion} selectedProvince={selectedProvince} onProvinceChange={onProvinceChange} />
    </div>
  );
}

function Container12({ selectedProvince, onProvinceChange }: { selectedProvince: string; onProvinceChange: (value: string) => void }) {
  const [selectedRegion, setSelectedRegion] = useState("");

  const handleRegionChange = (value: string) => {
    setSelectedRegion(value);
    onProvinceChange(""); // Reset province when region changes
  };

  const handleProvinceChange = (value: string) => {
    onProvinceChange(value);
  };

  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container13 selectedRegion={selectedRegion} onRegionChange={handleRegionChange} />
      <Container14 selectedRegion={selectedRegion} selectedProvince={selectedProvince} onProvinceChange={handleProvinceChange} />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">City/Municipality</p>
    </div>
  );
}

function Input10({ selectedProvince, selectedCity, onCityChange }: { selectedProvince: string; selectedCity: string; onCityChange: (value: string) => void }) {
  const cities = selectedProvince ? citiesByProvince[selectedProvince] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select 
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
        disabled={!selectedProvince}
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <option value="">{selectedProvince ? "Select City/Municipality..." : "Select Province first..."}</option>
        {cities.map((city) => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container16({ selectedProvince, selectedCity, onCityChange }: { selectedProvince: string; selectedCity: string; onCityChange: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input10 selectedProvince={selectedProvince} selectedCity={selectedCity} onCityChange={onCityChange} />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Barangay</p>
    </div>
  );
}

function Input11({ selectedCity, selectedBarangay, onBarangayChange }: { selectedCity: string; selectedBarangay: string; onBarangayChange: (value: string) => void }) {
  const barangays = selectedCity ? (barangaysByCity[selectedCity] || barangaysByCity["Default"]) : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select 
        value={selectedBarangay}
        onChange={(e) => onBarangayChange(e.target.value)}
        disabled={!selectedCity}
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <option value="">{selectedCity ? "Select Barangay..." : "Select City first..."}</option>
        {barangays.map((barangay) => (
          <option key={barangay} value={barangay}>{barangay}</option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container17({ selectedCity, selectedBarangay, onBarangayChange }: { selectedCity: string; selectedBarangay: string; onBarangayChange: (value: string) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input11 selectedCity={selectedCity} selectedBarangay={selectedBarangay} onBarangayChange={onBarangayChange} />
    </div>
  );
}

function Container15({ selectedProvince, selectedCity, onCityChange, selectedBarangay, onBarangayChange }: { selectedProvince: string; selectedCity: string; onCityChange: (value: string) => void; selectedBarangay: string; onBarangayChange: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container16 selectedProvince={selectedProvince} selectedCity={selectedCity} onCityChange={onCityChange} />
      <Container17 selectedCity={selectedCity} selectedBarangay={selectedBarangay} onBarangayChange={onBarangayChange} />
    </div>
  );
}

function PrimitiveLabel11() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Specific Address</p>
    </div>
  );
}

function Input12({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter specific address..."
        className="bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10 placeholder:text-[#9e9e9e]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container19({ specificAddress, onSpecificAddressChange }: { specificAddress: string; onSpecificAddressChange: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel11 />
      <Input12 value={specificAddress} onChange={onSpecificAddressChange} />
    </div>
  );
}

function PrimitiveLabel12() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Email Address</p>
    </div>
  );
}

function Input13({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter email address..."
        className="bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10 placeholder:text-[#9e9e9e]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container20({ email, onEmailChange }: { email: string; onEmailChange: (value: string) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel12 />
      <Input13 value={email} onChange={onEmailChange} />
    </div>
  );
}

function Container18({ specificAddress, onSpecificAddressChange, email, onEmailChange }: { specificAddress: string; onSpecificAddressChange: (value: string) => void; email: string; onEmailChange: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container19 specificAddress={specificAddress} onSpecificAddressChange={onSpecificAddressChange} />
      <Container20 email={email} onEmailChange={onEmailChange} />
    </div>
  );
}

function PrimitiveLabel13() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Telephone/Cellphone Number</p>
    </div>
  );
}

function Input14({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="tel"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter cellphone number..."
        className="bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10 placeholder:text-[#9e9e9e]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22({ cellphone, onCellphoneChange }: { cellphone: string; onCellphoneChange: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel13 />
      <Input14 value={cellphone} onChange={onCellphoneChange} />
    </div>
  );
}

function Container21({ cellphone, onCellphoneChange }: { cellphone: string; onCellphoneChange: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container22 cellphone={cellphone} onCellphoneChange={onCellphoneChange} />
    </div>
  );
}

function ContactDetails() {
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedBarangay, setSelectedBarangay] = useState("");
  const [specificAddress, setSpecificAddress] = useState("");
  const [email, setEmail] = useState("");
  const [cellphone, setCellphone] = useState("");

  const handleProvinceChange = (value: string) => {
    setSelectedProvince(value);
    setSelectedCity(""); // Reset city when province changes
    setSelectedBarangay(""); // Reset barangay when province changes
  };

  const handleCityChange = (value: string) => {
    setSelectedCity(value);
    setSelectedBarangay(""); // Reset barangay when city changes
  };

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">CONTACT DETAILS</p>
      <Container12 selectedProvince={selectedProvince} onProvinceChange={handleProvinceChange} />
      <Container15 selectedProvince={selectedProvince} selectedCity={selectedCity} onCityChange={handleCityChange} selectedBarangay={selectedBarangay} onBarangayChange={setSelectedBarangay} />
      <Container18 specificAddress={specificAddress} onSpecificAddressChange={setSpecificAddress} email={email} onEmailChange={setEmail} />
      <Container21 cellphone={cellphone} onCellphoneChange={setCellphone} />
    </div>
  );
}

function FeedbackForm3() {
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
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm3 />
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px]">Cancel</p>
    </div>
  );
}

function Frame1({ onCancelClick }: { onCancelClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
      <Button onClick={onCancelClick} />
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%+0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Save changes</p>
    </div>
  );
}

function Frame2({ onSaveChangesClick, onCancelClick }: { onSaveChangesClick?: () => void; onCancelClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Frame1 onCancelClick={onCancelClick} />
      <Button1 onClick={onSaveChangesClick} />
    </div>
  );
}

function Frame6({ onSaveChangesClick, onCancelClick, onUploadClick, onGenerateClientIdClick }: { onSaveChangesClick?: () => void; onCancelClick?: () => void; onUploadClick?: () => void; onGenerateClientIdClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Frame5 onGenerateClientIdClick={onGenerateClientIdClick} />
      <Card onUploadClick={onUploadClick} />
      <Card1 />
      <Card2 />
      <Frame2 onSaveChangesClick={onSaveChangesClick} onCancelClick={onCancelClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onSaveChangesClick, onCancelClick, onUploadClick, onGenerateClientIdClick }: { onBackToHome?: () => void; onSaveChangesClick?: () => void; onCancelClick?: () => void; onUploadClick?: () => void; onGenerateClientIdClick?: () => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.75px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">CLIENT PROFILE</p>
      <Frame6 onSaveChangesClick={onSaveChangesClick} onCancelClick={onCancelClick} onUploadClick={onUploadClick} onGenerateClientIdClick={onGenerateClientIdClick} />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-center py-[10px] relative shrink-0 w-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center relative shrink-0" data-name="Logo">
        <div className="h-[48px] relative shrink-0 w-[85.333px]" data-name="DENR CSS LOGO WHITE 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogoWhite1} />
        </div>
        <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[18px] text-center text-white tracking-[0.72px] whitespace-nowrap">
          <p className="mb-0">DENR CLIENT</p>
          <p className="mb-0">SATISFACTION</p>
          <p className="mb-0">{`MEASUREMENT `}</p>
          <p>SURVEY</p>
        </div>
      </div>
    </div>
  );
}

function Update() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="update 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g clipPath="url(#clip0_139_918)" id="update 1">
          <path d={svgPaths.pd528c80} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p37c55300} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p162f9a80} fill="var(--fill-0, #165575)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_139_918">
            <rect fill="white" height="25" width="25" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Update />
        </div>
      </div>
    </div>
  );
}

function SelectBase() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Update Information</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase />
    </div>
  );
}

function NavBase() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 />
      </div>
    </div>
  );
}

function NavPpd() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.56%_7.38%]" data-name="Layer_13">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3093 21.7188">
        <g id="Layer_13">
          <path d={svgPaths.p3603c6f0} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p31a0a9a0} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1ff03980} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p311f9d00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p52dce80} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p343b6700} fill="var(--fill-0, white)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Questionnaire() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="questionnaire 1">
      <Layer />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Questionnaire />
        </div>
      </div>
    </div>
  );
}

function SelectBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Proceed to Survey</p>
          </div>
          <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
            <div className="absolute inset-[-20%_-10%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 onClick={onClick} />
    </div>
  );
}

function NavBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPamd({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase2 onClick={onClick} />
    </div>
  );
}

function Navigation({ onProceedToSurvey }: { onProceedToSurvey?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPamd onClick={onProceedToSurvey} />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="h-[37.609px] relative shrink-0 w-[40px]" data-name="Logo-Bagong-Pilipinas 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoBagongPilipinas1} />
      </div>
      <div className="relative shrink-0 size-[40px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[12px] text-white w-[162.754px] whitespace-pre-wrap">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function NavSide({ onProceedToSurvey }: { onProceedToSurvey?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation onProceedToSurvey={onProceedToSurvey} />
      <Frame />
    </div>
  );
}

export default function ClientProfile({ onBackToHome, onSaveChangesClick, onCancelClick, onProceedToSurvey, onGenerateClientId }: { onBackToHome?: () => void; onSaveChangesClick?: () => void; onCancelClick?: () => void; onProceedToSurvey?: () => void; onGenerateClientId?: () => void }) {
  const [isUploadPhotoModalOpen, setUploadPhotoModalOpen] = useState(false);

  const handleUploadClick = () => {
    setUploadPhotoModalOpen(true);
  };

  const handleModalClose = () => {
    setUploadPhotoModalOpen(false);
  };

  return (
    <div className="bg-white relative size-full" data-name="Client Profile_1">
      <FeedbackForm onBackToHome={onBackToHome} onSaveChangesClick={onSaveChangesClick} onCancelClick={onCancelClick} onUploadClick={handleUploadClick} onGenerateClientIdClick={onGenerateClientId} />
      <div className="absolute bottom-0 h-[1241.5px] left-0 pointer-events-none top-[-0.5px]">
        <NavSide onProceedToSurvey={onProceedToSurvey} />
      </div>
      {isUploadPhotoModalOpen && (
        <>
          {/* Dark overlay background with 40% opacity */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-40 z-50"
            onClick={handleModalClose}
          />
          {/* Modal centered on screen */}
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[350px] pointer-events-auto">
              <UploadPhotoModal onClose={handleModalClose} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}