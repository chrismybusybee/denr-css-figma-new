import svgPaths from "./svg-yrv9tp2q9d";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p96c9680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]">Back to Home</p>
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
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] text-center">Admin</p>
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

function Container({ onBackToHome }: { onBackToHome: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackToHome} />
      <Button />
    </div>
  );
}

function Frame3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">CSMS Form</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Feedback Form</p>
      </div>
    </div>
  );
}

function Frame4({ onSurveyResponsesClick }: { onSurveyResponsesClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame3 onClick={onSurveyResponsesClick} />
      <Frame2 />
    </div>
  );
}

function InputGroup() {
  return (
    <div className="bg-white content-stretch flex h-[48px] isolate items-start pr-[2px] relative shrink-0 w-full" data-name="Input > Group">
      <div className="bg-white content-stretch flex gap-[10px] h-full items-center justify-center mr-[-2px] px-[20px] py-[12px] relative rounded-bl-[5px] rounded-tl-[5px] shrink-0 z-[2]" data-name="Input > Prefix">
        <div aria-hidden="true" className="absolute border-[#6c757d] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[5px] rounded-tl-[5px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon > Search">
          <div className="absolute inset-[8.33%_16.67%_16.67%_8.33%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
              <path clipRule="evenodd" d={svgPaths.p628a340} fill="var(--fill-0, #6C757D)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[65.21%_8.33%_8.33%_65.21%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.23333 4.23333">
              <path clipRule="evenodd" d={svgPaths.p2e046500} fill="var(--fill-0, #6C757D)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
      </div>
      <button className="bg-white cursor-pointer flex-[1_0_0] h-full min-h-px min-w-px mr-[-2px] relative rounded-br-[5px] rounded-tr-[5px] z-[1]" data-name="Input > Base">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Lexend_Deca:Regular',sans-serif] font-normal leading-[1.2] min-h-px min-w-px relative text-[#6c757d] text-[14px] text-left tracking-[-0.3px] whitespace-pre-wrap">Search</p>
          </div>
        </div>
        <div aria-hidden="true" className="absolute border border-[#6c757d] border-solid inset-0 pointer-events-none rounded-br-[5px] rounded-tr-[5px]" />
      </button>
    </div>
  );
}

function InputSearch() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Input > Search">
      <InputGroup />
    </div>
  );
}

function Search() {
  return (
    <div className="content-stretch flex flex-col h-[48px] items-start justify-between relative shrink-0 w-[320px]" data-name="Search">
      <InputSearch />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">SURVEY RESPONSE DATA</p>
        <Search />
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <div className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">
            <p className="mb-0">Ticket</p>
            <p>Number</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <div className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[1.2] min-h-px min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.3px] whitespace-pre-wrap">
            <p className="mb-0">Name of</p>
            <p>Complainer</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group7 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader2() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <p className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[1.2] min-h-px min-w-px not-italic overflow-hidden relative text-[14px] text-ellipsis text-white tracking-[-0.3px] whitespace-nowrap">Name of Person being complained</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group8 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader3() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[16px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Position</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group9 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader4() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[16px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Office</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group10 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader5() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[16px] relative size-full">
          <p className="flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[1.2] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px] whitespace-pre-wrap">Reason of Complaint</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group11 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader6() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[16px] relative size-full">
          <div className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">
            <p className="mb-0">Complaint</p>
            <p>Tags</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group12 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader7() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <div className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">
            <p className="mb-0">Complaint</p>
            <p>Status</p>
          </div>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group13 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader8() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Action Taken</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group14 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, #343A40)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, #343A40)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function TableCellHeader9() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Date/Timestamp</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group15 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader10() {
  return (
    <div className="bg-[#149d20] content-stretch flex h-[48px] items-center justify-center px-[20px] py-[15.5px] relative shrink-0 w-[120px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function PamdWorAccTableRow() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader />
      <TableCellHeader1 />
      <TableCellHeader2 />
      <TableCellHeader3 />
      <TableCellHeader4 />
      <TableCellHeader5 />
      <TableCellHeader6 />
      <TableCellHeader7 />
      <TableCellHeader8 />
      <TableCellHeader9 />
      <TableCellHeader10 />
    </div>
  );
}

