import { useState, useRef, useEffect } from "react";
import svgPaths from "./svg-ucihkppwy";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import Modal229134 from "./Modal-229-134";
import Modal229292 from "./Modal-229-292";
import Modal229398 from "./Modal-229-398";
import Modal229515 from "./Modal-229-515";
import Modal229611 from "./Modal-229-611";
import Modal229698 from "./Modal-229-698";
import LogoutOverlay from "./PrimitiveDiv-242-1457";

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

function Link() {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px]" data-name="Link">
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

function Container1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative cursor-pointer" onClick={onClick}>
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px]" data-name="Button">
      <Container1 onClick={onClick} />
    </div>
  );
}

function Container({ onLogoutClick }: { onLogoutClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Link />
      <Button onClick={onLogoutClick} />
    </div>
  );
}

function Frame7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">Annual Report</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">CSMS Report</p>
      </div>
    </div>
  );
}

function Frame4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">Feedback Report</p>
      </div>
    </div>
  );
}

function Frame5({ onAnnualReportClick, onFeedbackReportClick }: { onAnnualReportClick?: () => void; onFeedbackReportClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame7 onClick={onAnnualReportClick} />
      <Frame3 />
      <Frame4 onClick={onFeedbackReportClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[18.79%_6.25%_18.71%_6.25%]" data-name="layer1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.75 11.25">
        <g id="layer1">
          <path clipRule="evenodd" d={svgPaths.pdad4100} fill="var(--fill-0, white)" fillRule="evenodd" id="path6012" />
          <path clipRule="evenodd" d={svgPaths.p31c67e80} fill="var(--fill-0, white)" fillRule="evenodd" id="path6014" />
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
        <p className="leading-[20px]">Filter</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <div className="bg-[#009538] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">REPORTS</p>
      <Frame2 />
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
        <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px]">Report</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icon - Sort">
            <Group6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] content-stretch flex gap-[10px] h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[200px]" data-name="Table > Cell > Header">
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">CSMS Annual Report of DENR</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </div>
  );
}

function TableCellBody1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow1({ onGenerateReportClick }: { onGenerateReportClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 onClick={onGenerateReportClick} />
    </div>
  );
}

function TableCellBody2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">CSMS Summary of Results (Appendix A - Customized Report)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit1({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="bg-white content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </button>
  );
}

function TableCellBody3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit1 onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow2({ onGenerateClick }: { onGenerateClick?: () => void }) {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody2 />
      <TableCellBody3 onClick={onGenerateClick} />
    </div>
  );
}

function TableCellBody4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">{`CSMS Monthly Report `}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit2({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </button>
  );
}

function TableCellBody5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit2 onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow3({ onGenerateClick }: { onGenerateClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody4 />
      <TableCellBody5 onClick={onGenerateClick} />
    </div>
  );
}

function TableCellBody6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">CSMS Quarterly Report</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit3({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="bg-white content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </button>
  );
}

function TableCellBody7({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit3 onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow4({ onGenerateClick }: { onGenerateClick?: () => void }) {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody6 />
      <TableCellBody7 onClick={onGenerateClick} />
    </div>
  );
}

function TableCellBody8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">CSMS Semi-Annual Report (Appendix A - Customized Report)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit4({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </button>
  );
}

function TableCellBody9({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit4 onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow5({ onGenerateClick }: { onGenerateClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody8 />
      <TableCellBody9 onClick={onGenerateClick} />
    </div>
  );
}

function TableCellBody10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25] whitespace-pre-wrap">Custom Report (Date and Office Range)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit5({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      className="bg-white content-stretch flex h-[32px] items-center justify-center mr-[-1px] px-[20px] relative rounded-[5px] shrink-0 cursor-pointer" 
      data-name="Edit"
      onClick={onClick}
    >
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black">Generate Report</p>
    </button>
  );
}

