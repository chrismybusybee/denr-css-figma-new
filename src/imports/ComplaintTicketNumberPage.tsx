import svgPaths from "./svg-pjaxuft5ua";
import img106348011 from "figma:asset/8c72fdce59589c86cd8d81980ddcb4c152bb1489.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import imgImage12 from "figma:asset/4d7e66b278c4a93c587ffb25ff96e50bfb4a2a25.png";
import Frame1000003629 from "./Frame1000003629-151-122";

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-[100px] top-[879.75px]">
      <div className="h-[80px] relative shrink-0 w-[85.085px]" data-name="Logo-Bagong-Pilipinas 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoBagongPilipinas1} />
      </div>
      <div className="relative shrink-0 size-[80px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[24px] text-white w-[325.509px] whitespace-pre-wrap">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[48px] items-start left-[120px] text-center text-white top-[calc(50%-63px)] w-[780px] whitespace-pre-wrap">
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[0px] w-[777.891px]">
        <p className="mb-0 text-[40px]">About</p>
        <p className="mb-0 text-[48px]">DENR Client Satisfaction</p>
        <p className="text-[48px]">Measurement Survey</p>
      </div>
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[20px] w-[min-content]">The Client Satisfaction Measurement (CSM) Survey is an annual activity conducted by the Department of Environment and Natural Resources (DENR) to assess the quality, efficiency, and integrity of services delivered to clients, in compliance with Republic Act No. 11032 (Ease of Doing Business and Efficient Government Service Delivery Act).</p>
    </div>
  );
}

function Close() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g>
          <path d={svgPaths.p1098bf80} fill="var(--fill-0, #6C757D)" id="vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon() {
  return (
    <div className="opacity-60 relative shrink-0 size-[16px]" data-name="Icon">
      <Close />
    </div>
  );
}

function IconButton() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px]" data-name="Icon Button">
      <Icon />
    </div>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton />
    </div>
  );
}

function BaseInputMedium() {
  return (
    <div className="h-[56px] relative rounded-[4px] shrink-0 w-full" data-name="_Base Input / Medium">
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[13px] pr-[5px] py-[7px] relative size-full">
          <Icons />
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[56px] items-start min-h-px min-w-px relative rounded-[4px]" data-name="Input">
      <BaseInputMedium />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex h-[56px] items-center relative shrink-0 w-full">
      <Input />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col h-[56px] items-start relative shrink-0 w-full">
      <Frame1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col h-[56px] items-start relative shrink-0 w-full">
      <Frame3 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[80px] top-[241px] w-[640px]">
      <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black tracking-[0.1px] w-full">
        <p className="leading-[20px] whitespace-pre-wrap">Enter your complaint ticket number</p>
      </div>
      <Frame4 />
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#1fa250] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full cursor-pointer border-0"
      data-name="Button"
    >
      <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
        <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[20px]">Track Complaint</p>
        </div>
      </div>
    </button>
  );
}

function Frame5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[80px] top-[347px] w-[640px]">
      <Button onClick={onClick} />
    </div>
  );
}

function Button1() {
  return (
    <div 
      className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" 
      data-name="Button"
      style={{ backgroundColor: "rgb(31, 162, 80)" }}
    >
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-1/2 not-italic text-[14px] text-center text-white top-[10.23px]">Track Your Complaint</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[80px] top-[788px] w-[640px]">
      <Button1 />
    </div>
  );
}

function Group({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute left-[280px] top-[507.51px]">
      <div className="absolute bg-white left-0 rounded-[10.714px] size-[240px] top-0" />
      <div className="absolute h-[214.286px] left-[12.17px] top-[12.86px] w-[215.659px]" data-name="image 12">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage12} />
      </div>
      <button
        onClick={onClick}
        className="absolute bg-[#1fa250] content-stretch flex flex-col items-center justify-center overflow-clip rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] w-[640px] cursor-pointer border-0 left-[-200px] top-[260px]"
      >
        <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0">
          <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[20px]">Add a Complaint</p>
          </div>
        </div>
      </button>
    </div>
  );
}

