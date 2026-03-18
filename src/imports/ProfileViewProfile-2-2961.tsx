import svgPaths from "./svg-ivf0wkf8eg";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import ProfileMenu from "../app/components/ProfileMenu";
import { useState } from "react";
import UpdateModal from "./Modal-81-133";
import SuccessModal from "./Modal-83-309";
import NewLogo from "./Logo";
import PhotoModal from "./Modal-91-29";
import CancelModal from "./Modal-152-647";

const PROVINCES_BY_REGION: { [key: string]: string[] } = {
  "NCR": ["Metro Manila"],
  "CAR": ["Abra", "Apayao", "Benguet", "Ifugao", "Kalinga", "Mountain Province"],
  "Region I": ["Ilocos Norte", "Ilocos Sur", "La Union", "Pangasinan"],
  "Region II": ["Batanes", "Cagayan", "Isabela", "Nueva Vizcaya", "Quirino"],
  "Region III": ["Aurora", "Bataan", "Bulacan", "Nueva Ecija", "Pampanga", "Tarlac", "Zambales"],
  "Region IV-A": ["Batangas", "Cavite", "Laguna", "Quezon", "Rizal"],
  "MIMAROPA": ["Marinduque", "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Romblon"],
  "Region V": ["Albay", "Camarines Norte", "Camarines Sur", "Catanduanes", "Masbate", "Sorsogon"],
  "Region VI": ["Aklan", "Antique", "Capiz", "Guimaras", "Iloilo", "Negros Occidental"],
  "Region VII": ["Bohol", "Cebu", "Negros Oriental", "Siquijor"],
  "Region VIII": ["Biliran", "Eastern Samar", "Leyte", "Northern Samar", "Samar", "Southern Leyte"],
  "Region IX": ["Zamboanga del Norte", "Zamboanga del Sur", "Zamboanga Sibugay"],
  "Region X": ["Bukidnon", "Camiguin", "Lanao del Norte", "Misamis Occidental", "Misamis Oriental"],
  "Region XI": ["Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental", "Davao Oriental"],
  "Region XII": ["Cotabato", "Sarangani", "South Cotabato", "Sultan Kudarat"],
  "Region XIII": ["Agusan del Norte", "Agusan del Sur", "Dinagat Islands", "Surigao del Norte", "Surigao del Sur"],
  "BARMM": ["Basilan", "Lanao del Sur", "Maguindanado", "Sulu", "Tawi-Tawi"]
};

const CITIES_BY_PROVINCE: { [key: string]: string[] } = {
  "Metro Manila": ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Quezon City", "San Juan", "Taguig", "Valenzuela", "Pateros"],
  "Laguna": ["Alaminos", "Bay", "Biñan City", "Cabuyao City", "Calamba City", "Calauan", "Cavinti", "Los Baños", "Santa Rosa City"],
  "Cebu": ["Cebu City", "Mandaue City", "Lapu-Lapu City", "Talisay City", "Naga City", "Carcar City", "Toledo City"]
};

const BARANGAYS_BY_CITY: { [key: string]: string[] } = {
  "Manila": ["Barangay 1", "Barangay 2", "Barangay 3", "Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo"],
  "Quezon City": ["Alicia", "Bagong Lipunan ng Crame", "Bagong Pag-asa", "Batasan Hills", "Commonwealth", "Culiat", "Diliman", "Fairview", "Holy Spirit", "Katipunan", "Libis", "Loyola Heights", "New Era", "Novaliches Proper", "Payatas", "Project 6", "Roxas", "Sauyo", "Tandang Sora", "Teachers Village East", "U.P. Campus", "U.P. Village"],
  "Makati": ["Bangkal", "Bel-Air", "Carmona", "Cembo", "Comembo", "Dasmariñas", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olympia", "Palanan", "Pembo", "Pinagkaisahan", "Pio del Pilar", "Pitogo", "Poblacion", "Rizal", "San Antonio", "San Isidro", "San Lorenzo", "Santa Cruz", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela"],
  "Cebu City": ["Apas", "Banilad", "Basak San Nicolas", "Busay", "Capitol Site", "Ermita", "Guadalupe", "Kamputhaw", "Kasambagan", "Lahug", "Lorega", "Mabolo", "Mambaling", "Pardo", "Pasil", "Sambag I", "Sambag II", "Talamban", "Tejero", "Tisa"],
  "Calamba City": ["Bagong Kalsada", "Banlic", "Barandal", "Batino", "Bucal", "Bunggo", "Burol", "Canlubang", "Halang", "Kay-Anlog", "Lawa", "Lingga", "Looc", "Makiling", "Mayapa", "Pansol", "Parian", "Prinza", "Punta", "Real", "Saimsim", "San Cristobal", "San Jose", "Turbina"],
  "Pasig": ["Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kapasigan", "Kapitolyo", "Manggahan", "Maybunga", "Oranbo", "Pinagbuhatan", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Jose", "San Miguel", "San Nicolas", "Santa Cruz", "Santa Lucia", "Santa Rosa", "Santo Tomas", "Santolan", "Sumilang", "Ugong"]
};

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p31644360} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6693 8H3.33594" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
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

