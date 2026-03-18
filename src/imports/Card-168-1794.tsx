import svgPaths from "./svg-2tw7xe2p0a";

function Layer() {
  return (
    <div className="absolute inset-[10.16%_7.08%]" data-name="Layer 41">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4519 14.3438">
        <g id="Layer 41">
          <path d={svgPaths.p324e0300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p9ec3c40} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
        <Layer />
      </div>
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Export</p>
      </div>
    </div>
  );
}

function InputGroup() {
  return (
    <div className="bg-white content-stretch flex h-[48px] isolate items-start pr-[2px] relative shrink-0 w-full" data-name="Input > Group">
      <div className="bg-white h-full mr-[-2px] relative rounded-bl-[5px] rounded-tl-[5px] shrink-0 z-[2]" data-name="Input > Prefix">
        <div aria-hidden="true" className="absolute border-[#6c757d] border-b border-l border-solid border-t inset-0 pointer-events-none rounded-bl-[5px] rounded-tl-[5px]" />
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[20px] py-[12px] relative">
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
        </div>
      </div>
      <button className="bg-white cursor-pointer flex-[1_0_0] h-full min-h-px min-w-px mr-[-2px] relative rounded-br-[5px] rounded-tr-[5px] z-[1]" data-name="Input > Base">
        <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center px-[12px] relative size-full">
            <p className="flex-[1_0_0] font-['Lexend_Deca:Regular',sans-serif] font-normal leading-[1.2] min-h-px min-w-px relative text-[#6c757d] text-[14px] text-left tracking-[-0.3px]">Search</p>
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
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <div className="bg-[#009538] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer />
      </div>
      <Search />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">AUDIT TRAIL</p>
      <Frame1 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Date</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Activity</p>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader2() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Username</p>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader3() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">IP Address</p>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">User/Client ID</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Module</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Sub-module</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Field Name</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Old Value</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute bottom-0 left-1/4 right-[28.21%] top-0">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48638 16">
        <g id="Group 2265">
          <path clipRule="evenodd" d={svgPaths.p220e4080} fill="var(--fill-0, white)" fillRule="evenodd" id="Path" />
          <path clipRule="evenodd" d={svgPaths.p5e6af80} fill="var(--fill-0, white)" fillRule="evenodd" id="Path_2" />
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">New Value</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group6 />
          </div>
        </div>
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
      <TableCellHeader5 />
      <TableCellHeader6 />
      <TableCellHeader7 />
      <TableCellHeader8 />
      <TableCellHeader9 />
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

function PamdWorAccTableRow1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 />
      <TableCellBody2 />
      <TableCellBody3 />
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

function PamdWorAccTableRow2() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody4 />
      <TableCellBody5 />
      <TableCellBody6 />
      <TableCellBody7 />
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

function PamdWorAccTableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody8 />
      <TableCellBody9 />
      <TableCellBody10 />
      <TableCellBody11 />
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

function PamdWorAccTableRow4() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody12 />
      <TableCellBody13 />
      <TableCellBody14 />
      <TableCellBody15 />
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

function PamdWorAccTableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody16 />
      <TableCellBody17 />
      <TableCellBody18 />
      <TableCellBody19 />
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
    <div className="content-stretch flex h-[248px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll />
    </div>
  );
}

function FeedbackForm() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame />
        <PamdWorAccTableBase />
      </div>
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-full" data-name="Card">
      <FeedbackForm />
    </div>
  );
}