function TableCellBody() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody10() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 />
      <TableCellBody2 />
      <TableCellBody3 />
      <TableCellBody4 />
      <TableCellBody5 />
      <TableCellBody6 />
      <TableCellBody7 />
      <TableCellBody8 />
      <TableCellBody9 />
      <TableCellBody10 />
    </div>
  );
}

function TableCellBody11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody15() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody18() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody19() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody21() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer1 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow2() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody11 />
      <TableCellBody12 />
      <TableCellBody13 />
      <TableCellBody14 />
      <TableCellBody15 />
      <TableCellBody16 />
      <TableCellBody17 />
      <TableCellBody18 />
      <TableCellBody19 />
      <TableCellBody20 />
      <TableCellBody21 />
    </div>
  );
}

function TableCellBody22() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody23() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody24() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody25() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody26() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody27() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody28() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody29() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody30() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody31() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody32() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer2 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody22 />
      <TableCellBody23 />
      <TableCellBody24 />
      <TableCellBody25 />
      <TableCellBody26 />
      <TableCellBody27 />
      <TableCellBody28 />
      <TableCellBody29 />
      <TableCellBody30 />
      <TableCellBody31 />
      <TableCellBody32 />
    </div>
  );
}

function TableCellBody33() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody34() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody35() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody36() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody37() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody38() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody39() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody40() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody41() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody42() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody43() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer3 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow4() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody33 />
      <TableCellBody34 />
      <TableCellBody35 />
      <TableCellBody36 />
      <TableCellBody37 />
      <TableCellBody38 />
      <TableCellBody39 />
      <TableCellBody40 />
      <TableCellBody41 />
      <TableCellBody42 />
      <TableCellBody43 />
    </div>
  );
}

function TableCellBody44() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody45() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody46() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody47() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody48() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody49() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody50() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody51() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody52() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody53() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody54() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer4 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody44 />
      <TableCellBody45 />
      <TableCellBody46 />
      <TableCellBody47 />
      <TableCellBody48 />
      <TableCellBody49 />
      <TableCellBody50 />
      <TableCellBody51 />
      <TableCellBody52 />
      <TableCellBody53 />
      <TableCellBody54 />
    </div>
  );
}

function TableCellBody55() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody56() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody57() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody58() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody59() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody60() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody61() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody62() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody63() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody64() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody65() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer5 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow6() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody55 />
      <TableCellBody56 />
      <TableCellBody57 />
      <TableCellBody58 />
      <TableCellBody59 />
      <TableCellBody60 />
      <TableCellBody61 />
      <TableCellBody62 />
      <TableCellBody63 />
      <TableCellBody64 />
      <TableCellBody65 />
    </div>
  );
}

function TableCellBody66() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody67() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody68() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody69() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody70() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody71() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody72() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody73() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody74() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody75() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody76() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer6 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow7() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody66 />
      <TableCellBody67 />
      <TableCellBody68 />
      <TableCellBody69 />
      <TableCellBody70 />
      <TableCellBody71 />
      <TableCellBody72 />
      <TableCellBody73 />
      <TableCellBody74 />
      <TableCellBody75 />
      <TableCellBody76 />
    </div>
  );
}

function TableCellBody77() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody78() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody79() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody80() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody81() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody82() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody83() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody84() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody85() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody86() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer7() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody87() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer7 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow8() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody77 />
      <TableCellBody78 />
      <TableCellBody79 />
      <TableCellBody80 />
      <TableCellBody81 />
      <TableCellBody82 />
      <TableCellBody83 />
      <TableCellBody84 />
      <TableCellBody85 />
      <TableCellBody86 />
      <TableCellBody87 />
    </div>
  );
}

