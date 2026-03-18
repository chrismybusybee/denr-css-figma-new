function Heading() {
  return (
    <div className="h-[32px] relative shrink-0 w-[542.875px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[32px] not-italic relative shrink-0 text-[24px] text-white tracking-[0.6px] whitespace-nowrap">SERVICE QUALITY DIMENSIONS BREAKDOWN</p>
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

function HeaderCell() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-0 pl-[20px] pr-[21px] py-[16px] top-0 w-[135.969px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Service Quality</p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[135.97px] pl-[20px] pr-[21px] py-[16px] top-0 w-[136px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Strongly Agree</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[271.97px] pl-[20px] pr-[21px] py-[16px] top-0 w-[82.438px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Agree</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[354.41px] pl-[20px] pr-[21px] py-[16px] top-0 w-[211.594px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Neither Agree nor Disagree</p>
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[566px] pl-[20px] pr-[21px] py-[16px] top-0 w-[99.234px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Disagree</p>
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[665.23px] pl-[20px] pr-[21px] py-[16px] top-0 w-[152.781px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Strongly Disagree</p>
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[818.02px] pl-[20px] pr-[21px] py-[16px] top-0 w-[70.922px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">N/A</p>
    </div>
  );
}

function HeaderCell7() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[888.94px] pl-[20px] pr-[21px] py-[16px] top-0 w-[156.703px]" data-name="Header Cell">
      <div aria-hidden="true" className="absolute border-[#149d20] border-r border-solid inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Total Respondents</p>
    </div>
  );
}

function HeaderCell8() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-start left-[1045.64px] px-[20px] py-[16px] top-0 w-[88.359px]" data-name="Header Cell">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-white">Overall</p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute bg-[#149d20] h-[48px] left-0 top-0 w-[1134px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
      <HeaderCell4 />
      <HeaderCell5 />
      <HeaderCell6 />
      <HeaderCell7 />
      <HeaderCell8 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute h-[48px] left-0 top-0 w-[1134px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute content-stretch flex h-[40.5px] items-start left-0 p-[12px] top-0 w-[135.969px]" data-name="Table Cell">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[16px] min-h-px min-w-px not-italic relative text-[12px] text-black">Responsiveness</p>
    </div>
  );
}

function TableCell1() {
  return <div className="absolute h-[40.5px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell2() {
  return <div className="absolute h-[40.5px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell3() {
  return <div className="absolute h-[40.5px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell4() {
  return <div className="absolute h-[40.5px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell5() {
  return <div className="absolute h-[40.5px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell6() {
  return <div className="absolute h-[40.5px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell7() {
  return <div className="absolute h-[40.5px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell8() {
  return <div className="absolute h-[40.5px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow1() {
  return (
    <div className="absolute bg-white border-[#c3c4c6] border-b border-solid h-[40.5px] left-0 top-0 w-[1134px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
      <TableCell8 />
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Reliability</p>
    </div>
  );
}

function TableCell10() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell11() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell12() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell13() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell14() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell15() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell16() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell17() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow2() {
  return (
    <div className="absolute bg-[#eaffec] border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[40.5px] w-[1134px]" data-name="Table Row">
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
    </div>
  );
}

function TableCell18() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">{`Access & Facilities`}</p>
    </div>
  );
}

function TableCell19() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell20() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell21() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell22() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell23() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell24() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell25() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell26() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow3() {
  return (
    <div className="absolute bg-white border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[81.5px] w-[1134px]" data-name="Table Row">
      <TableCell18 />
      <TableCell19 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
    </div>
  );
}

function TableCell27() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Communication</p>
    </div>
  );
}

function TableCell28() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell29() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell30() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell31() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell32() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell33() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell34() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell35() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow4() {
  return (
    <div className="absolute bg-[#eaffec] border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[122.5px] w-[1134px]" data-name="Table Row">
      <TableCell27 />
      <TableCell28 />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
      <TableCell35 />
    </div>
  );
}

function TableCell36() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Costs</p>
    </div>
  );
}

function TableCell37() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell38() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell39() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell40() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell41() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell42() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell43() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell44() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow5() {
  return (
    <div className="absolute bg-white border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[163.5px] w-[1134px]" data-name="Table Row">
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
      <TableCell40 />
      <TableCell41 />
      <TableCell42 />
      <TableCell43 />
      <TableCell44 />
    </div>
  );
}