function Frame4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">View Profile</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Edit Profile</p>
      </div>
    </div>
  );
}

function Frame5({ onViewProfileClick }: { onViewProfileClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame4 onClick={onViewProfileClick} />
      <Frame3 />
    </div>
  );
}

function X311DslrCamera() {
  return (
    <div className="absolute inset-[11.13%_0]" data-name="_x31_1-DSLR_Camera">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.9999 31.0967">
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

function Upload() {
  return (
    <div className="bg-[#d9d9d9] overflow-clip relative rounded-[100px] shrink-0 size-[120px]" data-name="upload 1">
      <DslrCamera />
    </div>
  );
}

function IconFile() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon > File">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_3007)" id="Icon > File">
          <path clipRule="evenodd" d={svgPaths.p4161800} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.p3bcce280} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)_2" />
          <path clipRule="evenodd" d={svgPaths.p27573200} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)_3" />
          <path clipRule="evenodd" d={svgPaths.p4161800} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)_4" />
        </g>
        <defs>
          <clipPath id="clip0_2_3007">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center px-[20px] py-[10px] relative rounded-[5px] shrink-0 cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 rounded-[5px]" />
      <IconFile />
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#149d20] text-[18px]">Upload new photo</p>
    </div>
  );
}

function ButtonText({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Button + Text">
      <Button onClick={onClick} />
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#6c757d] text-[16px] tracking-[-0.32px]">(.jpeg and .png supported - Max size: 10 mb)</p>
    </div>
  );
}

function ProfilePicture({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Profile Picture">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[40px] items-center relative w-full">
        <Upload />
        <ButtonText onClick={onClick} />
      </div>
    </div>
  );
}

function Card({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex items-start p-[32px] relative w-full">
        <ProfilePicture onClick={onClick} />
      </div>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">First Name</p>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input 
        type="text"
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 rounded-[8px] pointer-events-none" />
    </div>
  );
}

function Container2() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Middle Name</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input 
        type="text"
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container3() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container3 />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Last Name</p>
    </div>
  );
}

