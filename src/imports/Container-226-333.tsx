function Heading() {
  return (
    <div className="h-[32px] relative shrink-0 w-[542.875px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[32px] not-italic relative shrink-0 text-[24px] text-white tracking-[0.6px] whitespace-nowrap">OFFICE BREAKDOWN</p>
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

function Button({ onClose }: { onClose?: () => void }) {
  return (
    <button className="cursor-pointer relative rounded-[10px] shrink-0 size-[40px]" data-name="Button" onClick={onClose}>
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
          <Button onClose={onClose} />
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] size-full" />
      </div>
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] content-stretch flex gap-[10px] h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[120px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Responses</p>
    </div>
  );
}

function TableCellHeader2() {
  return (
    <div className="bg-[#149d20] content-stretch flex gap-[10px] h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[120px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Percentage</p>
    </div>
  );
}

function PamdWorAccTableRow() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader />
      <TableCellHeader1 />
      <TableCellHeader2 />
    </div>
  );
}

function TableCellBody() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">I know what a Citizen’s Charter is and I saw this in the office</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody1() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody2() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow1() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 />
      <TableCellBody2 />
    </div>
  );
}

function TableCellBody3() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">I learned of the Citizen’s Charter only when I saw this in this office</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody4() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody5() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow2() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody3 />
      <TableCellBody4 />
      <TableCellBody5 />
    </div>
  );
}

function TableCellBody6() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">I know what a Citizen’s Charter is but I did NOT see it in this office</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody7() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody8() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow3() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody6 />
      <TableCellBody7 />
      <TableCellBody8 />
    </div>
  );
}

function TableCellBody9() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">I do not know what a Citizen’s Charter is and I did NOT see one in this office</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody10() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody11() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow4() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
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
            <p className="leading-[1.25]">Did not respond</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody13() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody14() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow5() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody12 />
      <TableCellBody13 />
      <TableCellBody14 />
    </div>
  );
}

function TableCellBody15() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-white tracking-[-0.32px]">
            <p className="leading-[1.25]">TOTAL</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody16() {
  return <div className="bg-[#149d20] content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody17() {
  return <div className="bg-[#149d20] content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow6() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody15 />
      <TableCellBody16 />
      <TableCellBody17 />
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
    <div className="content-stretch flex h-[288px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll />
    </div>
  );
}

function FeedbackForm() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-none not-italic relative shrink-0 text-[#149d20] text-[20px] tracking-[0.8px] whitespace-nowrap">Awareness</p>
        <PamdWorAccTableBase />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <FeedbackForm />
      </div>
    </div>
  );
}

function TableCellHeader3() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] size-full" />
      </div>
    </div>
  );
}

function TableCellHeader4() {
  return (
    <div className="bg-[#149d20] content-stretch flex gap-[10px] h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[120px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Responses</p>
    </div>
  );
}

function TableCellHeader5() {
  return (
    <div className="bg-[#149d20] content-stretch flex gap-[10px] h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[120px]" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Percentage</p>
    </div>
  );
}

function PamdWorAccTableRow7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader3 />
      <TableCellHeader4 />
      <TableCellHeader5 />
    </div>
  );
}

function TableCellBody18() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Easy to see</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody19() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody20() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow8() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody18 />
      <TableCellBody19 />
      <TableCellBody20 />
    </div>
  );
}

function TableCellBody21() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Somewhat easy to see</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody22() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody23() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow9() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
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
            <p className="leading-[1.25]">Difficult to see</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody25() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody26() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow10() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody24 />
      <TableCellBody25 />
      <TableCellBody26 />
    </div>
  );
}

function TableCellBody27() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Not visible at all</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody28() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody29() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow11() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody27 />
      <TableCellBody28 />
      <TableCellBody29 />
    </div>
  );
}

function TableCellBody30() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Did not respond / Did not specify</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody31() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody32() {
  return <div className="content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow12() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody30 />
      <TableCellBody31 />
      <TableCellBody32 />
    </div>
  );
}

function TableCellBody33() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-white tracking-[-0.32px]">
            <p className="leading-[1.25]">TOTAL</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody34() {
  return <div className="bg-[#149d20] content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function TableCellBody35() {
  return <div className="bg-[#149d20] content-stretch flex items-start px-[20px] py-[10px] shrink-0 w-[120px]" data-name="Table > Cell > Body" />;
}

function PamdWorAccTableRow13() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody33 />
      <TableCellBody34 />
      <TableCellBody35 />
    </div>
  );
}

function TableScroll1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow7 />
      <PamdWorAccTableRow8 />
      <PamdWorAccTableRow9 />
      <PamdWorAccTableRow10 />
      <PamdWorAccTableRow11 />
      <PamdWorAccTableRow12 />
      <PamdWorAccTableRow13 />
    </div>
  );
}

