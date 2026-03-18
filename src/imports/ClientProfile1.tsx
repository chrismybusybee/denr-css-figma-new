import svgPaths from "./svg-5cfga8uja4";
import { useState } from "react";
import Modal from "./Modal";
import RegisterModal from "./Modal-134-187";
import SuccessModal from "./Modal-134-336";

// Province mapping by region
const PROVINCES_BY_REGION: Record<string, string[]> = {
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

// Barangays by city (sample data for major cities)
const BARANGAYS_BY_CITY: Record<string, string[]> = {
  "quezon-city": ["Alicia", "Bagong Lipunan ng Crame", "Bagong Pag-asa", "Bagong Silangan", "Bagumbayan", "Bahay Toro", "Balingasa", "Batasan Hills", "Commonwealth", "Culiat", "Fairview", "Holy Spirit", "Kamuning", "Libis", "Novaliches Proper", "Payatas", "Project 6", "Tandang Sora", "UP Campus", "Bagumbuhay"],
  "manila": ["Binondo", "Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Andres", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo"],
  "makati": ["Bangkal", "Bel-Air", "Carmona", "Cembo", "Comembo", "Dasmariñas", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olympia", "Palanan", "Pembo", "Pio del Pilar", "Poblacion", "Rockwell", "San Antonio", "San Lorenzo", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela"],
  "pasig": ["Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Kalawaan", "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Pinagbuhatan", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Miguel", "Santa Cruz", "Santa Lucia", "Santolan", "Ugong"],
  "caloocan": ["Barangay 1", "Barangay 2", "Barangay 3", "Bagong Silang", "Bagumbong", "Camarin", "Kaybiga", "Maypajo", "Tala"],
  "taguig": ["Bagumbayan", "Bambang", "Calzada", "Central Bicutan", "Fort Bonifacio", "Hagonoy", "Ibayo-Tipas", "Katuparan", "Ligid-Tipas", "Lower Bicutan", "Maharlika Village", "Napindan", "North Signal Village", "Pinagsama", "San Miguel", "Santa Ana", "Signal Village", "Tanyag", "Tuktukan", "Upper Bicutan", "Ususan", "Wawa", "Western Bicutan"],
  "baguio": ["Aurora Hill", "Bakakeng Central", "Balsigan", "Bayan Park", "Camp Allen", "City Camp", "DPS Area", "Engineers Hill", "Gibraltar", "Guisad Central", "Happy Hollow", "Irisan", "Loakan Proper", "Outlook Drive", "Pacdal", "Pinget", "Pinsao Proper", "Quezon Hill", "Saint Joseph Village", "Salud Mitra", "San Vicente", "Scout Barrio", "Session Road Area", "SLU-SVP Housing"],
  "cebu-city": ["Adlaon", "Apas", "Bacayan", "Banilad", "Basak Pardo", "Basak San Nicolas", "Binaliw", "Busay", "Calamba", "Capitol Site", "Carreta", "Cogon Pardo", "Day-as", "Ermita", "Guadalupe", "Inayawan", "Kalunasan", "Kasambagan", "Labangon", "Lahug", "Lorega", "Luz", "Mabolo", "Malubog", "Mambaling", "Pardo", "Parian", "Pit-os", "Poblacion", "Punta Princesa", "Sambag I", "Sambag II", "Santa Cruz", "Sapangdaku", "Talamban", "Tisa", "Zapatera"],
  "davao-city": ["Acacia", "Agdao", "Bago Gallera", "Baguio", "Bangkas Heights", "Buhangin", "Bunawan", "Calinan", "Catalunan Grande", "Catalunan Pequeño", "Daliao", "Dumoy", "Eden", "Indangan", "Lanang", "Leon Garcia", "Ma-a", "Magtuod", "Mandug", "Matina", "Mintal", "Panacan", "Paquibato", "Sasa", "Talomo", "Tibungco", "Toril", "Tugbok", "Ulas"],
  "calamba": ["Bagong Kalsada", "Banadero", "Banlic", "Barandal", "Poblacion", "Batino", "Bucal", "Bunggo", "Burol", "Canlubang", "Halang", "Kay-Anlog", "La Mesa", "Lawa", "Lecheria", "Looc", "Makiling", "Milagrosa", "Pansol", "Parian", "Prinza", "Punta", "Real", "Saimsim", "Sampiruhan", "San Cristobal", "San Jose", "Turbina"],
  "dasmariñas": ["Emmanuel Bergado", "Fatima", "Langkaan", "Paliparan", "Sabang", "Salawag", "Salitran", "Sampaloc", "San Agustin", "San Andres", "San Antonio de Padua", "San Dionisio", "San Francisco", "San Isidro Labrador", "San Jose", "San Juan", "San Lorenzo Ruiz", "San Luis", "San Miguel", "San Nicolas", "San Roque", "Santa Cristina", "Santa Cruz", "Santa Lucia", "Zone I Poblacion", "Zone II Poblacion"]
};

// Sample cities by province (simplified for demo - add more as needed)
const CITIES_BY_PROVINCE: Record<string, string[]> = {
  "metro-manila": ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Quezon City", "San Juan", "Taguig", "Valenzuela", "Pateros"],
  "abra": ["Bangued", "Boliney", "Bucay", "Bucloc", "Daguioman", "Danglas", "Dolores", "La Paz", "Lacub", "Lagangilang", "Lagayan", "Langiden", "Licuan-Baay", "Luba", "Malibcong", "Manabo", "Peñarrubia", "Pidigan", "Pilar", "Sallapadan", "San Isidro", "San Juan", "San Quintin", "Tayum", "Tineg", "Tubo", "Villaviciosa"],
  "benguet": ["Baguio", "Atok", "Bakun", "Bokod", "Buguias", "Itogon", "Kabayan", "Kapangan", "Kibungan", "La Trinidad", "Mankayan", "Sablan", "Tuba", "Tublay"],
  "laguna": ["Biñan", "Cabuyao", "Calamba", "San Pablo", "San Pedro", "Santa Rosa", "Alaminos", "Bay", "Calauan", "Cavinti", "Famy", "Kalayaan", "Liliw", "Los Baños", "Luisiana", "Lumban", "Mabitac", "Magdalena", "Majayjay", "Nagcarlan", "Paete", "Pagsanjan", "Pakil", "Pangil", "Pila", "Rizal", "San Juan", "Santa Cruz", "Santa Maria", "Siniloan", "Victoria"],
  "cavite": ["Bacoor", "Cavite City", "Dasmariñas", "General Trias", "Imus", "Tagaytay", "Trece Martires", "Alfonso", "Amadeo", "Carmona", "Gen. Mariano Alvarez", "Indang", "Kawit", "Magallanes", "Maragondon", "Mendez", "Naic", "Noveleta", "Rosario", "Silang", "Tanza", "Ternate"],
  "cebu": ["Cebu City", "Lapu-Lapu", "Mandaue", "Alcantara", "Alcoy", "Alegria", "Aloguinsan", "Argao", "Asturias", "Badian", "Balamban", "Bantayan", "Barili", "Bogo", "Boljoon", "Borbon", "Carcar", "Carmen", "Catmon", "Compostela", "Consolacion", "Cordova", "Daanbantayan", "Dalaguete", "Danao", "Dumanjug", "Ginatilan", "Liloan", "Madridejos", "Malabuyoc", "Medellin", "Minglanilla", "Moalboal", "Naga", "Oslob", "Pilar", "Pinamungajan", "Poro", "Ronda", "Samboan", "San Fernando", "San Francisco", "San Remigio", "Santa Fe", "Santander", "Sibonga", "Sogod", "Tabogon", "Tabuelan", "Talisay", "Toledo", "Tuburan", "Tudela"],
  "davao-del-norte": ["Tagum", "Panabo", "Samal", "Asuncion", "Braulio E. Dujali", "Carmen", "Kapalong", "New Corella", "San Isidro", "Santo Tomas", "Talaingod"]
};

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pbf06500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6663 8H3.33301" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" 
      data-name="Link"
      onClick={onClick}
    >
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]">Back to Home</p>
    </div>
  );
}