function Input2({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
        placeholder=""
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container5({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Suffix</p>
    </div>
  );
}

function Input3({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer px-[12px] py-[4px] rounded-[8px]"
      >
        <option value="None">None</option>
        <option value="Jr.">Jr.</option>
        <option value="Sr.">Sr.</option>
        <option value="II">II</option>
        <option value="III">III</option>
        <option value="IV">IV</option>
        <option value="V">V</option>
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 value={value} onChange={onChange} />
    </div>
  );
}

function Container4({ lastName, onLastNameChange, suffix, onSuffixChange }: { lastName: string; onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void; suffix: string; onSuffixChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container5 value={lastName} onChange={onLastNameChange} />
      <Container6 value={suffix} onChange={onSuffixChange} />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Sex</p>
    </div>
  );
}

function Input4({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer px-[12px] py-[4px] rounded-[8px]"
      >
        <option value="">Select</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container8({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Birthdate</p>
    </div>
  );
}

function Input5({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="date"
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 value={value} onChange={onChange} />
    </div>
  );
}

function Container7({ sex, onSexChange, birthdate, onBirthdateChange }: { sex: string; onSexChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; birthdate: string; onBirthdateChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container8 value={sex} onChange={onSexChange} />
      <Container9 value={birthdate} onChange={onBirthdateChange} />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Region</p>
    </div>
  );
}

function Input6({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] appearance-none cursor-pointer px-[12px] py-[4px] rounded-[8px]"
      >
        <option value="">Select Region</option>
        <option value="NCR">NCR - National Capital Region</option>
        <option value="CAR">CAR - Cordillera Administrative Region</option>
        <option value="Region I">Region I - Ilocos Region</option>
        <option value="Region II">Region II - Cagayan Valley</option>
        <option value="Region III">Region III - Central Luzon</option>
        <option value="Region IV-A">Region IV-A - CALABARZON</option>
        <option value="MIMAROPA">MIMAROPA Region</option>
        <option value="Region V">Region V - Bicol Region</option>
        <option value="Region VI">Region VI - Western Visayas</option>
        <option value="Region VII">Region VII - Central Visayas</option>
        <option value="Region VIII">Region VIII - Eastern Visayas</option>
        <option value="Region IX">Region IX - Zamboanga Peninsula</option>
        <option value="Region X">Region X - Northern Mindanao</option>
        <option value="Region XI">Region XI - Davao Region</option>
        <option value="Region XII">Region XII - SOCCSKSARGEN</option>
        <option value="Region XIII">Region XIII - Caraga</option>
        <option value="BARMM">BARMM - Bangsamoro Autonomous Region in Muslim Mindanao</option>
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container11({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input6 value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Province</p>
    </div>
  );
}

function Input7({ region, value, onChange }: { region: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  const provinces = region ? PROVINCES_BY_REGION[region] || [] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        disabled={!region}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] appearance-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 px-[12px] py-[4px] rounded-[8px]"
      >
        <option value="">{region ? "Select Province" : "Select Region First"}</option>
        {provinces.map((province) => (
          <option key={province} value={province}>{province}</option>
        ))}
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12({ region, value, onChange }: { region: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input7 region={region} value={value} onChange={onChange} />
    </div>
  );
}

function Container10({ region, onRegionChange, province, onProvinceChange }: { region: string; onRegionChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; province: string; onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container11 value={region} onChange={onRegionChange} />
      <Container12 region={region} value={province} onChange={onProvinceChange} />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">City/Municipality</p>
    </div>
  );
}

function Input8({ province, value, onChange }: { province: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  const cities = province && CITIES_BY_PROVINCE[province] ? CITIES_BY_PROVINCE[province] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 px-[12px] py-[4px] rounded-[8px]"
        disabled={!province}
      >
        <option value="">Select City/Municipality</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container14({ province, value, onChange }: { province: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input8 province={province} value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Barangay</p>
    </div>
  );
}

function Input9({ city, value, onChange }: { city: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  const barangays = city && BARANGAYS_BY_CITY[city] ? BARANGAYS_BY_CITY[city] : [];
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <select
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 px-[12px] py-[4px] rounded-[8px]"
        disabled={!city}
      >
        <option value="">Select Barangay</option>
        {barangays.map((barangay) => (
          <option key={barangay} value={barangay}>
            {barangay}
          </option>
        ))}
      </select>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container15({ city, value, onChange }: { city: string; value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input9 city={city} value={value} onChange={onChange} />
    </div>
  );
}

function Container13({ province, city, onCityChange, barangay, onBarangayChange }: { province: string; city: string; onCityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; barangay: string; onBarangayChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container14 province={province} value={city} onChange={onCityChange} />
      <Container15 city={city} value={barangay} onChange={onBarangayChange} />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Specific Address</p>
    </div>
  );
}

function Input10({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
        placeholder="Enter specific address"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container17({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input10 value={value} onChange={onChange} />
    </div>
  );
}

function Container16({ specificAddress, onSpecificAddressChange }: { specificAddress: string; onSpecificAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(1,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container17 value={specificAddress} onChange={onSpecificAddressChange} />
    </div>
  );
}

function PrimitiveLabel11() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Telephone/Cellphone Number</p>
    </div>
  );
}

function Input11({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="tel"
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
        placeholder="Enter cellphone number"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container19({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel11 />
      <Input11 value={value} onChange={onChange} />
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

function Input12({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="email"
        value={value}
        onChange={onChange}
        className="relative z-10 w-full h-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] px-[12px] py-[4px] rounded-[8px]"
        placeholder="Enter email address"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container20({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel12 />
      <Input12 value={value} onChange={onChange} />
    </div>
  );
}

function Container18({ cellphoneNumber, onCellphoneNumberChange, emailAddress, onEmailAddressChange }: { cellphoneNumber: string; onCellphoneNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; emailAddress: string; onEmailAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container19 value={cellphoneNumber} onChange={onCellphoneNumberChange} />
      <Container20 value={emailAddress} onChange={onEmailAddressChange} />
    </div>
  );
}

function PrimitiveLabel13() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Assigned Role</p>
    </div>
  );
}

function Input13() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel13 />
      <Input13 />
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

function Input14() {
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
      <Input14 />
    </div>
  );
}

function Container21() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container22 />
      <Container23 />
    </div>
  );
}

function PrimitiveLabel15() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Username</p>
    </div>
  );
}

function Input15() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]">admin</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container25() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel15 />
      <Input15 />
    </div>
  );
}

function PrimitiveLabel16() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Password</p>
    </div>
  );
}

function Input16() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]">••••••••</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container26() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel16 />
      <Input16 />
    </div>
  );
}

function Container24() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Container26 />
    </div>
  );
}

