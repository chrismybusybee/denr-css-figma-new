import { useState } from "react";
import svgPaths from "./svg-oijmvg1hxp";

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

function Frame4({ onClick }: { onClick?: () => void }) {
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

function Frame2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">{`Roles & Permissions`}</p>
      </div>
    </div>
  );
}

function Frame3({ onUserAccountsClick }: { onUserAccountsClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame4 onClick={onUserAccountsClick} />
      <Frame2 />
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

function Input1() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 />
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

function Input2() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container7() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Container7 />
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

function Container8() {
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

function Input5() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container4 />
      <Container5 />
      <Container8 />
      <Container11 />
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

function Frame9() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <User />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">My Profile</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame9 />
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
      <Frame8 />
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

function Checkbox() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame6() {
  const [viewProfileChecked, setViewProfileChecked] = useState(false);
  const [editProfileChecked, setEditProfileChecked] = useState(false);

  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
          <button 
            className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
            data-name="Check > Box"
            onClick={() => setViewProfileChecked(!viewProfileChecked)}
          >
            <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
            {viewProfileChecked && (
              <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “My Profile”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
          <button 
            className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
            data-name="Check > Box"
            onClick={() => setEditProfileChecked(!editProfileChecked)}
          >
            <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
            {editProfileChecked && (
              <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “My Profile”</p>
      </div>
    </div>
  );
}

function PersonalInformation1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame6 />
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

function Frame14() {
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

function Frame12() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Dashboard />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Dashboard</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame12 />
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
      <Frame11 />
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

function Checkbox2() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox4() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox5() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame16() {
  const [viewDashboardCSMSChecked, setViewDashboardCSMSChecked] = useState(false);
  const [exportDashboardCSMSChecked, setExportDashboardCSMSChecked] = useState(false);
  const [viewDashboardFeedbackChecked, setViewDashboardFeedbackChecked] = useState(false);
  const [exportDashboardFeedbackChecked, setExportDashboardFeedbackChecked] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewDashboardCSMSChecked(!viewDashboardCSMSChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewDashboardCSMSChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Dashboard CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setExportDashboardCSMSChecked(!exportDashboardCSMSChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {exportDashboardCSMSChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Dashboard CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewDashboardFeedbackChecked(!viewDashboardFeedbackChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewDashboardFeedbackChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Dashboard Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setExportDashboardFeedbackChecked(!exportDashboardFeedbackChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {exportDashboardFeedbackChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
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
        <Frame16 />
      </div>
    </div>
  );
}

function Frame15() {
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

function Frame19() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Profile />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">User Management</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame19 />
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
      <Frame18 />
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

function Checkbox6() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox7() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame20() {
  const [viewUserAccountsChecked, setViewUserAccountsChecked] = useState(false);
  const [viewRBACChecked, setViewRBACChecked] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewUserAccountsChecked(!viewUserAccountsChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewUserAccountsChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “User Management User Accounts”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewRBACChecked(!viewRBACChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewRBACChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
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
        <Frame20 />
      </div>
    </div>
  );
}

function Frame17() {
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

function Frame23() {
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

function Frame22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame23 />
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
      <Frame22 />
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

function Checkbox8() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox9() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame24() {
  const [viewSMTPChecked, setViewSMTPChecked] = useState(false);
  const [viewLanguageChecked, setViewLanguageChecked] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewSMTPChecked(!viewSMTPChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewSMTPChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “SMTP Settings”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewLanguageChecked(!viewLanguageChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewLanguageChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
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
        <Frame24 />
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card7 />
      <Card8 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[473px]">
      <Frame14 />
      <Frame15 />
      <Frame17 />
      <Frame21 />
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

function Frame28() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <Database />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Data</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame28 />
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
      <Frame27 />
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

function Checkbox10() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox11() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox12() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox13() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox14() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox15() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox16() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox17() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame29() {
  const [viewDataSurveyResponsesChecked, setViewDataSurveyResponsesChecked] = useState(false);
  const [addDataSurveyResponsesChecked, setAddDataSurveyResponsesChecked] = useState(false);
  const [editDataSurveyResponsesChecked, setEditDataSurveyResponsesChecked] = useState(false);
  const [exportDataSurveyResponsesChecked, setExportDataSurveyResponsesChecked] = useState(false);
  const [viewDataSurveyBuilderChecked, setViewDataSurveyBuilderChecked] = useState(false);
  const [addDataSurveyBuilderChecked, setAddDataSurveyBuilderChecked] = useState(false);
  const [editDataSurveyBuilderChecked, setEditDataSurveyBuilderChecked] = useState(false);
  const [exportDataSurveyBuilderChecked, setExportDataSurveyBuilderChecked] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewDataSurveyResponsesChecked(!viewDataSurveyResponsesChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewDataSurveyResponsesChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setAddDataSurveyResponsesChecked(!addDataSurveyResponsesChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {addDataSurveyResponsesChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setEditDataSurveyResponsesChecked(!editDataSurveyResponsesChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {editDataSurveyResponsesChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setExportDataSurveyResponsesChecked(!exportDataSurveyResponsesChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {exportDataSurveyResponsesChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Data Survey Responses CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewDataSurveyBuilderChecked(!viewDataSurveyBuilderChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewDataSurveyBuilderChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setAddDataSurveyBuilderChecked(!addDataSurveyBuilderChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {addDataSurveyBuilderChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setEditDataSurveyBuilderChecked(!editDataSurveyBuilderChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {editDataSurveyBuilderChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Data Survey Builder CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setExportDataSurveyBuilderChecked(!exportDataSurveyBuilderChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {exportDataSurveyBuilderChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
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
        <Frame29 />
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card9 />
      <Card10 />
    </div>
  );
}

function Xmlid8() {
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

function Xmlid19() {
  return (
    <div className="absolute contents inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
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

function Xmlid17() {
  return (
    <div className="absolute contents inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_609_">
      <Xmlid7 />
    </div>
  );
}

function Xmlid6() {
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, #149D20)" id="XMLID_46_" />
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
    <div className="absolute inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_36_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, #149D20)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute contents inset-[71.46%_69.99%_16.12%_17.58%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, #149D20)" id="XMLID_28_" />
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
    <div className="absolute inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, #149D20)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid16() {
  return (
    <div className="absolute contents inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid1 />
    </div>
  );
}

function Xmlid10() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_600_">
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, #149D20)" id="XMLID_16_" />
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
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_599_">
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

function Frame32() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <LightBulb />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Knowledge Base</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame32 />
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
      <Frame31 />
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

function Checkbox18() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox19() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox20() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox21() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox22() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox23() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox24() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame33() {
  const [viewKnowledgebaseViewChecked, setViewKnowledgebaseViewChecked] = useState(false);
  const [addKnowledgebaseViewChecked, setAddKnowledgebaseViewChecked] = useState(false);
  const [editKnowledgebaseViewChecked, setEditKnowledgebaseViewChecked] = useState(false);
  const [exportKnowledgebaseViewChecked, setExportKnowledgebaseViewChecked] = useState(false);
  const [deleteKnowledgebaseViewChecked, setDeleteKnowledgebaseViewChecked] = useState(false);
  const [viewKnowledgebaseContentChecked, setViewKnowledgebaseContentChecked] = useState(false);
  const [viewKnowledgebaseFAQChecked, setViewKnowledgebaseFAQChecked] = useState(false);

  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewKnowledgebaseViewChecked(!viewKnowledgebaseViewChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewKnowledgebaseViewChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setAddKnowledgebaseViewChecked(!addKnowledgebaseViewChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {addKnowledgebaseViewChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setEditKnowledgebaseViewChecked(!editKnowledgebaseViewChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {editKnowledgebaseViewChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setExportKnowledgebaseViewChecked(!exportKnowledgebaseViewChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {exportKnowledgebaseViewChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setDeleteKnowledgebaseViewChecked(!deleteKnowledgebaseViewChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {deleteKnowledgebaseViewChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Delete from “Knowledgebase View”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewKnowledgebaseContentChecked(!viewKnowledgebaseContentChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewKnowledgebaseContentChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Knowledgebase Content Management”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
            <button 
              className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" 
              data-name="Check > Box"
              onClick={() => setViewKnowledgebaseFAQChecked(!viewKnowledgebaseFAQChecked)}
            >
              <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
              {viewKnowledgebaseFAQChecked && (
                <svg className="absolute inset-[2px]" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#149D20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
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
        <Frame33 />
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card11 />
      <Card12 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[473px]">
      <Frame26 />
      <Frame30 />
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

function Frame37() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <File />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Reports</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame37 />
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
      <Frame36 />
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

function Checkbox25() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox26() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox27() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox28() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox29() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox30() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox31() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox32() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox33() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox34() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame38() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox25 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox26 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox27 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox28 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox29 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Delete data from “Reports CSMS”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox30 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox31 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Add data from “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox32 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Edit “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox33 />
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Reports Feedback Form”</p>
        </div>
        <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
          <Checkbox34 />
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
        <Frame38 />
      </div>
    </div>
  );
}

function Frame35() {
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

function Frame41() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-[258.5px]">
      <AuditReport />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">Audit Trail</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame41 />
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
      <Frame40 />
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

function Checkbox35() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox36() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Checkbox37() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <button className="bg-white block cursor-pointer relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
        <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </button>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox35 />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Audit Trail Login History”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox36 />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">View “Audit Trail Activity Logs”</p>
      </div>
      <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full" data-name="Check > Options">
        <Checkbox37 />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px] whitespace-nowrap">Export “Audit Trail Activity Logs”</p>
      </div>
    </div>
  );
}

function PersonalInformation9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <Frame42 />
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

function Frame39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Card15 />
      <Card16 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[473px]">
      <Frame35 />
      <Frame39 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0">
      <Frame10 />
      <Frame25 />
      <Frame34 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-[4px] relative w-full">
          <Frame13 />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Frame1 />
      <Frame7 />
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">ROLES</p>
        <Frame />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[#1fa250] h-[40px] relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full cursor-pointer" 
      data-name="Button"
      onClick={onClick}
    >
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%+0.5px)] not-italic text-[14px] text-center text-white top-[8.8px] whitespace-nowrap">Edit</p>
    </div>
  );
}

function Frame5({ onUserAccountsClick, onEditClick }: { onUserAccountsClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame3 onUserAccountsClick={onUserAccountsClick} />
      <Card />
      <Button1 onClick={onEditClick} />
    </div>
  );
}

function FeedbackForm1({ onUserAccountsClick, onBackClick, onEditClick }: { onUserAccountsClick?: () => void; onBackClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
      <Frame5 onUserAccountsClick={onUserAccountsClick} onEditClick={onEditClick} />
    </div>
  );
}

export default function FeedbackForm({ onUserAccountsClick, onBackClick, onEditClick }: { onUserAccountsClick?: () => void; onBackClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="FeedbackForm">
      <FeedbackForm1 onUserAccountsClick={onUserAccountsClick} onBackClick={onBackClick} onEditClick={onEditClick} />
    </div>
  );
}