function Container({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onClick} />
    </div>
  );
}

function X311DslrCamera() {
  return (
    <div className="absolute inset-[11.13%_0]" data-name="_x31_1-DSLR_Camera">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.9999 31.0967">
        <g id="_x31_1-DSLR_Camera">
          <path d={svgPaths.p167ab40} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.pa415200} fill="var(--fill-0, black)" id="Vector_2" />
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

function Upload() {
  return (
    <div className="bg-[#d9d9d9] overflow-clip relative rounded-[100px] shrink-0 size-[120px]" data-name="upload 1">
      <DslrCamera />
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="text" 
        placeholder="Enter client reference number"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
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
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10">
        <option value="">Select...</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(1,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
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

function ProfilePicture() {
  return (
    <div className="relative shrink-0 w-full" data-name="Profile Picture">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20px] items-start relative w-full">
        <Upload />
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <ProfilePicture />
      </div>
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`First Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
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
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input2 />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Middle Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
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
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input3 />
    </div>
  );
}

function Container3() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Last Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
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
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input4 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Suffix `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input5() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10">
        <option value="">None</option>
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
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Sex `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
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
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input6 />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Birthdate `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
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
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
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
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Region `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input8({ onChange }: { onChange?: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select 
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
        onChange={(e) => onChange?.(e.target.value)}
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
    </div>
  );
}

function Container13({ onRegionChange }: { onRegionChange?: (value: string) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input8 onChange={onRegionChange} />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Province `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input9({ selectedRegion, onChange }: { selectedRegion: string; onChange?: (value: string) => void }) {
  const provinces = selectedRegion ? PROVINCES_BY_REGION[selectedRegion] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select 
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
        disabled={!selectedRegion}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="">{selectedRegion ? "Select Province..." : "Select Region First"}</option>
        {provinces.map((province) => (
          <option key={province} value={province.toLowerCase().replace(/\s+/g, '-')}>
            {province}
          </option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container14({ selectedRegion, onProvinceChange }: { selectedRegion: string; onProvinceChange?: (value: string) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input9 selectedRegion={selectedRegion} onChange={onProvinceChange} />
    </div>
  );
}

function Container12({ selectedRegion, onRegionChange, onProvinceChange }: { selectedRegion: string; onRegionChange: (value: string) => void; onProvinceChange: (value: string) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container13 onRegionChange={onRegionChange} />
      <Container14 selectedRegion={selectedRegion} onProvinceChange={onProvinceChange} />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`City/Municipality `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input10({ selectedProvince, onChange }: { selectedProvince: string; onChange?: (value: string) => void }) {
  const cities = selectedProvince ? CITIES_BY_PROVINCE[selectedProvince] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select 
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
        disabled={!selectedProvince}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="">{selectedProvince ? "Select City/Municipality..." : "Select Province First"}</option>
        {cities.map((city) => (
          <option key={city} value={city.toLowerCase().replace(/\s+/g, '-')}>
            {city}
          </option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container16({ selectedProvince, onCityChange }: { selectedProvince: string; onCityChange?: (value: string) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input10 selectedProvince={selectedProvince} onChange={onCityChange} />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Barangay `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input11({ selectedCity }: { selectedCity: string }) {
  const barangays = selectedCity ? BARANGAYS_BY_CITY[selectedCity] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <select 
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full cursor-pointer relative z-10"
        disabled={!selectedCity}
      >
        <option value="">{selectedCity ? "Select Barangay..." : "Select City/Municipality First"}</option>
        {barangays.map((barangay) => (
          <option key={barangay} value={barangay.toLowerCase().replace(/\s+/g, '-')}>
            {barangay}
          </option>
        ))}
      </select>
      <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none z-20">
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Container17({ selectedCity }: { selectedCity: string }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input11 selectedCity={selectedCity} />
    </div>
  );
}

function Container15({ selectedProvince, selectedCity, onCityChange }: { selectedProvince: string; selectedCity: string; onCityChange: (value: string) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container16 selectedProvince={selectedProvince} onCityChange={onCityChange} />
      <Container17 selectedCity={selectedCity} />
    </div>
  );
}

function PrimitiveLabel11() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Email Address</p>
    </div>
  );
}

function Input12() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="email" 
        placeholder="Enter email address"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container19() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel11 />
      <Input12 />
    </div>
  );
}

function PrimitiveLabel12() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Telephone/Cellphone Number</p>
    </div>
  );
}

function Input13() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="tel" 
        placeholder="Enter contact number"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container20() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel12 />
      <Input13 />
    </div>
  );
}

function Container18() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container20 />
    </div>
  );
}

function PrimitiveLabel13() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px]">
        <span className="leading-[14px]">{`Specific Address `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input14() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <input 
        type="text" 
        placeholder="Enter specific address"
        className="appearance-none bg-transparent border-none font-['Poppins:Regular',sans-serif] h-full outline-none px-[12px] py-[4px] rounded-[inherit] text-[#364153] text-[14px] w-full relative z-10"
      />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel13 />
      <Input14 />
    </div>
  );
}

function PrimitiveLabel14() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Assigned Office/Division</p>
    </div>
  );
}

function Input15() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container23() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel14 />
      <Input15 />
    </div>
  );
}

function PrimitiveLabel15() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Assigned Role</p>
    </div>
  );
}

function Input16() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel15 />
      <Input16 />
    </div>
  );
}

function Container22() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <Container24 />
    </div>
  );
}

function ContactDetails() {
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  
  // Reset province when region changes
  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    setSelectedProvince("");
    setSelectedCity("");
  };
  
  // Reset city when province changes
  const handleProvinceChange = (province: string) => {
    setSelectedProvince(province);
    setSelectedCity("");
  };
  
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">CONTACT DETAILS</p>
      <Container12 selectedRegion={selectedRegion} onRegionChange={handleRegionChange} onProvinceChange={handleProvinceChange} />
      <Container15 selectedProvince={selectedProvince} selectedCity={selectedCity} onCityChange={setSelectedCity} />
      <Container18 />
      <Container21 />
      <Container22 />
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
    <div 
      className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" 
      data-name="Button"
      onClick={onClick}
    >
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
    <div 
      className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" 
      data-name="Button"
      onClick={onClick}
    >
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%+0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Register</p>
    </div>
  );
}

function Frame({ onRegisterClick }: { onRegisterClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
      <Button1 onClick={onRegisterClick} />
    </div>
  );
}

function Frame2({ onCancelClick, onRegisterClick }: { onCancelClick?: () => void; onRegisterClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Frame1 onCancelClick={onCancelClick} />
      <Frame onRegisterClick={onRegisterClick} />
    </div>
  );
}

function Frame3({ onCancelClick, onRegisterClick }: { onCancelClick?: () => void; onRegisterClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Card />
      <Card1 />
      <Card2 />
      <Frame2 onCancelClick={onCancelClick} onRegisterClick={onRegisterClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onCancelClick, onRegisterClick }: { onBackToHome?: () => void; onCancelClick?: () => void; onRegisterClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1523px]" data-name="FeedbackForm">
      <Container onClick={onBackToHome} />
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">REGISTRATION FORM</p>
      <Frame3 onCancelClick={onCancelClick} onRegisterClick={onRegisterClick} />
    </div>
  );
}

export default function ClientProfile({ onBackToHome, onProceedToSurveyClick }: { onBackToHome?: () => void; onProceedToSurveyClick?: () => void }) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleCancelContinue = () => {
    setShowCancelModal(false);
    if (onBackToHome) {
      onBackToHome();
    }
  };
  
  const handleRegisterModalClose = () => {
    setShowRegisterModal(false);
  };
  
  const handleRegisterClick = () => {
    setShowRegisterModal(false);
    // Proceed with registration
    setShowSuccessModal(true);
  };
  
  const handleProceedToSurvey = () => {
    setShowSuccessModal(false);
    if (onProceedToSurveyClick) {
      onProceedToSurveyClick();
    }
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center px-[199px] py-[40px] relative size-full" data-name="Client Profile_1">
      <FeedbackForm 
        onBackToHome={onBackToHome} 
        onCancelClick={() => setShowCancelModal(true)} 
        onRegisterClick={() => setShowRegisterModal(true)} 
      />
      
      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/30" 
            onClick={() => setShowCancelModal(false)}
          />
          
          <div className="relative z-10 w-[600px]">
            <Modal 
              onClose={() => setShowCancelModal(false)} 
              onContinue={handleCancelContinue}
            />
          </div>
        </div>
      )}
      
      {/* Register Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/30" 
            onClick={handleRegisterModalClose}
          />
          
          <div className="relative z-10 w-[600px]">
            <RegisterModal onRegisterClick={handleRegisterClick} />
          </div>
        </div>
      )}
      
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/30" 
            onClick={() => setShowSuccessModal(false)}
          />
          
          <div className="relative z-10 w-[600px]">
            <SuccessModal onOkClick={handleProceedToSurvey} />
          </div>
        </div>
      )}
    </div>
  );
}