function TableCellBody88() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody89() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody90() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody91() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody92() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody93() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody94() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody95() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody96() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody97() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer8() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody98() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer8 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow9() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody88 />
      <TableCellBody89 />
      <TableCellBody90 />
      <TableCellBody91 />
      <TableCellBody92 />
      <TableCellBody93 />
      <TableCellBody94 />
      <TableCellBody95 />
      <TableCellBody96 />
      <TableCellBody97 />
      <TableCellBody98 />
    </div>
  );
}

function TableCellBody99() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody100() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody101() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody102() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody103() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody104() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody105() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody106() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody107() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody108() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function StateLayer9() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function TableCellBody109() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center pl-[20px] pr-[21px] relative shrink-0 w-[120px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer9 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
    </div>
  );
}

function PamdWorAccTableRow10() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody99 />
      <TableCellBody100 />
      <TableCellBody101 />
      <TableCellBody102 />
      <TableCellBody103 />
      <TableCellBody104 />
      <TableCellBody105 />
      <TableCellBody106 />
      <TableCellBody107 />
      <TableCellBody108 />
      <TableCellBody109 />
    </div>
  );
}

function TableScroll() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow />
      <PamdWorAccTableRow1 />
      <PamdWorAccTableRow2 />
      <PamdWorAccTableRow3 />
      <PamdWorAccTableRow4 />
      <PamdWorAccTableRow5 />
      <PamdWorAccTableRow6 />
      <PamdWorAccTableRow7 />
      <PamdWorAccTableRow8 />
      <PamdWorAccTableRow9 />
      <PamdWorAccTableRow10 />
    </div>
  );
}

function PamdWorAccTableScroll() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll />
    </div>
  );
}

function PamdWorAccTableBase() {
  return (
    <div className="relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex isolate items-start relative w-full">
        <PamdWorAccTableScroll />
      </div>
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] items-center min-h-px min-w-px relative" data-name="Left">
      <div className="flex flex-[1_0_0] h-[13px] items-center justify-center min-h-px min-w-px relative" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none w-full">
        </div>
      </div>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[7px]" data-name="Arrow Right">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 7">
        <g id="Arrow Right">
          <path d={svgPaths.p186b3780} fill="var(--fill-0, #6C757D)" id="Arrow" />
        </g>
      </svg>
    </div>
  );
}

function Scrollbar() {
  return (
    <div className="bg-[#f1f1f1] h-[17px] relative shrink-0 w-full" data-name="Scrollbar">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[500px] items-center px-[6px] py-[2px] relative size-full">
          <Left />
          <ArrowRight />
        </div>
      </div>
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Scrollbar />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col gap-[32px] items-start p-[32px] relative w-full">
        <Frame1 />
        <PamdWorAccTableBase />
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function Frame5({ onSurveyResponsesClick }: { onSurveyResponsesClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame4 onSurveyResponsesClick={onSurveyResponsesClick} />
      <Card />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onSurveyResponsesClick }: { onBackToHome: () => void; onSurveyResponsesClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <Frame5 onSurveyResponsesClick={onSurveyResponsesClick} />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center mx-auto relative shrink-0" data-name="Logo">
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

function User() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="user (2) 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="user (2) 1">
          <path d={svgPaths.p348514b0} fill="var(--fill-0, white)" id="Vector" />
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

function SelectBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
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

function NavBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase onClick={onClick} />
    </div>
  );
}

function NavBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase onClick={onClick} />
    </div>
  );
}

