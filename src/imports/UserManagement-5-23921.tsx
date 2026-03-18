import svgPaths from "./svg-yo49qu0k4l";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import NewLogo from "./Logo";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pc38d9c0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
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
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]">Back</p>
    </div>
  );
}

function Container({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackClick} />
    </div>
  );
}

function Frame6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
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
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Role</p>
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

function Container1() {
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
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Username</p>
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

function Container3() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Email Address</p>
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

function Container4() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 />
    </div>
  );
}

function Container2() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Region</p>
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

function Container6() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Office</p>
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

function Container7() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Data Encoder Address</p>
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

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 />
    </div>
  );
}

function CheckBox() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox />
    </div>
  );
}

function CheckOptions() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[1] self-start shrink-0" data-name="Check > Options">
      <Checkbox />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “My Profile”</p>
    </div>
  );
}

function CheckBox1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox1 />
    </div>
  );
}

function CheckOptions1() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[2] self-start shrink-0" data-name="Check > Options">
      <Checkbox1 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “My Profile”</p>
    </div>
  );
}

function CheckBox2() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox2() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox2 />
    </div>
  );
}

function CheckOptions2() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[7] self-start shrink-0" data-name="Check > Options">
      <Checkbox2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Data Survey Responses CSMS”</p>
    </div>
  );
}

function CheckBox3() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox3 />
    </div>
  );
}

function CheckOptions3() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[8] self-start shrink-0" data-name="Check > Options">
      <Checkbox3 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Add data from “Data Survey Responses CSMS”</p>
    </div>
  );
}

function CheckBox4() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox4() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox4 />
    </div>
  );
}

function CheckOptions4() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[9] self-start shrink-0" data-name="Check > Options">
      <Checkbox4 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “Data Survey Responses CSMS”</p>
    </div>
  );
}

function CheckBox5() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox5() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox5 />
    </div>
  );
}

function CheckOptions5() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[6] self-start shrink-0" data-name="Check > Options">
      <Checkbox5 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Data Survey Responses CSMS”</p>
    </div>
  );
}

function CheckBox6() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox6() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox6 />
    </div>
  );
}

function CheckOptions6() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[1] self-start shrink-0" data-name="Check > Options">
      <Checkbox6 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Reports CSMS”</p>
    </div>
  );
}

function CheckBox7() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox7() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox7 />
    </div>
  );
}

function CheckOptions7() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[2] self-start shrink-0" data-name="Check > Options">
      <Checkbox7 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Add data from “Reports CSMS”</p>
    </div>
  );
}

function CheckBox8() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox8() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox8 />
    </div>
  );
}

function CheckOptions8() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[3] self-start shrink-0" data-name="Check > Options">
      <Checkbox8 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “Reports CSMS”</p>
    </div>
  );
}

function CheckBox9() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox9() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox9 />
    </div>
  );
}

function CheckOptions9() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[4] self-start shrink-0" data-name="Check > Options">
      <Checkbox9 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Reports CSMS”</p>
    </div>
  );
}

function CheckBox10() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox10() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox10 />
    </div>
  );
}

function CheckOptions10() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[5] self-start shrink-0" data-name="Check > Options">
      <Checkbox10 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Delete data from “Reports CSMS”</p>
    </div>
  );
}

function CheckBox11() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox11() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox11 />
    </div>
  );
}

function CheckOptions11() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[2] self-start shrink-0" data-name="Check > Options">
      <Checkbox11 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Knowledgebase View”</p>
    </div>
  );
}

function CheckBox12() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox12() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox12 />
    </div>
  );
}

function CheckOptions12() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[10] self-start shrink-0" data-name="Check > Options">
      <Checkbox12 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Data Survey Responses CSMS”</p>
    </div>
  );
}

function CheckBox13() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox13() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox13 />
    </div>
  );
}

function CheckOptions13() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[1] self-start shrink-0" data-name="Check > Options">
      <Checkbox13 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “Knowledgebase View”</p>
    </div>
  );
}

