import svgPaths from "./svg-tnwhd3nfa2";
import img106348011 from "figma:asset/8c72fdce59589c86cd8d81980ddcb4c152bb1489.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import Frame8 from "./Frame1000003629-134-130";
import { useState } from "react";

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

function Frame3() {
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

function Group() {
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

function Frame4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-[193.5px] top-[80.25px]">
      <Group />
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

function IconButton({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px] cursor-pointer" 
      data-name="Icon Button"
      onClick={onClick}
    >
      <Icon />
    </div>
  );
}

function Icons({ onRemove }: { onRemove?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton onClick={onRemove} />
    </div>
  );
}

function BaseInputMedium() {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleContainerClick = () => {
    if (!showInput) {
      setShowInput(true);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowInput(false);
    setInputValue('');
  };

  return (
    <div 
      className="h-[38px] relative rounded-[4px] shrink-0 w-full cursor-text" 
      data-name="_Base Input / Medium"
      onClick={handleContainerClick}
    >
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[13px] pr-[5px] py-[7px] relative size-full">
          {showInput ? (
            <>
              <input
                type="email"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-black pr-[10px]"
                placeholder="Enter email address"
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
              <Icons onRemove={handleRemove} />
            </>
          ) : (
            <Icons />
          )}
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[4px]" data-name="Input">
      <BaseInputMedium />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[38px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">Email Address</p>
      </div>
      <Input />
    </div>
  );
}

function Close1() {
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

function Icon1() {
  return (
    <div className="opacity-60 relative shrink-0 size-[16px]" data-name="Icon">
      <Close1 />
    </div>
  );
}

function IconButton1({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px] cursor-pointer" 
      data-name="Icon Button"
      onClick={onClick}
    >
      <Icon1 />
    </div>
  );
}

function Icons1({ onRemove }: { onRemove?: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton1 onClick={onRemove} />
    </div>
  );
}

function BaseInputMedium1() {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleContainerClick = () => {
    if (!showInput) {
      setShowInput(true);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowInput(false);
    setInputValue('');
  };

  return (
    <div 
      className="h-[38px] relative rounded-[4px] shrink-0 w-full cursor-text" 
      data-name="_Base Input / Medium"
      onClick={handleContainerClick}
    >
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-end pl-[13px] pr-[5px] py-[7px] relative size-full">
          {showInput ? (
            <>
              <input
                type="tel"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-black pr-[10px]"
                placeholder="Enter contact number"
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
              <Icons1 onRemove={handleRemove} />
            </>
          ) : (
            <Icons1 />
          )}
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[4px]" data-name="Input">
      <BaseInputMedium1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">Contact Number</p>
      </div>
      <Input1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[80px] top-[357px] w-[640px]">
      <Frame6 />
      <Frame5 />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Submit</p>
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#009538] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-full cursor-pointer" data-name="Button" onClick={onClick}>
      <StateLayer />
    </div>
  );
}

function Frame2({ onSubmitClick }: { onSubmitClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[80px] top-[521px] w-[640px]">
      <Button onClick={onSubmitClick} />
    </div>
  );
}

function Frame1({ onSubmitClick }: { onSubmitClick?: () => void }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-gradient-to-b from-white h-[880px] left-[calc(50%+460px)] overflow-clip rounded-[40px] to-[rgba(255,255,255,0.5)] top-[calc(50%-0.25px)] via-[73.077%] via-[rgba(255,255,255,0.79)] w-[800px]">
      <div className="-translate-x-1/2 absolute left-1/2 top-[80.25px] w-[470.222px] h-[200px]">
        <Frame8 />
      </div>
      <p className="-translate-x-1/2 absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-1/2 text-[#1fa250] text-[40px] text-center top-[281px]">Forgot Client ID</p>
      <Frame7 />
      <Frame2 onSubmitClick={onSubmitClick} />
    </div>
  );
}

function Icon2() {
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
      <Icon2 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[16px] text-white top-[-2.2px]">Back to Home</p>
    </div>
  );
}

export default function ForgotClientId({ onBackToHome, onSubmitClick }: { onBackToHome?: () => void; onSubmitClick?: () => void }) {
  return (
    <div className="relative size-full" data-name="Forgot Client ID" style={{ backgroundImage: "linear-gradient(119.358deg, rgb(19, 175, 119) 0%, rgb(164, 214, 107) 100%)" }}>
      <div className="absolute h-[1080px] left-0 top-0 w-[1920px]" data-name="10634801 1">
        <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[125.08%] left-[-5.54%] max-w-none top-[-7.43%] w-[105.54%] scale-x-[-1]" src={img106348011} />
        </div>
      </div>
      <Frame />
      <Frame3 />
      <Frame1 onSubmitClick={onSubmitClick} />
      <Link onClick={onBackToHome} />
    </div>
  );
}