function Group() {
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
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
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase2 onClick={onClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 25">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p1d3aba20} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p23827080} fill="var(--fill-0, #165575)" id="Vector_4" />
          <path d={svgPaths.p3f3b9500} fill="var(--fill-0, #165575)" id="Vector_5" />
          <path d={svgPaths.p34ca22f0} fill="var(--fill-0, #165575)" id="Vector_6" />
          <path d={svgPaths.p1e335280} fill="var(--fill-0, #165575)" id="Vector_7" />
          <path d={svgPaths.p1ac08e00} fill="var(--fill-0, #165575)" id="Vector_8" />
          <path d={svgPaths.p3125c900} fill="var(--fill-0, #165575)" id="Vector_9" />
          <path d={svgPaths.p13397f00} fill="var(--fill-0, #165575)" id="Vector_10" />
          <path d={svgPaths.p8078970} fill="var(--fill-0, #165575)" id="Vector_11" />
          <path d={svgPaths.p33aa700} fill="var(--fill-0, #165575)" id="Vector_12" />
          <path d={svgPaths.p18305400} fill="var(--fill-0, #165575)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database() {
  return (
    <div className="h-[25px] overflow-clip relative shrink-0 w-[22.058px]" data-name="database 1">
      <Layer />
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
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1fa250] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Data</p>
          </div>
          <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
            <div className="absolute inset-[-20%_-10%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #1FA250)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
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

function SelectBase3() {
  return (
    <div className="bg-[#eef4ff] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1fa250] text-[14px] tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Survey Responses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase3 />
      </div>
    </div>
  );
}

function SelectBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Survey Builder</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase4 onClick={onClick} />
      </div>
    </div>
  );
}

function SelectBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Language Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase5 onClick={onClick} />
      </div>
    </div>
  );
}

function NavOptions({ onSurveyBuilderClick, onLanguageSettingsClick }: { onSurveyBuilderClick?: () => void; onLanguageSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase />
      <SubNavBase1 onClick={onSurveyBuilderClick} />
      <SubNavBase2 onClick={onLanguageSettingsClick} />
    </div>
  );
}

function NavPamd({ onSurveyBuilderClick, onLanguageSettingsClick }: { onSurveyBuilderClick?: () => void; onLanguageSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 />
      <NavOptions onSurveyBuilderClick={onSurveyBuilderClick} onLanguageSettingsClick={onLanguageSettingsClick} />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_79_1194)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_79_1194">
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

function SelectBase6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Reports</p>
          </div>
          <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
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

function NavBase7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 onClick={onClick} />
    </div>
  );
}

function NavBase6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase7 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 onClick={onClick} />
    </div>
  );
}