function TableCell45() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Integrity</p>
    </div>
  );
}

function TableCell46() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell47() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell48() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell49() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell50() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell51() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell52() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell53() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow6() {
  return (
    <div className="absolute bg-[#eaffec] border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[204.5px] w-[1134px]" data-name="Table Row">
      <TableCell45 />
      <TableCell46 />
      <TableCell47 />
      <TableCell48 />
      <TableCell49 />
      <TableCell50 />
      <TableCell51 />
      <TableCell52 />
      <TableCell53 />
    </div>
  );
}

function TableCell54() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Assurance</p>
    </div>
  );
}

function TableCell55() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell56() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell57() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell58() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell59() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell60() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell61() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell62() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow7() {
  return (
    <div className="absolute bg-white border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[245.5px] w-[1134px]" data-name="Table Row">
      <TableCell54 />
      <TableCell55 />
      <TableCell56 />
      <TableCell57 />
      <TableCell58 />
      <TableCell59 />
      <TableCell60 />
      <TableCell61 />
      <TableCell62 />
    </div>
  );
}

function TableCell63() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16px] left-[12px] not-italic text-[12px] text-black top-[12.5px] whitespace-nowrap">Outcome</p>
    </div>
  );
}

function TableCell64() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell65() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell66() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell67() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell68() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell69() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell70() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell71() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow8() {
  return (
    <div className="absolute bg-[#eaffec] border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[286.5px] w-[1134px]" data-name="Table Row">
      <TableCell63 />
      <TableCell64 />
      <TableCell65 />
      <TableCell66 />
      <TableCell67 />
      <TableCell68 />
      <TableCell69 />
      <TableCell70 />
      <TableCell71 />
    </div>
  );
}

function TableCell72() {
  return (
    <div className="absolute h-[41px] left-0 top-0 w-[135.969px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-[12px] not-italic text-[12px] text-white top-[12.5px] whitespace-nowrap">Overall</p>
    </div>
  );
}

function TableCell73() {
  return <div className="absolute h-[41px] left-[135.97px] top-0 w-[136px]" data-name="Table Cell" />;
}

function TableCell74() {
  return <div className="absolute h-[41px] left-[271.97px] top-0 w-[82.438px]" data-name="Table Cell" />;
}

function TableCell75() {
  return <div className="absolute h-[41px] left-[354.41px] top-0 w-[211.594px]" data-name="Table Cell" />;
}

function TableCell76() {
  return <div className="absolute h-[41px] left-[566px] top-0 w-[99.234px]" data-name="Table Cell" />;
}

function TableCell77() {
  return <div className="absolute h-[41px] left-[665.23px] top-0 w-[152.781px]" data-name="Table Cell" />;
}

function TableCell78() {
  return <div className="absolute h-[41px] left-[818.02px] top-0 w-[70.922px]" data-name="Table Cell" />;
}

function TableCell79() {
  return <div className="absolute h-[41px] left-[888.94px] top-0 w-[156.703px]" data-name="Table Cell" />;
}

function TableCell80() {
  return <div className="absolute h-[41px] left-[1045.64px] top-0 w-[88.359px]" data-name="Table Cell" />;
}

function TableRow9() {
  return (
    <div className="absolute bg-[#149d20] border-[#c3c4c6] border-b border-solid h-[41px] left-0 top-[327.5px] w-[1134px]" data-name="Table Row">
      <TableCell72 />
      <TableCell73 />
      <TableCell74 />
      <TableCell75 />
      <TableCell76 />
      <TableCell77 />
      <TableCell78 />
      <TableCell79 />
      <TableCell80 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[368.5px] left-0 top-[48px] w-[1134px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
      <TableRow9 />
    </div>
  );
}

function Table() {
  return (
    <div className="h-[417px] relative shrink-0 w-full" data-name="Table">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[419px] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-px relative size-full">
          <Table />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[483px] relative shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pt-[32px] px-[32px] relative size-full">
          <Container3 />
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

function Container4({ onClose }: { onClose?: () => void }) {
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
      <Container4 onClose={onClose} />
    </div>
  );
}