import { useState, useRef, useEffect } from "react";
import svgPaths from "./svg-l10tbvbw6m";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import Modal from "./Modal-190-6084";
import { EditLanguageForm } from "./DataSurveyBuilder-227-3315";
import LogoutOverlay from "./PrimitiveDiv-241-1201";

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

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div onClick={onClick} className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link">
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px] whitespace-nowrap">Back to Home</p>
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

function Container1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative cursor-pointer hover:opacity-80 transition-opacity pointer-events-auto" onClick={onClick}>
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px] pointer-events-auto" data-name="Button">
      <Container1 onClick={onClick} />
    </div>
  );
}

function Container({ onBackToHome, onProfileClick }: { onBackToHome?: () => void; onProfileClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackToHome} />
      <Button onClick={onProfileClick} />
    </div>
  );
}

function Frame4({ onClick }: { onClick?: () => void }) {
  return (
    <div onClick={onClick} className="bg-[#fafafa] content-stretch cursor-pointer flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">CSMS Form</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Feedback Form</p>
      </div>
    </div>
  );
}

function Frame5({ onCSMSFormClick }: { onCSMSFormClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame4 onClick={onCSMSFormClick} />
      <Frame3 />
    </div>
  );
}

function StateLayer({ onClick }: { onClick?: () => void }) {
  return (
    <div onClick={onClick} className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="relative shrink-0 size-[18px]" data-name="icon">
        <div className="absolute inset-[20.83%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
            <path d={svgPaths.p1a0aca80} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Add Language</p>
      </div>
    </div>
  );
}

function Frame2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <div className="bg-[#009538] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer onClick={onClick} />
      </div>
    </div>
  );
}

function Frame1({ onAddLanguageClick }: { onAddLanguageClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">Language Setting</p>
      <Frame2 onClick={onAddLanguageClick} />
    </div>
  );
}

function TableCellHeader() {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative" data-name="Table > Cell > Header">
      <div aria-hidden="true" className="absolute border-[#149d20] border-[0.5px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[15.5px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.3px] whitespace-nowrap">Language</p>
        </div>
      </div>
    </div>
  );
}

