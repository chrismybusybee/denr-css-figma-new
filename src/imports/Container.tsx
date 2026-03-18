function Heading() {
  return (
    <div className="h-[32px] relative shrink-0 w-[542.875px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[32px] not-italic relative shrink-0 text-[24px] text-white tracking-[0.6px] whitespace-nowrap">TOTAL RESPONDENTS BREAKDOWN</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[24px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d="M13 1L1 13" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-1/4" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d="M1 1L13 13" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <button className="cursor-pointer relative rounded-[10px] shrink-0 size-[40px]" data-name="Button" onClick={onClick}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon />
      </div>
    </button>
  );
}

function Container1({ onClose }: { onClose?: () => void }) {
  return (
    <div className="bg-gradient-to-r from-[#00a63e] h-[88px] relative shrink-0 to-[#008236] w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <Heading />
          <Button onClick={onClose} />
        </div>
      </div>
    </div>
  );
}

function TableCellHeader() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Age Group</p>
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
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">External Clients</p>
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
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Internal Clients</p>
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
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Overall</p>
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
    </div>
  );
}

function TableCellBody() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">19 and below</p>
          </div>
        </div>
      </div>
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
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">20-24</p>
          </div>
        </div>
      </div>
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
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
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
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">25-29</p>
          </div>
        </div>
      </div>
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
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">30-34</p>
          </div>
        </div>
      </div>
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
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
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
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">35-39</p>
          </div>
        </div>
      </div>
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

function TableCellBody20() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">40-44</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow6() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody20 />
      <TableCellBody21 />
      <TableCellBody22 />
      <TableCellBody23 />
    </div>
  );
}

function TableCellBody24() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">45-49</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow7() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody24 />
      <TableCellBody25 />
      <TableCellBody26 />
      <TableCellBody27 />
    </div>
  );
}

function TableCellBody28() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">50-54</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow8() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody28 />
      <TableCellBody29 />
      <TableCellBody30 />
      <TableCellBody31 />
    </div>
  );
}

function TableCellBody32() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">55-59</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow9() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody32 />
      <TableCellBody33 />
      <TableCellBody34 />
      <TableCellBody35 />
    </div>
  );
}

function TableCellBody36() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">60 and above</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow10() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody36 />
      <TableCellBody37 />
      <TableCellBody38 />
      <TableCellBody39 />
    </div>
  );
}

function TableCellBody40() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Did not specify</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow11() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody40 />
      <TableCellBody41 />
      <TableCellBody42 />
      <TableCellBody43 />
    </div>
  );
}

function TableCellBody44() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-white tracking-[-0.32px]">
            <p className="leading-[1.25]">Overall</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody45() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody46() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody47() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function PamdWorAccTableRow12() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody44 />
      <TableCellBody45 />
      <TableCellBody46 />
      <TableCellBody47 />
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
    <div className="content-stretch flex h-[528px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
          <PamdWorAccTableBase />
        </div>
      </div>
    </div>
  );
}

function Button1({ onClose }: { onClose?: () => void }) {
  return (
    <button className="cursor-pointer h-[48px] relative rounded-[5px] shrink-0 w-[230px]" data-name="Button" onClick={onClose}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[40px] relative size-full">
        <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] text-left whitespace-nowrap">Close</p>
      </div>
    </button>
  );
}

function Button2() {
  return (
    <div className="bg-[#149d20] h-[48px] relative rounded-[5px] shrink-0 w-[230px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[40px] relative size-full">
        <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Export</p>
      </div>
    </div>
  );
}

function Container3({ onClose }: { onClose?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row justify-end size-full">
        <div className="content-stretch flex gap-[12px] items-start justify-end pb-[40px] pr-[32px] pt-[21px] relative w-full">
          <Button1 onClose={onClose} />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

export default function Container({ onClose }: { onClose?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] size-full" data-name="Container">
      <Container1 onClose={onClose} />
      <Container2 />
      <Container3 onClose={onClose} />
    </div>
  );
}