function PamdWorAccTableScroll1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll1 />
    </div>
  );
}

function PamdWorAccTableBase1() {
  return (
    <div className="content-stretch flex h-[288px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll1 />
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-none not-italic relative shrink-0 text-[#149d20] text-[20px] tracking-[0.8px] whitespace-nowrap">Visibility</p>
        <PamdWorAccTableBase1 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Card />
      <Card1 />
    </div>
  );
}

function TableCellHeader6() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] size-full" />
      </div>
    </div>
  );
}

function TableCellHeader7() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Responses</p>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader8() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Percentage</p>
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader6 />
      <TableCellHeader7 />
      <TableCellHeader8 />
    </div>
  );
}

function TableCellBody36() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Very Helpful</p>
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

function PamdWorAccTableRow15() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody36 />
      <TableCellBody37 />
      <TableCellBody38 />
    </div>
  );
}

function TableCellBody39() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Somewhat Helpful</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow16() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody39 />
      <TableCellBody40 />
      <TableCellBody41 />
    </div>
  );
}

function TableCellBody42() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Not Helpful</p>
          </div>
        </div>
      </div>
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

function TableCellBody44() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function PamdWorAccTableRow17() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody42 />
      <TableCellBody43 />
      <TableCellBody44 />
    </div>
  );
}

function TableCellBody45() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Did not respond / Did not specify</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow18() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody45 />
      <TableCellBody46 />
      <TableCellBody47 />
    </div>
  );
}

function TableCellBody48() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-white tracking-[-0.32px]">
            <p className="leading-[1.25]">TOTAL</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody49() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function TableCellBody50() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function PamdWorAccTableRow19() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody48 />
      <TableCellBody49 />
      <TableCellBody50 />
    </div>
  );
}

function TableScroll2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow14 />
      <PamdWorAccTableRow15 />
      <PamdWorAccTableRow16 />
      <PamdWorAccTableRow17 />
      <PamdWorAccTableRow18 />
      <PamdWorAccTableRow19 />
    </div>
  );
}

function PamdWorAccTableScroll2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll2 />
    </div>
  );
}

function PamdWorAccTableBase2() {
  return (
    <div className="content-stretch flex h-[248px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll2 />
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[20px] tracking-[0.8px] whitespace-nowrap">Helpfulness</p>
        <PamdWorAccTableBase2 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function TableCellHeader9() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] size-full" />
      </div>
    </div>
  );
}

function TableCellHeader10() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[10px] text-white tracking-[-0.3px] whitespace-nowrap">Score</p>
        </div>
      </div>
    </div>
  );
}

function PamdWorAccTableRow20() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <TableCellHeader9 />
      <TableCellHeader10 />
    </div>
  );
}

function TableCellBody51() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">CC Awareness</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow21() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody51 />
      <TableCellBody52 />
    </div>
  );
}

function TableCellBody53() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">CC Visibility</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody54() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function PamdWorAccTableRow22() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody53 />
      <TableCellBody54 />
    </div>
  );
}

function TableCellBody55() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">CC Helpfulness</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow23() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody55 />
      <TableCellBody56 />
    </div>
  );
}

function TableCellBody57() {
  return (
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Response Rate</p>
          </div>
        </div>
      </div>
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

function PamdWorAccTableRow24() {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody57 />
      <TableCellBody58 />
    </div>
  );
}

function TableCellBody59() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[10px] text-white tracking-[-0.32px]">
            <p className="leading-[1.25]">OVERALL SCORE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellBody60() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] min-h-px min-w-px relative" data-name="Table > Cell > Body">
      <div className="content-stretch flex items-start px-[20px] py-[10px] w-full" />
    </div>
  );
}

function PamdWorAccTableRow25() {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody59 />
      <TableCellBody60 />
    </div>
  );
}

function TableScroll3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow20 />
      <PamdWorAccTableRow21 />
      <PamdWorAccTableRow22 />
      <PamdWorAccTableRow23 />
      <PamdWorAccTableRow24 />
      <PamdWorAccTableRow25 />
    </div>
  );
}

function PamdWorAccTableScroll3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll3 />
    </div>
  );
}

function PamdWorAccTableBase3() {
  return (
    <div className="content-stretch flex h-[248px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll3 />
    </div>
  );
}

function FeedbackForm3() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[20px] tracking-[0.8px] whitespace-nowrap">Percentage per Response Option</p>
        <PamdWorAccTableBase3 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <FeedbackForm3 />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full">
      <Card2 />
      <Card3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start p-[32px] relative w-full">
          <Frame />
          <Frame1 />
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