function PersonalInformation({ lastName, onLastNameChange, suffix, onSuffixChange, sex, onSexChange, birthdate, onBirthdateChange, region, onRegionChange, province, onProvinceChange, city, onCityChange, barangay, onBarangayChange, specificAddress, onSpecificAddressChange, cellphoneNumber, onCellphoneNumberChange, emailAddress, onEmailAddressChange }: { lastName: string; onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void; suffix: string; onSuffixChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; sex: string; onSexChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; birthdate: string; onBirthdateChange: (e: React.ChangeEvent<HTMLInputElement>) => void; region: string; onRegionChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; province: string; onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; city: string; onCityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; barangay: string; onBarangayChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; specificAddress: string; onSpecificAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void; cellphoneNumber: string; onCellphoneNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; emailAddress: string; onEmailAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">INFORMATION</p>
      <Container1 />
      <Container4 lastName={lastName} onLastNameChange={onLastNameChange} suffix={suffix} onSuffixChange={onSuffixChange} />
      <Container7 sex={sex} onSexChange={onSexChange} birthdate={birthdate} onBirthdateChange={onBirthdateChange} />
      <Container10 region={region} onRegionChange={onRegionChange} province={province} onProvinceChange={onProvinceChange} />
      <Container13 province={province} city={city} onCityChange={onCityChange} barangay={barangay} onBarangayChange={onBarangayChange} />
      <Container16 specificAddress={specificAddress} onSpecificAddressChange={onSpecificAddressChange} />
      <Container18 cellphoneNumber={cellphoneNumber} onCellphoneNumberChange={onCellphoneNumberChange} emailAddress={emailAddress} onEmailAddressChange={onEmailAddressChange} />
      <Container21 />
      <Container24 />
    </div>
  );
}

function FeedbackForm1({ lastName, onLastNameChange, suffix, onSuffixChange, sex, onSexChange, birthdate, onBirthdateChange, region, onRegionChange, province, onProvinceChange, city, onCityChange, barangay, onBarangayChange, specificAddress, onSpecificAddressChange, cellphoneNumber, onCellphoneNumberChange, emailAddress, onEmailAddressChange }: { lastName: string; onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void; suffix: string; onSuffixChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; sex: string; onSexChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; birthdate: string; onBirthdateChange: (e: React.ChangeEvent<HTMLInputElement>) => void; region: string; onRegionChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; province: string; onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; city: string; onCityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; barangay: string; onBarangayChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; specificAddress: string; onSpecificAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void; cellphoneNumber: string; onCellphoneNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; emailAddress: string; onEmailAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation lastName={lastName} onLastNameChange={onLastNameChange} suffix={suffix} onSuffixChange={onSuffixChange} sex={sex} onSexChange={onSexChange} birthdate={birthdate} onBirthdateChange={onBirthdateChange} region={region} onRegionChange={onRegionChange} province={province} onProvinceChange={onProvinceChange} city={city} onCityChange={onCityChange} barangay={barangay} onBarangayChange={onBarangayChange} specificAddress={specificAddress} onSpecificAddressChange={onSpecificAddressChange} cellphoneNumber={cellphoneNumber} onCellphoneNumberChange={onCellphoneNumberChange} emailAddress={emailAddress} onEmailAddressChange={onEmailAddressChange} />
      </div>
    </div>
  );
}