function TableCellHeader1() {
  return (
    <div className="bg-[#149d20] content-stretch flex h-[48px] items-center px-[20px] py-[15.5px] relative shrink-0 w-[200px]" data-name="Table > Cell > Header">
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
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">English</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0 cursor-pointer bg-transparent border-0 p-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit1({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody1({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit onClick={onEditClick} />
      <Edit1 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow1({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody />
      <TableCellBody1 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Filipino</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit2({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit3({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody3({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit2 onClick={onEditClick} />
      <Edit3 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow2({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody2 />
      <TableCellBody3 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Cebuano</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit4({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit5({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody5({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit4 onClick={onEditClick} />
      <Edit5 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow3({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody4 />
      <TableCellBody5 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Ilocano</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit6({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit7({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody7({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit6 onClick={onEditClick} />
      <Edit7 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow4({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody6 />
      <TableCellBody7 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody8() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Pangasinan</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit8({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit9({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody9({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit8 onClick={onEditClick} />
      <Edit9 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow5({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody8 />
      <TableCellBody9 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Kapampangan</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit10({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit11({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody11({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit10 onClick={onEditClick} />
      <Edit11 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow6({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody10 />
      <TableCellBody11 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Bicolano</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit12({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit13({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody13({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit12 onClick={onEditClick} />
      <Edit13 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow7({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody12 />
      <TableCellBody13 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Chavacano</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit14({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit15({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody15({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit14 onClick={onEditClick} />
      <Edit15 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow8({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody14 />
      <TableCellBody15 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Hiligaynon / Ilonggo</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit16({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit17({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody17({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit16 onClick={onEditClick} />
      <Edit17 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow9({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody16 />
      <TableCellBody17 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody18() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Maranao</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit18({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit19({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody19({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit18 onClick={onEditClick} />
      <Edit19 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow10({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody18 />
      <TableCellBody19 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Maguindanao</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit20({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit21({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody21({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit20 onClick={onEditClick} />
      <Edit21 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow11({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody20 />
      <TableCellBody21 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody22() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Mandaya</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit22({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit23({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody23({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit22 onClick={onEditClick} />
      <Edit23 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow12({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody22 />
      <TableCellBody23 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody24() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Tausug</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit24({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit25({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody25({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit24 onClick={onEditClick} />
      <Edit25 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow13({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody24 />
      <TableCellBody25 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableCellBody26() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative self-stretch" data-name="Table > Cell > Body">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[20px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[16px] text-black tracking-[-0.32px]">
            <p className="leading-[1.25]">Waray-waray</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Edit26({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-black whitespace-nowrap">Edit</p>
    </button>
  );
}

function Edit27({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#dc3545] content-stretch cursor-pointer flex h-[32px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0" data-name="Edit">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">Delete</p>
    </button>
  );
}

function TableCellBody27({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-start px-[20px] py-[10px] relative shrink-0 w-[200px]" data-name="Table > Cell > Body">
      <Edit26 onClick={onEditClick} />
      <Edit27 onClick={onDeleteClick} />
    </div>
  );
}

function PamdWorAccTableRow14({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Row">
      <div aria-hidden="true" className="absolute border-[#c3c4c6] border-b border-solid inset-0 pointer-events-none" />
      <TableCellBody26 />
      <TableCellBody27 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function TableScroll({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table > Scroll">
      <PamdWorAccTableRow />
      <PamdWorAccTableRow1 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow2 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow3 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow4 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow5 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow6 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow7 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow8 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow9 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow10 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow11 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow12 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow13 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      <PamdWorAccTableRow14 onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function PamdWorAccTableScroll({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px overflow-clip relative self-stretch z-[1]" data-name="PAMD > Wor > Acc > Table > Scroll">
      <TableScroll onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function PamdWorAccTableBase({ onDeleteClick, onEditClick }: { onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex h-[776px] isolate items-start relative shrink-0 w-full" data-name="PAMD > Wor > Acc > Table > Base">
      <PamdWorAccTableScroll onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function FeedbackForm1({ onAddLanguageClick, onDeleteClick, onEditClick }: { onAddLanguageClick?: () => void; onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame1 onAddLanguageClick={onAddLanguageClick} />
        <PamdWorAccTableBase onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      </div>
    </div>
  );
}

function Card({ onAddLanguageClick, onDeleteClick, onEditClick }: { onAddLanguageClick?: () => void; onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 onAddLanguageClick={onAddLanguageClick} onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
      </div>
    </div>
  );
}

function Frame6({ onAddLanguageClick, onCSMSFormClick, onDeleteClick, onEditClick }: { onAddLanguageClick?: () => void; onCSMSFormClick?: () => void; onDeleteClick?: () => void; onEditClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame5 onCSMSFormClick={onCSMSFormClick} />
      <Card onAddLanguageClick={onAddLanguageClick} onDeleteClick={onDeleteClick} onEditClick={onEditClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onAddLanguageClick, onCSMSFormClick, onLogout }: { onBackToHome?: () => void; onAddLanguageClick?: () => void; onCSMSFormClick?: () => void; onLogout?: () => void }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isLogoutOverlayOpen, setIsLogoutOverlayOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleDeleteClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    // Handle the actual delete action here
    console.log("Language deleted");
    setIsModalOpen(false);
  };

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleBackFromEdit = () => {
    setIsEditMode(false);
  };

  const handleProfileClick = () => {
    console.log('Profile clicked! Opening overlay...');
    setIsLogoutOverlayOpen(true);
  };

  const handleLogout = () => {
    setIsLogoutOverlayOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        setIsLogoutOverlayOpen(false);
      }
    };

    if (isLogoutOverlayOpen) {
      console.log('Overlay is open, adding event listener');
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      console.log('Overlay is closed');
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLogoutOverlayOpen]);

  if (isEditMode) {
    return <EditLanguageForm onBackClick={handleBackFromEdit} />;
  }

  return (
    <>
      <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
        <Container onBackToHome={onBackToHome} onProfileClick={handleProfileClick} />
        <Frame6 onAddLanguageClick={onAddLanguageClick} onCSMSFormClick={onCSMSFormClick} onDeleteClick={handleDeleteClick} onEditClick={handleEditClick} />
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-[600px]">
            <Modal onClose={handleCloseModal} onConfirm={handleConfirmDelete} />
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
    </>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center relative shrink-0" data-name="Logo">
        <div className="h-[48px] relative shrink-0 w-[85.333px]" data-name="DENR CSS LOGO WHITE 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogoWhite1} />
        </div>
        <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[18px] text-center text-white tracking-[0.72px] whitespace-nowrap whitespace-pre">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <User />
        </div>
      </div>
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
            <p className="leading-none">my Profile</p>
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
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Dashboard />
        </div>
      </div>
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
            <p className="leading-none">Dashboard</p>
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
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Database />
        </div>
      </div>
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
            <p className="leading-none">Data</p>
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
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 />
      </div>
    </div>
  );
}

function SelectBase3() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2]">Survey Responses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase() {
  return (
    <div className="content-stretch flex gap-[6px] h-[37px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase3 />
      </div>
    </div>
  );
}

function SelectBase4() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2]">Survey Builder</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase1() {
  return (
    <div className="content-stretch flex gap-[6px] h-[37px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase4 />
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
            <p className="leading-[1.2]">Language Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase2() {
  return (
    <div className="content-stretch flex gap-[6px] h-[37px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase5 />
      </div>
    </div>
  );
}

function NavOptions() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase />
      <SubNavBase1 />
      <SubNavBase2 />
    </div>
  );
}

function NavPamd() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 />
      <NavOptions />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_153_2772)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_153_2772">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix3() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <File />
        </div>
      </div>
    </div>
  );
}

function SelectBase6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Reports</p>
          </div>
          <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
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

function NavBase7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 />
    </div>
  );
}

function NavBase6() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <LightBulb />
        </div>
      </div>
    </div>
  );
}

function SelectBase7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix4 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Knowledge Base</p>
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
      <SelectBase7 />
    </div>
  );
}

function NavBase8() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_153_2752)" id="audit-report 1">
          <path d={svgPaths.p3bcdc600} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_153_2752">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <AuditReport />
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
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Audit Trail</p>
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
      <SelectBase8 />
    </div>
  );
}

function NavBase10() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Profile />
        </div>
      </div>
    </div>
  );
}

function SelectBase9() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">User Management</p>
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
      <SelectBase9 />
    </div>
  );
}

function NavBase12() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <Settings />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectBase10() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase10 />
    </div>
  );
}

function NavBase14() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Navigation() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPpd1 />
      <NavPamd />
      <NavPpd2 />
      <NavPpd3 />
      <NavPpd4 />
      <NavPpd5 />
      <NavPpd6 />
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
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[12px] text-white w-[162.754px]">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function NavSide() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation />
      <Frame />
    </div>
  );
}

export default function DataSurveyBuilder({ onBackToHome, onAddLanguageClick, onCSMSFormClick, onLogout }: { onBackToHome?: () => void; onAddLanguageClick?: () => void; onCSMSFormClick?: () => void; onLogout?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Data_Survey Builder">
      <FeedbackForm onBackToHome={onBackToHome} onAddLanguageClick={onAddLanguageClick} onCSMSFormClick={onCSMSFormClick} onLogout={onLogout} />
      <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide />
      </div>
    </div>
  );
}