function Xmlid8() {
  return (
    <div className="absolute inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_60_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, white)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid19() {
  return (
    <div className="absolute contents inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[6.78%_47.07%_77.61%_47.07%]" data-name="XMLID_54_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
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
    <div className="absolute inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_48_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, white)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid15() {
  return (
    <div className="absolute contents inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_607_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_42_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, white)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid14() {
  return (
    <div className="absolute contents inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_606_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_36_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, white)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute contents inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_30_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, white)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid12() {
  return (
    <div className="absolute contents inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_604_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_24_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, white)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid11() {
  return (
    <div className="absolute contents inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_602_">
      <Xmlid2 />
    </div>
  );
}

function Xmlid1() {
  return (
    <div className="absolute inset-[71.44%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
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
    <div className="absolute contents inset-[6.78%_5.34%_6.7%_5.34%]" data-name="XMLID_600_">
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
    <div className="absolute inset-[76.34%_38.66%_17.8%_38.67%]" data-name="XMLID_12_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, white)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid18() {
  return (
    <div className="absolute contents inset-[76.34%_38.66%_17.8%_38.67%]" data-name="XMLID_610_">
      <Xmlid />
    </div>
  );
}

function Xmlid9() {
  return (
    <div className="absolute contents inset-[6.78%_5.34%_6.7%_5.34%]" data-name="XMLID_599_">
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

function InputPrefix4() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <LightBulb />
    </div>
  );
}

function SelectBase7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div 
          className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" 
          onClick={onClick}
        >
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix4 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Knowledge Base</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase9({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 onClick={onClick} />
    </div>
  );
}

function NavBase8({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase9 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase8 onClick={onClick} />
    </div>
  );
}

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_79_1229)" id="audit-report 1">
          <path d={svgPaths.p3bcdc600} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_79_1229">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <AuditReport />
    </div>
  );
}

function SelectBase8({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div 
          className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" 
          onClick={onClick}
        >
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Audit Trail</p>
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
      <SelectBase8 onClick={onClick} />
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

function NavPpd4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 onClick={onClick} />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.67%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 7.5">
        <g id="Group">
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[62.5%_18.75%_16.67%_60.42%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.16667 4.16667">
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2689 10.8325">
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

function InputPrefix6() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Profile />
    </div>
  );
}

function SelectBase9({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">User Management</p>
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
      <SelectBase9 onClick={onClick} />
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

function NavPpd5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 onClick={onClick} />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
        <g id="Layer 2">
          <path d={svgPaths.p1fb61e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p5d8bb00} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative size-[20px]" data-name="settings 1">
      <Layer1 />
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Settings />
        </div>
      </div>
    </div>
  );
}

function SelectBase10({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Settings</p>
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
      <SelectBase10 onClick={onClick} />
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

function NavPpd6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 onClick={onClick} />
    </div>
  );
}

function Navigation({ onSurveyBuilderClick, onMyProfileClick, onReportsClick, onKnowledgeBaseClick, onDashboardClick, onLanguageSettingsClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onSurveyBuilderClick?: () => void; onMyProfileClick?: () => void; onReportsClick?: () => void; onKnowledgeBaseClick?: () => void; onDashboardClick?: () => void; onLanguageSettingsClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd onClick={onMyProfileClick} />
      <NavPpd1 onClick={onDashboardClick} />
      <NavPamd onSurveyBuilderClick={onSurveyBuilderClick} onLanguageSettingsClick={onLanguageSettingsClick} />
      <NavPpd2 onClick={onReportsClick} />
      <NavPpd3 onClick={onKnowledgeBaseClick} />
      <NavPpd4 onClick={onAuditTrailClick} />
      <NavPpd5 onClick={onUserManagementClick} />
      <NavPpd6 onClick={onSettingsClick} />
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

export function NavSide({ onSurveyBuilderClick, onMyProfileClick, onReportsClick, onKnowledgeBaseClick, onDashboardClick, onLanguageSettingsClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onSurveyBuilderClick?: () => void; onMyProfileClick?: () => void; onReportsClick?: () => void; onKnowledgeBaseClick?: () => void; onDashboardClick?: () => void; onLanguageSettingsClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation onSurveyBuilderClick={onSurveyBuilderClick} onMyProfileClick={onMyProfileClick} onReportsClick={onReportsClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onDashboardClick={onDashboardClick} onLanguageSettingsClick={onLanguageSettingsClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      <Frame />
    </div>
  );
}

export default function DataSurveyResponse({ onBackToHome, onSurveyBuilderClick, onMyProfileClick, onReportsClick, onKnowledgeBaseClick, onDashboardClick, onLanguageSettingsClick, onAuditTrailClick, onUserManagementClick, onSettingsClick, onSurveyResponsesClick }: { onBackToHome?: () => void; onSurveyBuilderClick?: () => void; onMyProfileClick?: () => void; onReportsClick?: () => void; onKnowledgeBaseClick?: () => void; onDashboardClick?: () => void; onLanguageSettingsClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void; onSurveyResponsesClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Data_Survey Response">
      <FeedbackForm onBackToHome={onBackToHome || (() => {})} onSurveyResponsesClick={onSurveyResponsesClick} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide onSurveyBuilderClick={onSurveyBuilderClick} onMyProfileClick={onMyProfileClick} onReportsClick={onReportsClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onDashboardClick={onDashboardClick} onLanguageSettingsClick={onLanguageSettingsClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      </div>
    </div>
  );
}