function Card1({ lastName, onLastNameChange, suffix, onSuffixChange, sex, onSexChange, birthdate, onBirthdateChange, region, onRegionChange, province, onProvinceChange, city, onCityChange, barangay, onBarangayChange, specificAddress, onSpecificAddressChange, cellphoneNumber, onCellphoneNumberChange, emailAddress, onEmailAddressChange }: { lastName: string; onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void; suffix: string; onSuffixChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; sex: string; onSexChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; birthdate: string; onBirthdateChange: (e: React.ChangeEvent<HTMLInputElement>) => void; region: string; onRegionChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; province: string; onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; city: string; onCityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; barangay: string; onBarangayChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; specificAddress: string; onSpecificAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void; cellphoneNumber: string; onCellphoneNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; emailAddress: string; onEmailAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 lastName={lastName} onLastNameChange={onLastNameChange} suffix={suffix} onSuffixChange={onSuffixChange} sex={sex} onSexChange={onSexChange} birthdate={birthdate} onBirthdateChange={onBirthdateChange} region={region} onRegionChange={onRegionChange} province={province} onProvinceChange={onProvinceChange} city={city} onCityChange={onCityChange} barangay={barangay} onBarangayChange={onBarangayChange} specificAddress={specificAddress} onSpecificAddressChange={onSpecificAddressChange} cellphoneNumber={cellphoneNumber} onCellphoneNumberChange={onCellphoneNumberChange} emailAddress={emailAddress} onEmailAddressChange={onEmailAddressChange} />
      </div>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px]" data-name="Button">
      <div className="absolute border border-[#149d20] border-solid inset-0 cursor-pointer rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" onClick={onClick} />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px]">Cancel</p>
    </div>
  );
}

function Frame1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
      <Button1 onClick={onClick} />
    </div>
  );
}

function Button2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Update Information</p>
    </div>
  );
}

function Frame2({ onUpdateClick, onCancelClick }: { onUpdateClick?: () => void; onCancelClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Frame1 onClick={onCancelClick} />
      <Button2 onClick={onUpdateClick} />
    </div>
  );
}

function Frame6({ onViewProfileClick, onUpdateClick, onPhotoClick, onCancelClick, lastName, onLastNameChange, suffix, onSuffixChange, sex, onSexChange, birthdate, onBirthdateChange, region, onRegionChange, province, onProvinceChange, city, onCityChange, barangay, onBarangayChange, specificAddress, onSpecificAddressChange, cellphoneNumber, onCellphoneNumberChange, emailAddress, onEmailAddressChange }: { onViewProfileClick?: () => void; onUpdateClick?: () => void; onPhotoClick?: () => void; onCancelClick?: () => void; lastName: string; onLastNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void; suffix: string; onSuffixChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; sex: string; onSexChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; birthdate: string; onBirthdateChange: (e: React.ChangeEvent<HTMLInputElement>) => void; region: string; onRegionChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; province: string; onProvinceChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; city: string; onCityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; barangay: string; onBarangayChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; specificAddress: string; onSpecificAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void; cellphoneNumber: string; onCellphoneNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; emailAddress: string; onEmailAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Frame5 onViewProfileClick={onViewProfileClick} />
      <Card onClick={onPhotoClick} />
      <Card1 lastName={lastName} onLastNameChange={onLastNameChange} suffix={suffix} onSuffixChange={onSuffixChange} sex={sex} onSexChange={onSexChange} birthdate={birthdate} onBirthdateChange={onBirthdateChange} region={region} onRegionChange={onRegionChange} province={province} onProvinceChange={onProvinceChange} city={city} onCityChange={onCityChange} barangay={barangay} onBarangayChange={onBarangayChange} specificAddress={specificAddress} onSpecificAddressChange={onSpecificAddressChange} cellphoneNumber={cellphoneNumber} onCellphoneNumberChange={onCellphoneNumberChange} emailAddress={emailAddress} onEmailAddressChange={onEmailAddressChange} />
      <Frame2 onUpdateClick={onUpdateClick} onCancelClick={onCancelClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onViewProfileClick }: { onBackToHome?: () => void; onViewProfileClick?: () => void }) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("None");
  const [sex, setSex] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [specificAddress, setSpecificAddress] = useState("");
  const [cellphoneNumber, setCellphoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [city, setCity] = useState("");
  const [barangay, setBarangay] = useState("");

  const handleContinue = () => {
    setShowConfirmModal(false);
    setShowSuccessModal(true);
  };

  const handleCloseAll = () => {
    setShowConfirmModal(false);
    setShowSuccessModal(false);
  };

  const handleClosePhotoModal = () => {
    setShowPhotoModal(false);
  };

  const handleCancelClick = () => {
    setShowCancelModal(true);
  };

  const handleCloseCancelModal = () => {
    setShowCancelModal(false);
  };

  const handleContinueCancel = () => {
    setShowCancelModal(false);
    if (onViewProfileClick) {
      onViewProfileClick();
    }
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastName(e.target.value);
  };

  const handleSuffixChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSuffix(e.target.value);
  };

  const handleSexChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSex(e.target.value);
  };

  const handleBirthdateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBirthdate(e.target.value);
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRegion(e.target.value);
    setProvince(""); // Reset province when region changes
    setCity(""); // Reset city when region changes
    setBarangay(""); // Reset barangay when region changes
  };

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProvince(e.target.value);
    setCity(""); // Reset city when province changes
    setBarangay(""); // Reset barangay when province changes
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
    setBarangay(""); // Reset barangay when city changes
  };

  const handleBarangayChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setBarangay(e.target.value);
  };

  const handleSpecificAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSpecificAddress(e.target.value);
  };

  const handleCellphoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCellphoneNumber(e.target.value);
  };

  const handleEmailAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailAddress(e.target.value);
  };

  return (
    <>
      <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.75px] w-[1523px]" data-name="FeedbackForm">
        <Container onBackToHome={onBackToHome} />
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">PROFILE</p>
        <Frame6 onViewProfileClick={onViewProfileClick} onUpdateClick={() => setShowConfirmModal(true)} onPhotoClick={() => setShowPhotoModal(true)} onCancelClick={handleCancelClick} lastName={lastName} onLastNameChange={handleLastNameChange} suffix={suffix} onSuffixChange={handleSuffixChange} sex={sex} onSexChange={handleSexChange} birthdate={birthdate} onBirthdateChange={handleBirthdateChange} region={region} onRegionChange={handleRegionChange} province={province} onProvinceChange={handleProvinceChange} city={city} onCityChange={handleCityChange} barangay={barangay} onBarangayChange={handleBarangayChange} specificAddress={specificAddress} onSpecificAddressChange={handleSpecificAddressChange} cellphoneNumber={cellphoneNumber} onCellphoneNumberChange={handleCellphoneNumberChange} emailAddress={emailAddress} onEmailAddressChange={handleEmailAddressChange} />
      </div>
      
      {(showConfirmModal || showSuccessModal) && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-25 z-50"
            onClick={handleCloseAll}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="pointer-events-auto">
              {showConfirmModal && (
                <UpdateModal 
                  onClose={handleCloseAll} 
                  onContinue={handleContinue}
                />
              )}
              {showSuccessModal && (
                <SuccessModal onClose={handleCloseAll} />
              )}
            </div>
          </div>
        </>
      )}
      
      {showPhotoModal && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-40 z-50"
            onClick={handleClosePhotoModal}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] pointer-events-auto">
              <PhotoModal onClose={handleClosePhotoModal} />
            </div>
          </div>
        </>
      )}
      
      {showCancelModal && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-25 z-50"
            onClick={handleCloseCancelModal}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] pointer-events-auto">
              <CancelModal onClose={handleCloseCancelModal} onContinue={handleContinueCancel} />
            </div>
          </div>
        </>
      )}
    </>
  );
}