function TableCellBody11({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start pl-[20px] pr-[21px] py-[8px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit5 onClick={onClick} />
    </div>
  );
}

function PamdWorAccTableRow6({ onGenerateClick }: { onGenerateClick?: () => void }) {
  return (
    <div className="bg-[#eaffec] content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody10 />
      <TableCellBody11 onClick={onGenerateClick} />
    </div>
  );
}

function TableScroll({ onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow />
      <PamdWorAccTableRow1 onGenerateReportClick={onGenerateReportClick} />
      <PamdWorAccTableRow2 onGenerateClick={onGenerateDateReportClick} />
      <PamdWorAccTableRow3 onGenerateClick={onGenerateMonthYearClick} />
      <PamdWorAccTableRow4 onGenerateClick={onGenerateQuarterlyClick} />
      <PamdWorAccTableRow5 onGenerateClick={onGenerateSemiAnnualClick} />
      <PamdWorAccTableRow6 onGenerateClick={onGenerateCustomClick} />
    </div>
  );
}

function PamdWorAccTableScroll({ onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
    </div>
  );
}

function PamdWorAccTableBase({ onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="content-stretch flex isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
    </div>
  );
}

function FeedbackForm1({ onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame1 />
        <PamdWorAccTableBase onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
      </div>
    </div>
  );
}

function Card({ onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
      </div>
    </div>
  );
}

function Frame6({ onAnnualReportClick, onFeedbackReportClick, onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick }: { onAnnualReportClick?: () => void; onFeedbackReportClick?: () => void; onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame5 onAnnualReportClick={onAnnualReportClick} onFeedbackReportClick={onFeedbackReportClick} />
      <Card onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
    </div>
  );
}

function FeedbackForm({ onAnnualReportClick, onFeedbackReportClick, onGenerateReportClick, onGenerateDateReportClick, onGenerateMonthYearClick, onGenerateQuarterlyClick, onGenerateSemiAnnualClick, onGenerateCustomClick, onLogoutClick }: { onAnnualReportClick?: () => void; onFeedbackReportClick?: () => void; onGenerateReportClick?: () => void; onGenerateDateReportClick?: () => void; onGenerateMonthYearClick?: () => void; onGenerateQuarterlyClick?: () => void; onGenerateSemiAnnualClick?: () => void; onGenerateCustomClick?: () => void; onLogoutClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
      <Container onLogoutClick={onLogoutClick} />
      <Frame6 onAnnualReportClick={onAnnualReportClick} onFeedbackReportClick={onFeedbackReportClick} onGenerateReportClick={onGenerateReportClick} onGenerateDateReportClick={onGenerateDateReportClick} onGenerateMonthYearClick={onGenerateMonthYearClick} onGenerateQuarterlyClick={onGenerateQuarterlyClick} onGenerateSemiAnnualClick={onGenerateSemiAnnualClick} onGenerateCustomClick={onGenerateCustomClick} />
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap\">my Profile</p>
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

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 25">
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

function InputPrefix2() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Database />
    </div>
  );
}

function SelectBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase2 onClick={onClick} />
    </div>
  );
}

function NavBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPamd({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 onClick={onClick} />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_115_4234)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, #165575)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_115_4234">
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
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Reports</p>
          </div>
          <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
            <div className="absolute inset-[-20%_-10%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, #149D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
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
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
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

function SelectBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div 
          className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer"
          onClick={onClick}
        >
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Summary of Results</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase({ onClick }: { onClick?: () => void }) {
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

function SelectBase5() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[14px] tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Scheduled Reports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase5 />
      </div>
    </div>
  );
}

function NavOptions({ onSummaryOfResultsClick }: { onSummaryOfResultsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase onClick={onSummaryOfResultsClick} />
      <SubNavBase1 />
    </div>
  );
}

