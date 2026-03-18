import svgPaths from "./svg-qn9ugasuqp";
import React, { createContext, useContext, useState } from "react";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import Modal from "./Modal-166-133";

// Create Context for checkbox states
const CheckboxContext = createContext<{
  checkboxStates: Record<string, boolean>;
  onCheckboxToggle: (id: string) => void;
}>({
  checkboxStates: {},
  onCheckboxToggle: () => {}
});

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
    <div 
      className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" 
      data-name="Link"
      onClick={onClick}
    >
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
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackClick} />
      <Button />
    </div>
  );
}

function Frame6({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer"
      onClick={onClick}
    >
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">User Accounts</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">{`Roles & Permissions`}</p>
      </div>
    </div>
  );
}

function Frame5({ onUserAccountsClick }: { onUserAccountsClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame6 onClick={onUserAccountsClick} />
      <Frame4 />
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Role</p>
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

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel />
      <Input />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Username</p>
    </div>
  );
}

function Input1({ value, onChange, placeholder }: { value?: string; onChange?: (value: string) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6({ username, onUsernameChange }: { username?: string; onUsernameChange?: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 value={username} onChange={onUsernameChange} placeholder="Enter username" />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Email Address</p>
    </div>
  );
}

function Input2({ value, onChange, placeholder }: { value?: string; onChange?: (value: string) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="email"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container7({ email, onEmailChange }: { email?: string; onEmailChange?: (value: string) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 value={email} onChange={onEmailChange} placeholder="Enter email address" />
    </div>
  );
}

function Container5({ username, onUsernameChange, email, onEmailChange }: { username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container6 username={username} onUsernameChange={onUsernameChange} />
      <Container7 email={email} onEmailChange={onEmailChange} />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Region</p>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Office</p>
    </div>
  );
}

function Input4() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 />
    </div>
  );
}

function Container8({ address, onAddressChange }: { address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Data Encoder Address</p>
    </div>
  );
}

function Input5({ value, onChange, placeholder }: { value?: string; onChange?: (value: string) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="bg-transparent content-stretch flex items-center px-[12px] py-[4px] size-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container11({ address, onAddressChange }: { address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 value={address} onChange={onAddressChange} placeholder="Enter address" />
    </div>
  );
}

function User() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="user (2) 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="user (2) 1">
          <path d={svgPaths.p193ad980} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <User />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">My Profile</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame11 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame10 />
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
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm3 />
      </div>
    </div>
  );
}

function Checkbox({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox1({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Frame8() {
  const [viewMyProfile, setViewMyProfile] = useState(false);
  const [editMyProfile, setEditMyProfile] = useState(false);

  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox checked={viewMyProfile} onClick={() => setViewMyProfile(!viewMyProfile)} />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “My Profile”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox1 checked={editMyProfile} onClick={() => setEditMyProfile(!editMyProfile)} />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “My Profile”</p>
      </div>
    </div>
  );
}

function PersonalInformation1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame8 />
    </div>
  );
}

function FeedbackForm4() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation1 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <FeedbackForm4 />
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[13%_13.01%_13%_13%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.84 11.84">
        <g id="Group">
          <path d={svgPaths.p2f8af080} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p21e7c800} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p1a2eba00} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.p20986000} fill="var(--fill-0, #149D20)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dashboard (1) 1">
      <Group />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Dashboard />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Dashboard</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame14 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame13 />
    </div>
  );
}

function FeedbackForm5() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation2 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm5 />
      </div>
    </div>
  );
}