function Icon1() {
  return (
    <div className="h-[40.393px] relative shrink-0 w-[62.67px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 62.6697 40.3935">
        <g id="Icon">
          <g id="Icon_2">
            <circle cx="30.6949" cy="16.407" id="Ellipse 11" r="14.6338" stroke="var(--stroke-0, white)" strokeWidth="2.10718" />
            <path d={svgPaths.p3e98560} id="Vector 1" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
            <path d={svgPaths.p664cd00} id="Vector 2" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
            <path d={svgPaths.p26011400} id="Vector 3" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
          </g>
          <path d={svgPaths.p1ef84e00} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p3f8dfc00} fill="var(--fill-0, white)" id="Subtract_2" />
          <g clipPath="url(#clip0_2_2965)" id="cursor 1">
            <path d={svgPaths.p33504500} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.pd022300} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_2_2965">
            <rect fill="white" height="23.0957" transform="translate(32.2339 19.3448) rotate(-24.3048)" width="22.9653" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Logo1() {
  return (
    <div className="content-stretch flex flex-col gap-[2.107px] items-start relative shrink-0 w-[204.397px]" data-name="Logo">
      <Icon1 />
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none min-w-full relative shrink-0 text-[25.286px] text-white tracking-[1.0114px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">DENR CLIENT</p>
        <p>SATISFACTION SURVEY</p>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <Logo1 />
    </div>
  );
}

function User() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="user (2) 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="user (2) 1">
          <path d={svgPaths.p3fd7c00} fill="var(--fill-0, #165575)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <User />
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
            <p className="leading-none whitespace-pre-wrap">my Profile</p>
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Group() {
  return (
    <div className="absolute inset-[13%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
        <g id="Group">
          <path d={svgPaths.p1848a100} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p12f37100} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1f5fd680} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p2c5fd100} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="dashboard (1) 1">
      <Group />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Dashboard />
    </div>
  );
}

function SelectBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Dashboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase3({ onDashboardClick }: { onDashboardClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 onClick={onDashboardClick} />
    </div>
  );
}

function NavBase2({ onDashboardClick }: { onDashboardClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 onDashboardClick={onDashboardClick} />
      </div>
    </div>
  );
}

function NavPpd1({ onDashboardClick }: { onDashboardClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase2 onDashboardClick={onDashboardClick} />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 25">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1d3aba20} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p23827080} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p1c45e100} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p33749500} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p1db8f00} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p81cfa00} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p23173600} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p24089a60} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p30469600} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p37509500} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p2930c280} fill="var(--fill-0, white)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database() {
  return (
    <div className="h-[25px] overflow-clip relative shrink-0 w-[22.058px]" data-name="database 1">
      <Layer1 />
    </div>
  );
}

function InputPrefix2() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Database />
    </div>
  );
}

function SelectBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Data</p>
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

function NavBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase2 onClick={onClick} />
    </div>
  );
}

function NavBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPamd({ onDataClick }: { onDataClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 onClick={onDataClick} />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_2244)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p72c1b00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3c18b800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p28190580} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_2_2244">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix3() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <File />
    </div>
  );
}

function SelectBase3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Reports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase7({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase3 onClick={onReportsClick} />
    </div>
  );
}

function NavBase6({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase7 onReportsClick={onReportsClick} />
      </div>
    </div>
  );
}

function NavPpd2({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 onReportsClick={onReportsClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.29%_6.25%_6.21%_6.25%]" data-name="layer1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="layer1">
          <path clipRule="evenodd" d={svgPaths.pc5ba880} fill="var(--fill-0, white)" fillRule="evenodd" id="path453585" />
          <path clipRule="evenodd" d={svgPaths.p181c5100} fill="var(--fill-0, white)" fillRule="evenodd" id="path453573" />
          <path clipRule="evenodd" d={svgPaths.p2b6f9500} fill="var(--fill-0, white)" fillRule="evenodd" id="path453567" />
          <path clipRule="evenodd" d={svgPaths.p1a802e60} fill="var(--fill-0, white)" fillRule="evenodd" id="path453555" />
        </g>
      </svg>
    </div>
  );
}

function Complain() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="complain 1">
      <Layer />
    </div>
  );
}

function InputPrefix4() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Complain />
    </div>
  );
}

function SelectBase4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix4 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Complaint Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase4 />
    </div>
  );
}

function NavBase8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase9 />
      </div>
    </div>
  );
}

function NavPpd3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase8 />
    </div>
  );
}

