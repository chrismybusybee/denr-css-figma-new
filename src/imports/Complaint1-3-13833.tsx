import svgPaths from "./svg-79yvkipjfe";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import NewLogo from "./Logo";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p96c9680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackToHome} />
    </div>
  );
}

function IconSearch() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon > Search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon > Search">
          <path clipRule="evenodd" d={svgPaths.p1c3959f0} fill="var(--fill-0, #6C757D)" fillRule="evenodd" id="Vector (Stroke)" />
          <path clipRule="evenodd" d={svgPaths.pd507400} fill="var(--fill-0, #6C757D)" fillRule="evenodd" id="Vector (Stroke)_2" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] h-full items-center justify-center mr-[-2px] px-[20px] py-[12px] relative rounded-bl-[5px] rounded-tl-[5px] shrink-0 z-[2]" data-name="Input > Prefix">
      <div aria-hidden="true" className="absolute border-[#6c757d] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[5px] rounded-tl-[5px]" />
      <IconSearch />
    </div>
  );
}

function InputBase() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px mr-[-2px] relative rounded-br-[5px] rounded-tr-[5px] z-[1]" data-name="Input > Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] relative size-full">
          <p className="flex-[1_0_0] font-['Lexend_Deca:Regular',sans-serif] font-normal leading-[1.2] min-h-px min-w-px relative text-[#6c757d] text-[14px] tracking-[-0.3px] whitespace-pre-wrap">Search</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#6c757d] border-solid inset-0 pointer-events-none rounded-br-[5px] rounded-tr-[5px]" />
    </div>
  );
}

function InputGroup() {
  return (
    <div className="bg-white content-stretch flex h-[48px] isolate items-start pr-[2px] relative shrink-0 w-full" data-name="Input > Group">
      <InputPrefix />
      <InputBase />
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
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">COMPLAINT MANAGEMENT</p>
      <Search />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.2%] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function IconSort() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
      <Group6 />
    </div>
  );
}

function TableCellHeader() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Ticket Number</p>
          <IconSort />
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.2%] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function IconSort1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
      <Group7 />
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Name of Complainer</p>
          <IconSort1 />
        </div>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.2%] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function IconSort2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
      <Group8 />
    </div>
  );
}

function TableCellHeader2() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Name of Person being complained</p>
          <IconSort2 />
        </div>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.2%] top-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 15.9999">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
        </g>
      </svg>
    </div>
  );
}

function IconSort3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
      <Group9 />
    </div>
  );
}

function TableCellHeader3() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">...</p>
          <IconSort3 />
        </div>
      </div>
    </div>
  );
}

function TableCellHeader4() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[20px] py-[15.5px] size-full" />
      </div>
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

function StateLayer() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody4() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button />
        </div>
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

function StateLayer1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody9() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow2() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody5 />
      <TableCellBody6 />
      <TableCellBody7 />
      <TableCellBody8 />
      <TableCellBody9 />
    </div>
  );
}

function TableCellBody10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody14() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody10 />
      <TableCellBody11 />
      <TableCellBody12 />
      <TableCellBody13 />
      <TableCellBody14 />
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

function StateLayer3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody19() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button3 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow4() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody15 />
      <TableCellBody16 />
      <TableCellBody17 />
      <TableCellBody18 />
      <TableCellBody19 />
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

function TableCellBody21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody24() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody20 />
      <TableCellBody21 />
      <TableCellBody22 />
      <TableCellBody23 />
      <TableCellBody24 />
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

function StateLayer5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer5 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody29() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button5 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow6() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody25 />
      <TableCellBody26 />
      <TableCellBody27 />
      <TableCellBody28 />
      <TableCellBody29 />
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

function TableCellBody32() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody34() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow7() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody30 />
      <TableCellBody31 />
      <TableCellBody32 />
      <TableCellBody33 />
      <TableCellBody34 />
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

function StateLayer7() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer7 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody39() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button7 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow8() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody35 />
      <TableCellBody36 />
      <TableCellBody37 />
      <TableCellBody38 />
      <TableCellBody39 />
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

function TableCellBody43() {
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

function Button8() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer8 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody44() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button8 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow9() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody40 />
      <TableCellBody41 />
      <TableCellBody42 />
      <TableCellBody43 />
      <TableCellBody44 />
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

function StateLayer9() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer9 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody49() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button9 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow10() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody45 />
      <TableCellBody46 />
      <TableCellBody47 />
      <TableCellBody48 />
      <TableCellBody49 />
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

function StateLayer10() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer10 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody54() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button10 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow11() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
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

function StateLayer11() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer11 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody59() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button11 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow12() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody55 />
      <TableCellBody56 />
      <TableCellBody57 />
      <TableCellBody58 />
      <TableCellBody59 />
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

function StateLayer12() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer12 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody64() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button12 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow13() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody60 />
      <TableCellBody61 />
      <TableCellBody62 />
      <TableCellBody63 />
      <TableCellBody64 />
    </div>
  );
}

function TableCellBody65() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer13() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody69() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button13 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow14() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody65 />
      <TableCellBody66 />
      <TableCellBody67 />
      <TableCellBody68 />
      <TableCellBody69 />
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

function StateLayer14() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer14 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody74() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button14 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow15() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody70 />
      <TableCellBody71 />
      <TableCellBody72 />
      <TableCellBody73 />
      <TableCellBody74 />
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

function TableCellBody76() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer15() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer15 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody79() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button15 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow16() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody75 />
      <TableCellBody76 />
      <TableCellBody77 />
      <TableCellBody78 />
      <TableCellBody79 />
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

function StateLayer16() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer16 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody84() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button16 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow17() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody80 />
      <TableCellBody81 />
      <TableCellBody82 />
      <TableCellBody83 />
      <TableCellBody84 />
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