function CheckBox14() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox14() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox14 />
    </div>
  );
}

function CheckOptions14() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[3] self-start shrink-0" data-name="Check > Options">
      <Checkbox14 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Dashboard CSMS”</p>
    </div>
  );
}

function CheckBox15() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox15() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox15 />
    </div>
  );
}

function CheckOptions15() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[4] self-start shrink-0" data-name="Check > Options">
      <Checkbox15 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Dashboard CSMS”</p>
    </div>
  );
}

function CheckBox16() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox16() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox16 />
    </div>
  );
}

function CheckOptions16() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[5] self-start shrink-0" data-name="Check > Options">
      <Checkbox16 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Dashboard Feedback Form”</p>
    </div>
  );
}

function CheckBox17() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox17() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox17 />
    </div>
  );
}

function CheckOptions17() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[6] self-start shrink-0" data-name="Check > Options">
      <Checkbox17 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Dashboard Feedback Form”</p>
    </div>
  );
}

function CheckBox18() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox18() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox18 />
    </div>
  );
}

function CheckOptions18() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[11] self-start shrink-0" data-name="Check > Options">
      <Checkbox18 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Data Survey Builder CSMS”</p>
    </div>
  );
}

function CheckBox19() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox19() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox19 />
    </div>
  );
}

function CheckOptions19() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[12] self-start shrink-0" data-name="Check > Options">
      <Checkbox19 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Add data from “Data Survey Builder CSMS”</p>
    </div>
  );
}

function CheckBox20() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox20() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox20 />
    </div>
  );
}

function CheckOptions20() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[13] self-start shrink-0" data-name="Check > Options">
      <Checkbox20 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “Data Survey Builder CSMS”</p>
    </div>
  );
}

function CheckBox21() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox21() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox21 />
    </div>
  );
}

function CheckOptions21() {
  return (
    <div className="col-[1] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[14] self-start shrink-0" data-name="Check > Options">
      <Checkbox21 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Data Survey Builder CSMS”</p>
    </div>
  );
}

function CheckBox22() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox22() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox22 />
    </div>
  );
}

function CheckOptions22() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[7] self-start shrink-0" data-name="Check > Options">
      <Checkbox22 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Add data from “Reports Feedback Form”</p>
    </div>
  );
}

function CheckBox23() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox23() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox23 />
    </div>
  );
}

function CheckOptions23() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[8] self-start shrink-0" data-name="Check > Options">
      <Checkbox23 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Edit “Reports Feedback Form”</p>
    </div>
  );
}

function CheckBox24() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox24() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox24 />
    </div>
  );
}

function CheckOptions24() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[9] self-start shrink-0" data-name="Check > Options">
      <Checkbox24 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Reports Feedback Form”</p>
    </div>
  );
}

function CheckBox25() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox25() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox25 />
    </div>
  );
}

function CheckOptions25() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[10] self-start shrink-0" data-name="Check > Options">
      <Checkbox25 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Delete from “Reports Feedback Form”</p>
    </div>
  );
}

function CheckBox26() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox26() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox26 />
    </div>
  );
}

function CheckOptions26() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[11] self-start shrink-0" data-name="Check > Options">
      <Checkbox26 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “User Management User Accounts”</p>
    </div>
  );
}

function CheckBox27() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox27() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox27 />
    </div>
  );
}

function CheckOptions27() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[12] self-start shrink-0" data-name="Check > Options">
      <Checkbox27 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “User Management RBAC”</p>
    </div>
  );
}

function CheckBox28() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox28() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox28 />
    </div>
  );
}

function CheckOptions28() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[13] self-start shrink-0" data-name="Check > Options">
      <Checkbox28 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Knowledgebase View”</p>
    </div>
  );
}

function CheckBox29() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox29() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox29 />
    </div>
  );
}