function Xmlid8() {
  return (
    <div className="absolute inset-[26.58%_25.1%_6.71%_25.14%]" data-name="XMLID_60_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, white)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid19() {
  return (
    <div className="absolute contents inset-[26.58%_25.1%_6.71%_25.14%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[6.78%_47.07%_77.61%_47.07%]" data-name="XMLID_54_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
        <g id="XMLID_54_">
          <path d={svgPaths.p39e6d500} fill="var(--fill-0, white)" id="XMLID_58_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid17() {
  return (
    <div className="absolute contents inset-[6.78%_47.07%_77.61%_47.07%]" data-name="XMLID_609_">
      <Xmlid7 />
    </div>
  );
}

function Xmlid6() {
  return (
    <div className="absolute inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_48_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, white)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid15() {
  return (
    <div className="absolute contents inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_607_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_42_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, white)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid14() {
  return (
    <div className="absolute contents inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_606_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[71.45%_70%_16.13%_17.58%]" data-name="XMLID_36_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, white)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute contents inset-[71.45%_70%_16.13%_17.58%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_30_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, white)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid12() {
  return (
    <div className="absolute contents inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_604_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_24_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, white)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid11() {
  return (
    <div className="absolute contents inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_602_">
      <Xmlid2 />
    </div>
  );
}

function Xmlid1() {
  return (
    <div className="absolute inset-[71.44%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, white)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid16() {
  return (
    <div className="absolute contents inset-[71.44%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid1 />
    </div>
  );
}

function Xmlid10() {
  return (
    <div className="absolute contents inset-[6.78%_5.35%_6.71%_5.33%]" data-name="XMLID_600_">
      <Xmlid19 />
      <Xmlid17 />
      <Xmlid15 />
      <Xmlid14 />
      <Xmlid13 />
      <Xmlid12 />
      <Xmlid11 />
      <Xmlid16 />
    </div>
  );
}

function Xmlid() {
  return (
    <div className="absolute inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_12_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, white)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid18() {
  return (
    <div className="absolute contents inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_610_">
      <Xmlid />
    </div>
  );
}

function Xmlid9() {
  return (
    <div className="absolute contents inset-[6.78%_5.35%_6.71%_5.33%]" data-name="XMLID_599_">
      <Xmlid10 />
      <Xmlid18 />
    </div>
  );
}

function LightBulb() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="light-bulb 1">
      <Xmlid9 />
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <LightBulb />
    </div>
  );
}

function SelectBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Knowledge Base</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase11({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase5 onClick={onClick} />
    </div>
  );
}

function NavBase10({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase11 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd4({ onKnowledgeBaseClick }: { onKnowledgeBaseClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 onClick={onKnowledgeBaseClick} />
    </div>
  );
}

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_3004)" id="audit-report 1">
          <path d={svgPaths.p40b3890} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_3004">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix6() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <AuditReport />
    </div>
  );
}

function SelectBase6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Audit Trail</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase13({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 onClick={onClick} />
    </div>
  );
}

function NavBase12({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase13 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd5({ onAuditTrailClick }: { onAuditTrailClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 onClick={onAuditTrailClick} />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.66%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
        <g id="Group">
          <path d={svgPaths.p17f0580} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-[12.5%] left-0 right-[54.17%] top-1/2" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 7.5">
        <g id="Group">
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[62.5%_18.76%_16.67%_60.41%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.16667 4.16667">
        <g id="Group">
          <path d={svgPaths.pf3d6500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2689 10.8325">
        <g id="Group">
          <path d={svgPaths.p3bf0acf0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Profile() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="profile 1">
      <Group1 />
      <Group2 />
      <Group3 />
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Profile />
    </div>
  );
}

function SelectBase7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 onClick={onClick} />
    </div>
  );
}

function NavBase14({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase15 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd6({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 onClick={onUserManagementClick} />
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
        <g id="Layer 2">
          <path d={svgPaths.p1fb61e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p20a7c800} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative size-[20px]" data-name="settings 1">
      <Layer2 />
    </div>
  );
}

function InputPrefix8() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Settings />
        </div>
      </div>
    </div>
  );
}

function SelectBase8({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix8 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase17({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase8 onClick={onClick} />
    </div>
  );
}

function NavBase16({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase17 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd7({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase16 onClick={onSettingsClick} />
    </div>
  );
}

function Navigation({ onDashboardClick, onReportsClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onDashboardClick?: () => void; onReportsClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPpd1 onDashboardClick={onDashboardClick} />
      <NavPamd onDataClick={onDataClick} />
      <NavPpd2 onReportsClick={onReportsClick} />
      <NavPpd4 onKnowledgeBaseClick={onKnowledgeBaseClick} />
      <NavPpd5 onAuditTrailClick={onAuditTrailClick} />
      <NavPpd6 onUserManagementClick={onUserManagementClick} />
      <NavPpd7 onSettingsClick={onSettingsClick} />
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

function NavSide({ onDashboardClick, onReportsClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onDashboardClick?: () => void; onReportsClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="flex justify-center w-full">
        <div style={{ width: '162px', height: '117.11px' }}>
          <NewLogo />
        </div>
      </div>
      <Navigation onDashboardClick={onDashboardClick} onReportsClick={onReportsClick} onDataClick={onDataClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      <Frame />
    </div>
  );
}

export default function ProfileViewProfile({ onBackToHome, onViewProfileClick, onDashboardClick, onReportsClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick, onLogout }: { onBackToHome?: () => void; onViewProfileClick?: () => void; onDashboardClick?: () => void; onReportsClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void; onLogout?: () => void }) {
  return (
    <div className="bg-white relative size-full" data-name="Profile_View Profile">
      <ProfileMenu onLogout={onLogout} />
      <FeedbackForm onBackToHome={onBackToHome} onViewProfileClick={onViewProfileClick} />
      <div className="absolute bottom-0 h-[1211.5px] left-0 pointer-events-none top-[-0.5px]">
        <NavSide onDashboardClick={onDashboardClick} onReportsClick={onReportsClick} onDataClick={onDataClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      </div>
    </div>
  );
}