function TableCellBody87() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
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

function StateLayer17() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">View</p>
      </div>
    </div>
  );
}

function Button17() {
  return (
    <div className="h-[32px] mr-[-1px] relative rounded-[4px] shrink-0" data-name="Button">
      <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer17 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TableCellBody89() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pl-[20px] pr-[21px] relative size-full">
          <Button17 />
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow18() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody85 />
      <TableCellBody86 />
      <TableCellBody87 />
      <TableCellBody88 />
      <TableCellBody89 />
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
      <PamdWorAccTableRow11 />
      <PamdWorAccTableRow12 />
      <PamdWorAccTableRow13 />
      <PamdWorAccTableRow14 />
      <PamdWorAccTableRow15 />
      <PamdWorAccTableRow16 />
      <PamdWorAccTableRow17 />
      <PamdWorAccTableRow18 />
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
    <div className="content-stretch flex isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll />
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame1 />
        <PamdWorAccTableBase />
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

function FeedbackForm1({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <Card />
    </div>
  );
}

function FeedbackForm({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
      <FeedbackForm1 onBackToHome={onBackToHome} />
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
          <g clipPath="url(#clip0_3_9591)" id="cursor 1">
            <path d={svgPaths.p3e53d600} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.p1ab6e80} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_3_9591">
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
          <path d={svgPaths.p348514b0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix1() {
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
            <InputPrefix1 />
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

function InputPrefix2() {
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
            <InputPrefix2 />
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
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 25">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1d3aba20} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p23827080} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p3f3b9500} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p34ca22f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p1e335280} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p1ac08e00} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p3125c900} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p13397f00} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p8078970} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p33aa700} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p18305400} fill="var(--fill-0, white)" id="Vector_13" />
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

function InputPrefix3() {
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
            <InputPrefix3 />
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
        <g clipPath="url(#clip0_2_4445)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_2_4445">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix4() {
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
            <InputPrefix4 />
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
          <path clipRule="evenodd" d={svgPaths.pc5ba880} fill="var(--fill-0, #165575)" fillRule="evenodd" id="path453585" />
          <path clipRule="evenodd" d={svgPaths.p181c5100} fill="var(--fill-0, #165575)" fillRule="evenodd" id="path453573" />
          <path clipRule="evenodd" d={svgPaths.p2b6f9500} fill="var(--fill-0, #165575)" fillRule="evenodd" id="path453567" />
          <path clipRule="evenodd" d={svgPaths.p1a802e60} fill="var(--fill-0, #165575)" fillRule="evenodd" id="path453555" />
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

function InputPrefix5() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Complain />
    </div>
  );
}

function SelectBase4() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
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
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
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
    <div className="absolute inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_60_">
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
    <div className="absolute contents inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_620_">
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
    <div className="absolute inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_48_">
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
    <div className="absolute contents inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_607_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_42_">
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
    <div className="absolute contents inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_606_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_36_">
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
    <div className="absolute contents inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_30_">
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
    <div className="absolute contents inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_604_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_24_">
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
    <div className="absolute contents inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_602_">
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

function InputPrefix6() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <LightBulb />
    </div>
  );
}

function SelectBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Knowledge Base</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase11({ onKnowledgeBaseClick }: { onKnowledgeBaseClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase5 onClick={onKnowledgeBaseClick} />
    </div>
  );
}

function NavBase10({ onKnowledgeBaseClick }: { onKnowledgeBaseClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase11 onKnowledgeBaseClick={onKnowledgeBaseClick} />
      </div>
    </div>
  );
}

function NavPpd4({ onKnowledgeBaseClick }: { onKnowledgeBaseClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 onKnowledgeBaseClick={onKnowledgeBaseClick} />
    </div>
  );
}

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_2194)" id="audit-report 1">
          <path d={svgPaths.p3bcdc600} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_2194">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <AuditReport />
    </div>
  );
}

function SelectBase6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Audit Trail</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase13({ onAuditTrailClick }: { onAuditTrailClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 onClick={onAuditTrailClick} />
    </div>
  );
}

function NavBase12({ onAuditTrailClick }: { onAuditTrailClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase13 onAuditTrailClick={onAuditTrailClick} />
      </div>
    </div>
  );
}

function NavPpd5({ onAuditTrailClick }: { onAuditTrailClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 onAuditTrailClick={onAuditTrailClick} />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.67%]" data-name="Group">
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
    <div className="absolute inset-[62.5%_18.75%_16.67%_60.42%]" data-name="Group">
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

function InputPrefix8() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Profile />
    </div>
  );
}

function SelectBase7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix8 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 onClick={onUserManagementClick} />
    </div>
  );
}

function NavBase14({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase15 onUserManagementClick={onUserManagementClick} />
      </div>
    </div>
  );
}

function NavPpd6({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 onUserManagementClick={onUserManagementClick} />
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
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
      <Layer2 />
    </div>
  );
}

function InputPrefix9() {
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

function SelectBase8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix9 />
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

function Navigation({ onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick }: { onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPpd1 />
      <NavPamd />
      <NavPpd2 />
      <NavPpd4 onKnowledgeBaseClick={onKnowledgeBaseClick} />
      <NavPpd5 onAuditTrailClick={onAuditTrailClick} />
      <NavPpd6 onUserManagementClick={onUserManagementClick} />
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

function NavSide({ onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick }: { onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="flex justify-center w-full">
        <div style={{ width: '162px', height: '117.11px' }}>
          <NewLogo />
        </div>
      </div>
      <Navigation onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} />
      <Frame />
    </div>
  );
}

export default function Complaint({ onBackToHome, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick }: { onBackToHome?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Complaint_1">
      <FeedbackForm onBackToHome={onBackToHome} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} />
      </div>
    </div>
  );
}