function CheckOptions29() {
  return (
    <div className="col-[2] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[14] self-start shrink-0" data-name="Check > Options">
      <Checkbox29 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Add “Knowledgebase View”</p>
    </div>
  );
}

function CheckBox30() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox30() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox30 />
    </div>
  );
}

function CheckOptions30() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[3] self-start shrink-0" data-name="Check > Options">
      <Checkbox30 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Delete from “Knowledgebase View”</p>
    </div>
  );
}

function CheckBox31() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox31() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox31 />
    </div>
  );
}

function CheckOptions31() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[4] self-start shrink-0" data-name="Check > Options">
      <Checkbox31 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Knowledgebase Content Management”</p>
    </div>
  );
}

function CheckBox32() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox32() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox32 />
    </div>
  );
}

function CheckOptions32() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[5] self-start shrink-0" data-name="Check > Options">
      <Checkbox32 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Knowledgebase FAQ Management”</p>
    </div>
  );
}

function CheckBox33() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox33() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox33 />
    </div>
  );
}

function CheckOptions33() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[6] self-start shrink-0" data-name="Check > Options">
      <Checkbox33 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “SMTP Settings”</p>
    </div>
  );
}

function CheckBox34() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox34() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox34 />
    </div>
  );
}

function CheckOptions34() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[7] self-start shrink-0" data-name="Check > Options">
      <Checkbox34 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Language Settings”</p>
    </div>
  );
}

function CheckBox35() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox35() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox35 />
    </div>
  );
}

function CheckOptions35() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[8] self-start shrink-0" data-name="Check > Options">
      <Checkbox35 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Audit Trail Login History”</p>
    </div>
  );
}

function CheckBox36() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox36() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox36 />
    </div>
  );
}

function CheckOptions36() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[9] self-start shrink-0" data-name="Check > Options">
      <Checkbox36 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">View “Audit Trail Activity Logs”</p>
    </div>
  );
}

function CheckBox37() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 size-[16px]" data-name="Check > Box">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Checkbox37() {
  return (
    <div className="content-stretch flex items-center py-[2.4px] relative shrink-0" data-name="Checkbox">
      <CheckBox37 />
    </div>
  );
}

function CheckOptions37() {
  return (
    <div className="col-[3] content-stretch flex gap-[10px] items-start justify-self-stretch relative row-[10] self-start shrink-0" data-name="Check > Options">
      <Checkbox37 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.25] not-italic relative shrink-0 text-[16px] text-black tracking-[-0.32px]">Export “Audit Trail Activity Logs”</p>
    </div>
  );
}

function FieldGroup() {
  return (
    <div className="gap-[20px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] grid-rows-[______________fit-content(100%)_fit-content(100%)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)_minmax(0,_1fr)] h-[591.2px] overflow-clip pb-[40px] relative shrink-0 w-full" data-name="Field > Group">
      <CheckOptions />
      <CheckOptions1 />
      <CheckOptions2 />
      <CheckOptions3 />
      <CheckOptions4 />
      <CheckOptions5 />
      <CheckOptions6 />
      <CheckOptions7 />
      <CheckOptions8 />
      <CheckOptions9 />
      <CheckOptions10 />
      <CheckOptions11 />
      <CheckOptions12 />
      <CheckOptions13 />
      <CheckOptions14 />
      <CheckOptions15 />
      <CheckOptions16 />
      <CheckOptions17 />
      <CheckOptions18 />
      <CheckOptions19 />
      <CheckOptions20 />
      <CheckOptions21 />
      <CheckOptions22 />
      <CheckOptions23 />
      <CheckOptions24 />
      <CheckOptions25 />
      <CheckOptions26 />
      <CheckOptions27 />
      <CheckOptions28 />
      <CheckOptions29 />
      <CheckOptions30 />
      <CheckOptions31 />
      <CheckOptions32 />
      <CheckOptions33 />
      <CheckOptions34 />
      <CheckOptions35 />
      <CheckOptions36 />
      <CheckOptions37 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container1 />
      <Container2 />
      <Container5 />
      <Container8 />
      <FieldGroup />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">MODIFY ROLES</p>
        <Frame1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px]">Back</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Save</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button />
      <Button1 />
    </div>
  );
}