function Group1() {
  return (
    <div className="h-[54px] relative shrink-0 w-[83.777px]">
      <div className="absolute inset-[-0.41%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83.7775 54.2235">
          <g id="Group 1000003182">
            <g id="Group 1000003181">
              <circle cx="41.0329" cy="22.1543" id="Ellipse 11" r="20.1543" stroke="var(--stroke-0, #165575)" strokeWidth="4" />
              <path d={svgPaths.p7ddee00} id="Vector 1" stroke="var(--stroke-0, #165575)" strokeWidth="2" />
              <path d={svgPaths.p3cc11f80} id="Vector 2" stroke="var(--stroke-0, #165575)" strokeWidth="2" />
              <path d={svgPaths.p14078600} id="Vector 3" stroke="var(--stroke-0, #165575)" strokeWidth="2" />
            </g>
            <path d={svgPaths.p203c8300} fill="var(--fill-0, #165575)" id="Subtract" />
            <path d={svgPaths.p11bfaa50} fill="var(--fill-0, #165575)" id="Subtract_2" />
            <g clipPath="url(#clip0_5_29810)" id="cursor 1">
              <path d={svgPaths.pa06ea80} fill="var(--fill-0, #149D20)" id="Vector" />
              <path d={svgPaths.p3db7fcc0} fill="var(--fill-0, #165575)" id="Vector_2" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_5_29810">
              <rect fill="white" height="30.8748" transform="translate(43.0903 26.0851) rotate(-24.3048)" width="30.7004" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[193.5px] top-[80.25px]">
      <Group1 />
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[#165575] text-[0px] text-[32px] text-center tracking-[1.28px] whitespace-nowrap">
        <p className="mb-0">
          <span className="leading-none text-[#00953a]">DENR</span>
          <span className="leading-none">{` CLIENT`}</span>
        </p>
        <p>
          <span className="leading-none">SATISFACTION</span>
          <span className="leading-none">{` `}</span>
          <span className="leading-none">SURVEY</span>
        </p>
      </div>
    </div>
  );
}

function Frame2({ onProceedClick, onAddComplaintClick }: { onProceedClick?: () => void; onAddComplaintClick?: () => void }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-gradient-to-b from-white h-[880px] left-[calc(50%+460px)] overflow-clip rounded-[40px] to-[rgba(255,255,255,0.5)] top-[calc(50%-0.25px)] via-[73.077%] via-[rgba(255,255,255,0.79)] w-[800px]">
      <Frame7 />
      <Frame5 onClick={onProceedClick} />
      <p className="-translate-x-1/2 absolute font-['Poppins:Regular',sans-serif] leading-[1.6] left-1/2 not-italic text-[14px] text-black text-center top-[464.77px]">or issue a complaint</p>
      <Group onClick={onAddComplaintClick} />
      <div className="absolute left-[193.5px] top-[80.25px] w-[413.01px] h-[154.25px]">
        <Frame1000003629 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p96c9680} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="absolute h-[24px] left-[100px] top-[60.75px] w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon1 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[16px] text-white top-[-2.2px]">Back to Home</p>
    </div>
  );
}

export default function ComplaintTicketNumberPage({ onBackToHome, onForgotClientIdClick, onProceedToSurveyClick, onCreateNowClick, onTrackComplaintClick, onAddComplaintClick }: { onBackToHome?: () => void; onForgotClientIdClick?: () => void; onProceedToSurveyClick?: () => void; onCreateNowClick?: () => void; onTrackComplaintClick?: () => void; onAddComplaintClick?: () => void }) {
  return (
    <div className="relative size-full" data-name="Complaint Ticket Number Page" style={{ backgroundImage: "linear-gradient(119.358deg, rgb(19, 175, 119) 0%, rgb(164, 214, 107) 100%)" }}>
      <div className="absolute h-[1080px] left-0 top-0 w-[1920px]" data-name="10634801 1">
        <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[125.08%] left-[-5.54%] max-w-none top-[-7.43%] w-[105.54%] scale-x-[-1]" src={img106348011} />
        </div>
      </div>
      <Frame />
      <Frame6 />
      <Frame2 onProceedClick={onTrackComplaintClick} onAddComplaintClick={onAddComplaintClick} />
      <Link onClick={onBackToHome} />
    </div>
  );
}