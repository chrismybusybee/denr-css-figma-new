import svgPaths from "./svg-6hhy73ett8";

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="relative shrink-0 size-[18px]" data-name="icon">
        <div className="absolute inset-[20.83%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
            <path d={svgPaths.p1a0aca80} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Add New</p>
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

function Frame1({ onAddClick }: { onAddClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <div onClick={onAddClick} className="bg-[#009538] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer />
      </div>
      <Search />
    </div>
  );
}

function Frame({ onAddClick }: { onAddClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">KNOWLEDGE BASE</p>
      <Frame1 onAddClick={onAddClick} />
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
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Knowledge base module</p>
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
    <div className="bg-[#149d20] content-stretch flex h-[48px] items-center justify-center px-[20px] py-[15.5px] relative shrink-0 w-[300px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function PamdWorAccTableRow() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader />
      <TableCellHeader1 />
    </div>
  );
}

function TableCellBody() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">Getting Started / Quick Start Guide</p>
        </div>
      </div>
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

function Edit() {
  return (
    <div className="bg-white content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit1() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody1({ onEditClick }: { onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer1 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <div onClick={onEditClick}>
        <Edit />
      </div>
      <Edit1 />
    </div>
  );
}

function PamdWorAccTableRow1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 />
    </div>
  );
}

function TableCellBody2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">System Overview</p>
        </div>
      </div>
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

function Edit2() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit3() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody3() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer2 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit2 />
      <Edit3 />
    </div>
  );
}

function PamdWorAccTableRow2() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody2 />
      <TableCellBody3 />
    </div>
  );
}

function TableCellBody4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">Glossary of Terms</p>
        </div>
      </div>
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

function Edit4() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit5() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody5() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer3 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit4 />
      <Edit5 />
    </div>
  );
}

function PamdWorAccTableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody4 />
      <TableCellBody5 />
    </div>
  );
}

function TableCellBody6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`How-To & Process Guides`}</p>
        </div>
      </div>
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

function Edit6() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit7() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody7() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer4 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit6 />
      <Edit7 />
    </div>
  );
}

function PamdWorAccTableRow4() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody6 />
      <TableCellBody7 />
    </div>
  );
}

function TableCellBody8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">Common Workflows / Use Cases</p>
        </div>
      </div>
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

function Edit8() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit9() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody9() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer5 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit8 />
      <Edit9 />
    </div>
  );
}

function PamdWorAccTableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody8 />
      <TableCellBody9 />
    </div>
  );
}

function TableCellBody10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">Best Practices / Do’s and Don’ts</p>
        </div>
      </div>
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

function Edit10() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit11() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody11() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer6 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit10 />
      <Edit11 />
    </div>
  );
}

function PamdWorAccTableRow6() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody10 />
      <TableCellBody11 />
    </div>
  );
}

function TableCellBody12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`Template & Sample Outputs`}</p>
        </div>
      </div>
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

function Edit12() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit13() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody13() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer7 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit12 />
      <Edit13 />
    </div>
  );
}

function PamdWorAccTableRow7() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody12 />
      <TableCellBody13 />
    </div>
  );
}

function TableCellBody14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`Troubleshooting & Support`}</p>
        </div>
      </div>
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

function Edit14() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit15() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody15() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer8 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit14 />
      <Edit15 />
    </div>
  );
}

function PamdWorAccTableRow8() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody14 />
      <TableCellBody15 />
    </div>
  );
}

function TableCellBody16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`Known Issues & Limitations`}</p>
        </div>
      </div>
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

function Edit16() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit17() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody17() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer9 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit16 />
      <Edit17 />
    </div>
  );
}

function PamdWorAccTableRow9() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody16 />
      <TableCellBody17 />
    </div>
  );
}

function TableCellBody18() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">When to escalate / Contact Support</p>
        </div>
      </div>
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

function Edit18() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit19() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody19() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer10 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit18 />
      <Edit19 />
    </div>
  );
}

function PamdWorAccTableRow10() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody18 />
      <TableCellBody19 />
    </div>
  );
}

function TableCellBody20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`Updates & Governance (Release Notes, Advisories)`}</p>
        </div>
      </div>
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

function Edit20() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit21() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody21() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer11 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit20 />
      <Edit21 />
    </div>
  );
}

function PamdWorAccTableRow11() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody20 />
      <TableCellBody21 />
    </div>
  );
}

function TableCellBody22() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">{`Learning & Reference Materials`}</p>
        </div>
      </div>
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

function Edit22() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit23() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody23() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer12 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit22 />
      <Edit23 />
    </div>
  );
}

function PamdWorAccTableRow12() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody22 />
      <TableCellBody23 />
    </div>
  );
}

function TableCellBody24() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">Training Materials</p>
        </div>
      </div>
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

function Edit24() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit25() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody25() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer13 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit24 />
      <Edit25 />
    </div>
  );
}

function PamdWorAccTableRow13() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody24 />
      <TableCellBody25 />
    </div>
  );
}

function TableCellBody26() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] relative w-full">
        <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
          <p className="leading-[1.25]">User Guides (Role-based)</p>
        </div>
      </div>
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

function Edit26() {
  return (
    <div className="bg-white content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </div>
  );
}

function Edit27() {
  return (
    <div className="bg-[#dc3545] content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </div>
  );
}

function TableCellBody27() {
  return (
    <div className="content-stretch flex gap-[10px] h-[40px] items-center justify-center px-[20px] relative shrink-0 w-[300px]" data-name="Table > Cell > Body">
      <div className="bg-white cursor-pointer h-[32px] relative rounded-[4px] shrink-0" data-name="View">
        <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative rounded-[inherit]">
          <StateLayer14 />
        </div>
        <div aria-hidden="true" className="absolute border border-[#79747e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      </div>
      <Edit26 />
      <Edit27 />
    </div>
  );
}

function PamdWorAccTableRow14() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody26 />
      <TableCellBody27 />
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
    <div className="content-stretch flex h-[608px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll />
    </div>
  );
}

function FeedbackForm({ onAddClick }: { onAddClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame onAddClick={onAddClick} />
        <PamdWorAccTableBase />
      </div>
    </div>
  );
}

export default function Card({ onAddClick, onEditClick, onViewClick }: { onAddClick?: () => void; onEditClick?: () => void; onViewClick?: () => void }) {
  // Add click handler to all Edit buttons
  const handleEditClick = () => {
    if (onEditClick) onEditClick();
  };

  // Add click handler to all View buttons
  const handleViewClick = () => {
    if (onViewClick) onViewClick();
  };

  return (
    <div onClick={(e) => {
      const target = e.target as HTMLElement;
      // Check if clicked element or its parent is an Edit button
      const editButton = target.closest('[data-name="Edit"]');
      if (editButton && !editButton.classList.contains('bg-[#dc3545]')) {
        handleEditClick();
        return;
      }
      // Check if clicked element or its parent is a View button
      const viewButton = target.closest('[data-name="View"]');
      if (viewButton) {
        handleViewClick();
        return;
      }
    }} className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-full" data-name="Card">
      <FeedbackForm onAddClick={onAddClick} />
    </div>
  );
}