function NavPpd2({ onSummaryOfResultsClick }: { onSummaryOfResultsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 />
      <NavOptions onSummaryOfResultsClick={onSummaryOfResultsClick} />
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

function SelectBase6({ onClick }: { onClick?: () => void }) {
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
      <SelectBase6 onClick={onClick} />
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

function SelectBase7({ onClick }: { onClick?: () => void }) {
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
      <SelectBase7 onClick={onClick} />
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

function SelectBase8({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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
      <SelectBase8 onClick={onClick} />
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

function Layer2() {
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
      <Layer2 />
    </div>
  );
}

function InputPrefix7() {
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

function SelectBase9({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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
      <SelectBase9 onClick={onClick} />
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

function Navigation({ onMyProfileClick, onDashboardClick, onDataClick, onSummaryOfResultsClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onMyProfileClick?: () => void; onDashboardClick?: () => void; onDataClick?: () => void; onSummaryOfResultsClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd onClick={onMyProfileClick} />
      <NavPpd1 onClick={onDashboardClick} />
      <NavPamd onClick={onDataClick} />
      <NavPpd2 onSummaryOfResultsClick={onSummaryOfResultsClick} />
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

export function NavSide({ onMyProfileClick, onDashboardClick, onDataClick, onSummaryOfResultsClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onMyProfileClick?: () => void; onDashboardClick?: () => void; onDataClick?: () => void; onSummaryOfResultsClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation onMyProfileClick={onMyProfileClick} onDashboardClick={onDashboardClick} onDataClick={onDataClick} onSummaryOfResultsClick={onSummaryOfResultsClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      <Frame />
    </div>
  );
}

export default function Reports({ onMyProfileClick, onDashboardClick, onDataClick, onSummaryOfResultsClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick, onBackToHomeClick, onAnnualReportClick, onFeedbackReportClick, onGenerateReport2Click, onGenerateReport3Click, onGenerateReport4Click, onGenerateReport5Click, onLogout }: { onMyProfileClick?: () => void; onDashboardClick?: () => void; onDataClick?: () => void; onSummaryOfResultsClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void; onBackToHomeClick?: () => void; onAnnualReportClick?: () => void; onFeedbackReportClick?: () => void; onGenerateReport2Click?: () => void; onGenerateReport3Click?: () => void; onGenerateReport4Click?: () => void; onGenerateReport5Click?: () => void; onLogout?: () => void }) {
  const [showModal, setShowModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showMonthYearModal, setShowMonthYearModal] = useState(false);
  const [showQuarterlyModal, setShowQuarterlyModal] = useState(false);
  const [showSemiAnnualModal, setShowSemiAnnualModal] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [isLogoutOverlayOpen, setIsLogoutOverlayOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        setIsLogoutOverlayOpen(false);
      }
    }

    if (isLogoutOverlayOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isLogoutOverlayOpen]);

  const handleLogout = () => {
    setIsLogoutOverlayOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  const handleGenerateReport2 = () => {
    setShowModal(false);
    if (onGenerateReport2Click) {
      onGenerateReport2Click();
    }
  };

  const handleGenerateReport3 = () => {
    setShowDateModal(false);
    if (onGenerateReport3Click) {
      onGenerateReport3Click();
    }
  };

  const handleGenerateReport4 = () => {
    setShowMonthYearModal(false);
    if (onGenerateReport4Click) {
      onGenerateReport4Click();
    }
  };

  const handleGenerateReport5 = () => {
    setShowQuarterlyModal(false);
    if (onGenerateReport5Click) {
      onGenerateReport5Click();
    }
  };

  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Reports_1">
      <FeedbackForm onAnnualReportClick={onAnnualReportClick} onFeedbackReportClick={onFeedbackReportClick} onGenerateReportClick={() => setShowModal(true)} onGenerateDateReportClick={() => setShowDateModal(true)} onGenerateMonthYearClick={() => setShowMonthYearModal(true)} onGenerateQuarterlyClick={() => setShowQuarterlyModal(true)} onGenerateSemiAnnualClick={() => setShowSemiAnnualModal(true)} onGenerateCustomClick={() => setShowCustomModal(true)} onLogoutClick={() => setIsLogoutOverlayOpen(!isLogoutOverlayOpen)} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide onMyProfileClick={onMyProfileClick} onDashboardClick={onDashboardClick} onDataClick={onDataClick} onSummaryOfResultsClick={onSummaryOfResultsClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onUserManagementClick={onUserManagementClick} onSettingsClick={onSettingsClick} />
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229134 onClose={() => setShowModal(false)} onGenerate={handleGenerateReport2} />
          </div>
        </div>
      )}
      {showDateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowDateModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229292 onClose={() => setShowDateModal(false)} onGenerate={handleGenerateReport3} />
          </div>
        </div>
      )}
      {showMonthYearModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowMonthYearModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229398 onClose={() => setShowMonthYearModal(false)} onGenerate={handleGenerateReport4} />
          </div>
        </div>
      )}
      {showQuarterlyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowQuarterlyModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229515 onClose={() => setShowQuarterlyModal(false)} onGenerate={handleGenerateReport5} />
          </div>
        </div>
      )}
      {showSemiAnnualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowSemiAnnualModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229611 onClose={() => setShowSemiAnnualModal(false)} />
          </div>
        </div>
      )}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowCustomModal(false)}
          />
          <div className="relative w-[600px] max-w-[90vw]">
            <Modal229698 onClose={() => setShowCustomModal(false)} />
          </div>
        </div>
      )}
      {isLogoutOverlayOpen && (
        <div 
          ref={overlayRef}
          className="fixed w-[222.4px] h-[104.99px] z-[60] cursor-pointer"
          style={{
            left: '1648px',
            top: '90px'
          }}
          onClick={handleLogout}
        >
          <LogoutOverlay />
        </div>
      )}
    </div>
  );
}