function Checkbox2({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox3({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox4({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox5({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Frame18() {
  const [viewDashboardCSMS, setViewDashboardCSMS] = useState(false);
  const [exportDashboardCSMS, setExportDashboardCSMS] = useState(false);
  const [viewDashboardFeedback, setViewDashboardFeedback] = useState(false);
  const [exportDashboardFeedback, setExportDashboardFeedback] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox2 checked={viewDashboardCSMS} onClick={() => setViewDashboardCSMS(!viewDashboardCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Dashboard CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox3 checked={exportDashboardCSMS} onClick={() => setExportDashboardCSMS(!exportDashboardCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Dashboard CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox4 checked={viewDashboardFeedback} onClick={() => setViewDashboardFeedback(!viewDashboardFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Dashboard Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox5 checked={exportDashboardFeedback} onClick={() => setExportDashboardFeedback(!exportDashboardFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Dashboard Feedback Form”</p>
        </div>
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame18 />
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card3 />
      <Card4 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.66%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 6.66667">
        <g id="Group">
          <path d={svgPaths.pe711c0} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-[12.5%] left-0 right-[54.17%] top-1/2" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.33333 6">
        <g id="Group">
          <path d={svgPaths.p24d71100} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[62.5%_18.76%_16.67%_60.41%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 3.33333">
        <g id="Group">
          <path d={svgPaths.p116c9100} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.21515 8.666">
        <g id="Group">
          <path d={svgPaths.p37512700} fill="var(--fill-0, #149D20)" id="Vector" />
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
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="profile 1">
      <Group1 />
      <Group2 />
      <Group3 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Profile />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">User Management</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame21 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame20 />
    </div>
  );
}

function FeedbackForm6() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation3 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm6 />
      </div>
    </div>
  );
}

function Checkbox6({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox7({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Frame22() {
  const [viewUserAccounts, setViewUserAccounts] = useState(false);
  const [viewRBAC, setViewRBAC] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox6 checked={viewUserAccounts} onClick={() => setViewUserAccounts(!viewUserAccounts)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “User Management User Accounts”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox7 checked={viewRBAC} onClick={() => setViewRBAC(!viewRBAC)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “User Management RBAC”</p>
        </div>
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame22 />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card5 />
      <Card6 />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14.2029">
        <g id="Layer 2">
          <path d={svgPaths.p22a2fc00} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p274b5f00} fill="var(--fill-0, #149D20)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative size-[16px]" data-name="settings 1">
      <Layer />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Settings />
        </div>
      </div>
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Settings</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame25 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame24 />
    </div>
  );
}

function FeedbackForm7() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation4 />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm7 />
      </div>
    </div>
  );
}

function Checkbox8({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Checkbox9({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && (
          <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none">
            <path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function Frame26() {
  const [viewSMTP, setViewSMTP] = useState(false);
  const [viewLanguageSettings, setViewLanguageSettings] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox8 checked={viewSMTP} onClick={() => setViewSMTP(!viewSMTP)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “SMTP Settings”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox9 checked={viewLanguageSettings} onClick={() => setViewLanguageSettings(!viewLanguageSettings)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Language Settings”</p>
        </div>
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame26 />
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card7 />
      <Card8 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[473px]">
      <Frame16 />
      <Frame17 />
      <Frame19 />
      <Frame23 />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 15.9997">
        <g id="data">
          <path d={svgPaths.p212f7080} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p6b70400} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p310b4c80} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.p3a094700} fill="var(--fill-0, #149D20)" id="Vector_4" />
          <path d={svgPaths.p235d9d00} fill="var(--fill-0, #149D20)" id="Vector_5" />
          <path d={svgPaths.p22178700} fill="var(--fill-0, #149D20)" id="Vector_6" />
          <path d={svgPaths.p67a1580} fill="var(--fill-0, #149D20)" id="Vector_7" />
          <path d={svgPaths.pc9fe900} fill="var(--fill-0, #149D20)" id="Vector_8" />
          <path d={svgPaths.p1d6f2680} fill="var(--fill-0, #149D20)" id="Vector_9" />
          <path d={svgPaths.p12a64370} fill="var(--fill-0, #149D20)" id="Vector_10" />
          <path d={svgPaths.p386c8680} fill="var(--fill-0, #149D20)" id="Vector_11" />
          <path d={svgPaths.p12c9c800} fill="var(--fill-0, #149D20)" id="Vector_12" />
          <path d={svgPaths.p3c5500} fill="var(--fill-0, #149D20)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-[14px]" data-name="database 1">
      <Layer1 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Database />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Data</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame30 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame29 />
    </div>
  );
}

function FeedbackForm8() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation5 />
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm8 />
      </div>
    </div>
  );
}

function Checkbox10({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox11({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox12({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox13({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox14({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox15({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox16({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox17({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Frame31() {
  const [viewDataSurveyResponses, setViewDataSurveyResponses] = useState(false);
  const [addDataSurveyResponses, setAddDataSurveyResponses] = useState(false);
  const [editDataSurveyResponses, setEditDataSurveyResponses] = useState(false);
  const [exportDataSurveyResponses, setExportDataSurveyResponses] = useState(false);
  const [viewDataSurveyBuilder, setViewDataSurveyBuilder] = useState(false);
  const [addDataSurveyBuilder, setAddDataSurveyBuilder] = useState(false);
  const [editDataSurveyBuilder, setEditDataSurveyBuilder] = useState(false);
  const [exportDataSurveyBuilder, setExportDataSurveyBuilder] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox10 checked={viewDataSurveyResponses} onClick={() => setViewDataSurveyResponses(!viewDataSurveyResponses)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox11 checked={addDataSurveyResponses} onClick={() => setAddDataSurveyResponses(!addDataSurveyResponses)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox12 checked={editDataSurveyResponses} onClick={() => setEditDataSurveyResponses(!editDataSurveyResponses)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox13 checked={exportDataSurveyResponses} onClick={() => setExportDataSurveyResponses(!exportDataSurveyResponses)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox14 checked={viewDataSurveyBuilder} onClick={() => setViewDataSurveyBuilder(!viewDataSurveyBuilder)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox15 checked={addDataSurveyBuilder} onClick={() => setAddDataSurveyBuilder(!addDataSurveyBuilder)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox16 checked={editDataSurveyBuilder} onClick={() => setEditDataSurveyBuilder(!editDataSurveyBuilder)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox17 checked={exportDataSurveyBuilder} onClick={() => setExportDataSurveyBuilder(!exportDataSurveyBuilder)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Data Survey Builder CSMS”</p>
        </div>
      </div>
    </div>
  );
}

function Card10() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame31 />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card9 />
      <Card10 />
    </div>
  );
}

function Xmlid16() {
  return (
    <div className="absolute inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_60_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, #149D20)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid38() {
  return (
    <div className="absolute contents inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_620_">
      <Xmlid16 />
    </div>
  );
}

function Xmlid14() {
  return (
    <div className="absolute inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_54_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
        <g id="XMLID_54_">
          <path d={svgPaths.p39e6d500} fill="var(--fill-0, #149D20)" id="XMLID_58_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid28() {
  return (
    <div className="absolute contents inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_609_">
      <Xmlid14 />
    </div>
  );
}

function Xmlid12() {
  return (
    <div className="absolute inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_48_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, #149D20)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid26() {
  return (
    <div className="absolute contents inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_607_">
      <Xmlid12 />
    </div>
  );
}

function Xmlid10() {
  return (
    <div className="absolute inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_42_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, #149D20)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid25() {
  return (
    <div className="absolute contents inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_606_">
      <Xmlid10 />
    </div>
  );
}

function Xmlid8() {
  return (
    <div className="absolute inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_36_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, #149D20)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid24() {
  return (
    <div className="absolute contents inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_605_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid6() {
  return (
    <div className="absolute inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_30_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, #149D20)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid23() {
  return (
    <div className="absolute contents inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_604_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_24_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, #149D20)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid21() {
  return (
    <div className="absolute contents inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_602_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, #149D20)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid27() {
  return (
    <div className="absolute contents inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid2 />
    </div>
  );
}

function Xmlid19() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_600_">
      <Xmlid38 />
      <Xmlid28 />
      <Xmlid26 />
      <Xmlid25 />
      <Xmlid24 />
      <Xmlid23 />
      <Xmlid21 />
      <Xmlid27 />
    </div>
  );
}

function Xmlid() {
  return (
    <div className="absolute inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_12_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, #149D20)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid29() {
  return (
    <div className="absolute contents inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_610_">
      <Xmlid />
    </div>
  );
}

function Xmlid18() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_599_">
      <Xmlid19 />
      <Xmlid29 />
    </div>
  );
}

function LightBulb() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="light-bulb 1">
      <Xmlid18 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <LightBulb />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Knowledge Base</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame34 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame33 />
    </div>
  );
}

function FeedbackForm9() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation6 />
      </div>
    </div>
  );
}

function Card11() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm9 />
      </div>
    </div>
  );
}

function Checkbox18({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox19({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox20({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox21({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox22({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox23({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox24({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Frame35() {
  const [viewKnowledgebaseView, setViewKnowledgebaseView] = useState(false);
  const [addKnowledgebaseView, setAddKnowledgebaseView] = useState(false);
  const [editKnowledgebaseView, setEditKnowledgebaseView] = useState(false);
  const [exportKnowledgebaseView, setExportKnowledgebaseView] = useState(false);
  const [deleteKnowledgebaseView, setDeleteKnowledgebaseView] = useState(false);
  const [viewContentManagement, setViewContentManagement] = useState(false);
  const [viewFAQManagement, setViewFAQManagement] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox18 checked={viewKnowledgebaseView} onClick={() => setViewKnowledgebaseView(!viewKnowledgebaseView)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox19 checked={addKnowledgebaseView} onClick={() => setAddKnowledgebaseView(!addKnowledgebaseView)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox20 checked={editKnowledgebaseView} onClick={() => setEditKnowledgebaseView(!editKnowledgebaseView)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox21 checked={exportKnowledgebaseView} onClick={() => setExportKnowledgebaseView(!exportKnowledgebaseView)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox22 checked={deleteKnowledgebaseView} onClick={() => setDeleteKnowledgebaseView(!deleteKnowledgebaseView)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Delete from “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox23 checked={viewContentManagement} onClick={() => setViewContentManagement(!viewContentManagement)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Knowledgebase Content Management”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox24 checked={viewFAQManagement} onClick={() => setViewFAQManagement(!viewFAQManagement)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Knowledgebase FAQ Management”</p>
        </div>
      </div>
    </div>
  );
}

function Card12() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame35 />
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card11 />
      <Card12 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[473px]">
      <Frame28 />
      <Frame32 />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_164_502)" id="file 1">
          <path d={svgPaths.p34fb0680} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p27489a00} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p2a2200f8} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.p26931500} fill="var(--fill-0, #149D20)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_164_502">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <File />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Reports</p>
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame39 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame38 />
    </div>
  );
}

function FeedbackForm10() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation7 />
      </div>
    </div>
  );
}

function Card13() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm10 />
      </div>
    </div>
  );
}

function Checkbox25({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox26({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox27({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox28({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox29({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button 
        onClick={onClick} 
        className={`block cursor-pointer relative rounded-[4px] shrink-0 size-[16px] transition-colors ${checked ? 'bg-[#149d20]' : 'bg-white'}`} 
        data-name="Check > Box"
      >
        <div aria-hidden="true" className={`absolute border ${checked ? 'border-[#149d20]' : 'border-[#c3c4c6]'} border-solid inset-0 pointer-events-none rounded-[4px]`} />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox30({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox31({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox32({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox33({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox34({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Frame40() {
  const [viewReportsCSMS, setViewReportsCSMS] = useState(false);
  const [addReportsCSMS, setAddReportsCSMS] = useState(false);
  const [editReportsCSMS, setEditReportsCSMS] = useState(false);
  const [exportReportsCSMS, setExportReportsCSMS] = useState(false);
  const [deleteReportsCSMS, setDeleteReportsCSMS] = useState(false);
  const [viewReportsFeedback, setViewReportsFeedback] = useState(false);
  const [addReportsFeedback, setAddReportsFeedback] = useState(false);
  const [editReportsFeedback, setEditReportsFeedback] = useState(false);
  const [exportReportsFeedback, setExportReportsFeedback] = useState(false);
  const [deleteReportsFeedback, setDeleteReportsFeedback] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox25 checked={viewReportsCSMS} onClick={() => setViewReportsCSMS(!viewReportsCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox26 checked={addReportsCSMS} onClick={() => setAddReportsCSMS(!addReportsCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox27 checked={editReportsCSMS} onClick={() => setEditReportsCSMS(!editReportsCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox28 checked={exportReportsCSMS} onClick={() => setExportReportsCSMS(!exportReportsCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox29 checked={deleteReportsCSMS} onClick={() => setDeleteReportsCSMS(!deleteReportsCSMS)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Delete data from “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox30 checked={viewReportsFeedback} onClick={() => setViewReportsFeedback(!viewReportsFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox31 checked={addReportsFeedback} onClick={() => setAddReportsFeedback(!addReportsFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox32 checked={editReportsFeedback} onClick={() => setEditReportsFeedback(!editReportsFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox33 checked={exportReportsFeedback} onClick={() => setExportReportsFeedback(!exportReportsFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox34 checked={deleteReportsFeedback} onClick={() => setDeleteReportsFeedback(!deleteReportsFeedback)} />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Delete from “Reports Feedback Form”</p>
        </div>
      </div>
    </div>
  );
}

function Card14() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <Frame40 />
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card13 />
      <Card14 />
    </div>
  );
}

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="audit-report 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_164_541)" id="audit-report 1">
          <path d={svgPaths.p21d10580} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_164_541">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <AuditReport />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Audit Trail</p>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame43 />
      <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
            <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #A8B0BA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PersonalInformation8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame42 />
    </div>
  );
}

function FeedbackForm11() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation8 />
      </div>
    </div>
  );
}

function Card15() {
  return (
    <div className="bg-[#f3f3f6] relative rounded-tl-[14px] rounded-tr-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[20px] relative w-full">
        <FeedbackForm11 />
      </div>
    </div>
  );
}

function Checkbox35({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox36({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Checkbox37({ checked = false, onClick }: { checked?: boolean; onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button onClick={onClick} className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
        {checked && <svg className="absolute inset-0 pointer-events-none" viewBox="0 0 16 16" fill="none"><path d="M13 4L6 11L3 8" stroke="#149d20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>
    </div>
  );
}

function Frame44() {
  const [viewLoginHistory, setViewLoginHistory] = useState(false);
  const [viewActivityLogs, setViewActivityLogs] = useState(false);
  const [exportActivityLogs, setExportActivityLogs] = useState(false);

  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox35 checked={viewLoginHistory} onClick={() => setViewLoginHistory(!viewLoginHistory)} />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Audit Trail Login History”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox36 checked={viewActivityLogs} onClick={() => setViewActivityLogs(!viewActivityLogs)} />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Audit Trail Activity Logs”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox37 checked={exportActivityLogs} onClick={() => setExportActivityLogs(!exportActivityLogs)} />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Audit Trail Activity Logs”</p>
      </div>
    </div>
  );
}

function PersonalInformation9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame44 />
    </div>
  );
}

function FeedbackForm12() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation9 />
      </div>
    </div>
  );
}

function Card16() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start px-[20px] py-[12px] relative w-full">
        <FeedbackForm12 />
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card15 />
      <Card16 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[473px]">
      <Frame37 />
      <Frame41 />
    </div>
  );
}

function Frame15({ checkboxStates = {}, onCheckboxToggle }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void }) {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <Frame12 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} />
      <Frame27 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} />
      <Frame36 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} />
    </div>
  );
}

function Frame9({ checkboxStates = {}, onCheckboxToggle }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-[4px] relative w-full">
          <Frame15 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} />
        </div>
      </div>
    </div>
  );
}

function Frame2({ checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container4 />
      <Container5 username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} />
      <Container8 address={address} onAddressChange={onAddressChange} />
      <Container11 address={address} onAddressChange={onAddressChange} />
      <Frame9 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} />
    </div>
  );
}

function Frame1({ checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame2 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
    </div>
  );
}

function FeedbackForm2({ checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">MODIFY ROLES</p>
        <Frame1 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
      </div>
    </div>
  );
}

function Card({ checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
      </div>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px]" data-name="Button">
      <div onClick={onClick} className="absolute border border-[#149d20] border-solid inset-0 rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px] whitespace-nowrap">Back</p>
    </div>
  );
}

function Button2({ onClick }: { onClick?: () => void }) {
  return (
    <div onClick={onClick} className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px] whitespace-nowrap">Save</p>
    </div>
  );
}

function Frame3({ onBackClick, onSaveClick }: { onBackClick?: () => void; onSaveClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button1 onClick={onBackClick} />
      <Button2 onClick={onSaveClick} />
    </div>
  );
}

function Frame7({ onUserAccountsClick, onBackClick, onSaveClick, checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { onUserAccountsClick?: () => void; onBackClick?: () => void; onSaveClick?: () => void; checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame5 onUserAccountsClick={onUserAccountsClick} />
      <Card checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
      <Frame3 onBackClick={onBackClick} onSaveClick={onSaveClick} />
    </div>
  );
}

function FeedbackForm1({ onBackClick, onUserAccountsClick, onBackToEditClick, onSaveClick, checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { onBackClick?: () => void; onUserAccountsClick?: () => void; onBackToEditClick?: () => void; onSaveClick?: () => void; checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
      <Frame7 onUserAccountsClick={onUserAccountsClick} onBackClick={onBackToEditClick} onSaveClick={onSaveClick} checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
    </div>
  );
}

function FeedbackForm({ onBackClick, onUserAccountsClick, onBackToEditClick, onSaveClick, checkboxStates = {}, onCheckboxToggle, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { onBackClick?: () => void; onUserAccountsClick?: () => void; onBackToEditClick?: () => void; onSaveClick?: () => void; checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[357px] top-[39.91px] w-[1523px]" data-name="FeedbackForm">
      <FeedbackForm1 onBackClick={onBackClick} onUserAccountsClick={onUserAccountsClick} onBackToEditClick={onBackToEditClick} onSaveClick={onSaveClick} checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center relative shrink-0 mx-auto" data-name="Logo">
        <div className="h-[48px] relative shrink-0 w-[85.333px]" data-name="DENR CSS LOGO WHITE 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogoWhite1} />
        </div>
        <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[18px] text-center text-white tracking-[0.72px] whitespace-nowrap whitespace-pre">
          <p className="mb-0">DENR CLIENT</p>
          <p className="mb-0">SATISFACTION</p>
          <p className="mb-0">{`MEASUREMENT `}</p>
          <p>SURVEY</p>
        </div>
      </div>
    </div>
  );
}

function User1() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="user (2) 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="user (2) 1">
          <path d={svgPaths.p14ad9800} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <User1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">my Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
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

function Group6() {
  return (
    <div className="absolute inset-[13%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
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

function Dashboard1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="dashboard (1) 1">
      <Group6 />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Dashboard1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Dashboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 />
    </div>
  );
}

function NavBase2() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 />
      </div>
    </div>
  );
}

function NavPpd1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase2 />
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 24.9995">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p15ce0e80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1562d80} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p26598a00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p227c6500} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p311b51f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p3cda7500} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p38325480} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p2e1eaf00} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p1b486a80} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p2c632280} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p37509500} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p2930c280} fill="var(--fill-0, white)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database1() {
  return (
    <div className="h-[25px] overflow-clip relative shrink-0 w-[22.058px]" data-name="database 1">
      <Layer2 />
    </div>
  );
}

function InputPrefix2() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Database1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase2 />
    </div>
  );
}

function NavBase4() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 />
      </div>
    </div>
  );
}

function NavPamd() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 />
    </div>
  );
}

function File1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_153_2772)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_153_2772">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix3() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <File1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Reports</p>
          </div>
          <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <div className="h-[5px] relative w-[10px]" data-name="Vector">
                <div className="absolute inset-[-20%_-10%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                    <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase3 />
    </div>
  );
}

function NavBase6() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase7 />
      </div>
    </div>
  );
}

function NavPpd2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 />
    </div>
  );
}

function Xmlid17() {
  return (
    <div className="absolute inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_60_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, white)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid39() {
  return (
    <div className="absolute contents inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_620_">
      <Xmlid17 />
    </div>
  );
}

function Xmlid15() {
  return (
    <div className="absolute inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_54_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
        <g id="XMLID_54_">
          <path d={svgPaths.p39e6d500} fill="var(--fill-0, white)" id="XMLID_58_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid30() {
  return (
    <div className="absolute contents inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_609_">
      <Xmlid15 />
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_48_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, white)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid31() {
  return (
    <div className="absolute contents inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_607_">
      <Xmlid13 />
    </div>
  );
}

function Xmlid11() {
  return (
    <div className="absolute inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_42_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, white)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid32() {
  return (
    <div className="absolute contents inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_606_">
      <Xmlid11 />
    </div>
  );
}

function Xmlid9() {
  return (
    <div className="absolute inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_36_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, white)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid33() {
  return (
    <div className="absolute contents inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_605_">
      <Xmlid9 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_30_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, white)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid34() {
  return (
    <div className="absolute contents inset-[19.03%_17.59%_68.55%_69.98%]" data-name="XMLID_604_">
      <Xmlid7 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_24_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, white)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid35() {
  return (
    <div className="absolute contents inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_602_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, white)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid36() {
  return (
    <div className="absolute contents inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid22() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_600_">
      <Xmlid39 />
      <Xmlid30 />
      <Xmlid31 />
      <Xmlid32 />
      <Xmlid33 />
      <Xmlid34 />
      <Xmlid35 />
      <Xmlid36 />
    </div>
  );
}

function Xmlid1() {
  return (
    <div className="absolute inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_12_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, white)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid37() {
  return (
    <div className="absolute contents inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_610_">
      <Xmlid1 />
    </div>
  );
}

function Xmlid20() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_599_">
      <Xmlid22 />
      <Xmlid37 />
    </div>
  );
}

function LightBulb1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="light-bulb 1">
      <Xmlid20 />
    </div>
  );
}

function InputPrefix4() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <LightBulb1 />
        </div>
      </div>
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
            <p className="leading-none">Knowledge Base</p>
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
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function AuditReport1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_156_1359)" id="audit-report 1">
          <path d={svgPaths.p3c52d7f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_156_1359">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <AuditReport1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Audit Trail</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase5 />
    </div>
  );
}

function NavBase10() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase11 />
      </div>
    </div>
  );
}

function NavPpd4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.66%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
        <g id="Group">
          <path d={svgPaths.p17f0580} fill="var(--fill-0, #165575)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute bottom-[12.5%] left-0 right-[54.17%] top-1/2" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 7.5">
        <g id="Group">
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, #165575)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[62.5%_18.76%_16.67%_60.41%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.16667 4.16667">
        <g id="Group">
          <path d={svgPaths.pf3d6500} fill="var(--fill-0, #165575)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2689 10.8325">
        <g id="Group">
          <path d={svgPaths.p3bf0acf0} fill="var(--fill-0, #165575)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <Group10 />
      <Group11 />
    </div>
  );
}

function Profile1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="profile 1">
      <Group7 />
      <Group8 />
      <Group9 />
    </div>
  );
}

function InputPrefix6() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Profile1 />
        </div>
      </div>
    </div>
  );
}

function SelectBase6() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 />
    </div>
  );
}

function NavBase12() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase13 />
      </div>
    </div>
  );
}

function NavPpd5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 />
    </div>
  );
}

function Layer3() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
        <g id="Layer 2">
          <path d={svgPaths.p1fb61e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p20a7c800} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings1() {
  return (
    <div className="overflow-clip relative size-[20px]" data-name="settings 1">
      <Layer3 />
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <Settings1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectBase7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 />
    </div>
  );
}

function NavBase14() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase15 />
      </div>
    </div>
  );
}

function NavPpd6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPpd1 />
      <NavPamd />
      <NavPpd2 />
      <NavPpd3 />
      <NavPpd4 />
      <NavPpd5 />
      <NavPpd6 />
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
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[12px] text-white w-[162.754px]">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function NavSide() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation />
      <Frame />
    </div>
  );
}

export default function UserManagement({ onBackClick, onUserAccountsClick, onBackToEditClick, onSaveClick, checkboxStates = {}, onCheckboxToggle = () => {}, username, onUsernameChange, email, onEmailChange, address, onAddressChange }: { onBackClick?: () => void; onUserAccountsClick?: () => void; onBackToEditClick?: () => void; onSaveClick?: () => void; checkboxStates?: Record<string, boolean>; onCheckboxToggle?: (id: string) => void; username?: string; onUsernameChange?: (value: string) => void; email?: string; onEmailChange?: (value: string) => void; address?: string; onAddressChange?: (value: string) => void }) {
  const [showModal, setShowModal] = useState(false);

  const handleBackClick = () => {
    console.log('Back button clicked, showing modal');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    console.log('Closing modal');
    setShowModal(false);
  };

  const handleContinue = () => {
    console.log('Continue clicked - navigating to Roles and Permissions page');
    setShowModal(false);
    if (onBackClick) {
      onBackClick();
    }
  };

  return (
    <CheckboxContext.Provider value={{ checkboxStates, onCheckboxToggle }}>
      <div className="bg-[#f9fafb] relative size-full" data-name="User Management">
        <FeedbackForm onBackClick={onBackClick} onUserAccountsClick={onUserAccountsClick} onBackToEditClick={handleBackClick} onSaveClick={onSaveClick} checkboxStates={checkboxStates} onCheckboxToggle={onCheckboxToggle} username={username} onUsernameChange={onUsernameChange} email={email} onEmailChange={onEmailChange} address={address} onAddressChange={onAddressChange} />
        <div className="absolute bottom-0 h-[1267.37px] left-0 pointer-events-none top-[0.63px]">
          <NavSide />
        </div>
        
        {/* Modal Overlay */}
        {showModal && (
          <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseModal();
              }
            }}
          >
            <div className="w-[600px]">
              <Modal onClose={handleCloseModal} onContinue={handleContinue} />
            </div>
          </div>
        )}
      </div>
    </CheckboxContext.Provider>
  );
}