function Frame7({ onUserAccountsClick }: { onUserAccountsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame5 onUserAccountsClick={onUserAccountsClick} />
      <Card />
      <Frame3 />
    </div>
  );
}

function FeedbackForm1({ onBackClick, onUserAccountsClick }: { onBackClick?: () => void; onUserAccountsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
      <Frame7 onUserAccountsClick={onUserAccountsClick} />
    </div>
  );
}

function FeedbackForm({ onBackClick, onUserAccountsClick }: { onBackClick?: () => void; onUserAccountsClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[357px] top-[39.53px] w-[1523px]" data-name="FeedbackForm">
      <FeedbackForm1 onBackClick={onBackClick} onUserAccountsClick={onUserAccountsClick} />
    </div>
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
          <g clipPath="url(#clip0_4_22960)" id="cursor 1">
            <path d={svgPaths.p1ce6f990} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.pd022300} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_4_22960">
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
          <path d={svgPaths.p3fd7c00} fill="var(--fill-0, white)" id="Vector" />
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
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
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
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

function SelectBase1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 24.9995">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p15ce0e80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p26598a00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p1c45e100} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p311b51f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p31551700} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p81cfa00} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.pa843500} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p24089a60} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p2c632280} fill="var(--fill-0, white)" id="Vector_11" />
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

function SelectBase2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function SelectBase3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="absolute inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_60_">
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
    <div className="absolute contents inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_54_">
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
    <div className="absolute contents inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_609_">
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
    <div className="absolute inset-[71.45%_69.99%_16.13%_17.58%]" data-name="XMLID_36_">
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
    <div className="absolute contents inset-[71.45%_69.99%_16.13%_17.58%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.04%_17.59%_68.54%_69.98%]" data-name="XMLID_30_">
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
    <div className="absolute contents inset-[19.04%_17.59%_68.54%_69.98%]" data-name="XMLID_604_">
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
    <div className="absolute inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_18_">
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

function InputPrefix5() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <LightBulb />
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
            <p className="leading-none whitespace-pre-wrap">Knowledge Base</p>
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_4_22938)" id="audit-report 1">
          <path d={svgPaths.p30b2b6f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_4_22938">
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

function SelectBase6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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

function NavBase13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 />
    </div>
  );
}

function NavBase12() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.66%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
        <g id="Group">
          <path d={svgPaths.p17f0580} fill="var(--fill-0, #165575)" id="Vector" />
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
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, #165575)" id="Vector" />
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
          <path d={svgPaths.pf3d6500} fill="var(--fill-0, #165575)" id="Vector" />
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
          <path d={svgPaths.p3bf0acf0} fill="var(--fill-0, #165575)" id="Vector" />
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

function SelectBase7() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 />
    </div>
  );
}

function NavBase14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function SelectBase8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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

function NavBase17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase8 />
    </div>
  );
}

function NavBase16() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase17 />
      </div>
    </div>
  );
}

function NavPpd7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase16 />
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
      <NavPpd4 />
      <NavPpd5 />
      <NavPpd6 />
      <NavPpd7 />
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

function NavSide() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="flex justify-center w-full">
        <div style={{ width: '162px', height: '117.11px' }}>
          <NewLogo />
        </div>
      </div>
      <Navigation />
      <Frame />
    </div>
  );
}

export default function UserManagement({ onBackClick, onUserAccountsClick }: { onBackClick?: () => void; onUserAccountsClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="User Management">
      <FeedbackForm onBackClick={onBackClick} onUserAccountsClick={onUserAccountsClick} />
      <div className="absolute bottom-0 h-[1225.75px] left-0 pointer-events-none top-[0.25px]">
        <NavSide />
      </div>
    </div>
  );
}