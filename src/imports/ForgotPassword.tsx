import svgPaths from "./svg-t9a33egylj";
import img106348011 from "figma:asset/8c72fdce59589c86cd8d81980ddcb4c152bb1489.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { useState } from "react";
import { X } from "lucide-react";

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

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-[100px] top-[899.75px]">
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

function Icon() {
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
    <div 
      className="absolute h-[24px] left-[100px] top-[60.75px] w-[135px] cursor-pointer" 
      data-name="Link"
      onClick={onClick}
    >
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[16px] text-white top-[-2.2px]">Back to Home</p>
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
            <g clipPath="url(#clip0_2_531)" id="cursor 1">
              <path d={svgPaths.pa06ea80} fill="var(--fill-0, #149D20)" id="Vector" />
              <path d={svgPaths.p3db7fcc0} fill="var(--fill-0, #165575)" id="Vector_2" />
            </g>
          </g>
          <defs>
            <clipPath id="clip0_2_531">
              <rect fill="white" height="30.8748" transform="translate(43.0903 26.0851) rotate(-24.3048)" width="30.7004" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame7() {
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

function Icon1() {
  return (
    <div className="opacity-60 relative shrink-0 size-[16px]" data-name="Icon">
      <Close />
    </div>
  );
}

function IconButton({ hasValue, onClear }: { hasValue: boolean; onClear: () => void }) {
  if (!hasValue) return null;
  
  return (
    <div 
      className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px] cursor-pointer" 
      data-name="Icon Button"
      onClick={onClear}
    >
      <X className="w-4 h-4 text-gray-600" />
    </div>
  );
}

function Icons({ hasValue, onClear }: { hasValue: boolean; onClear: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton hasValue={hasValue} onClear={onClear} />
    </div>
  );
}

function BaseInputMedium({ value, onChange, onClear }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="h-[38px] relative rounded-[4px] shrink-0 w-full" data-name="_Base Input / Medium">
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-between pl-[13px] pr-[5px] py-[7px] relative size-full">
          <input
            type="email"
            value={value}
            onChange={onChange}
            className="flex-1 bg-transparent border-none outline-none font-['Montserrat:Regular',sans-serif] text-[14px] text-black"
            placeholder="Enter your email address"
          />
          <Icons hasValue={value.length > 0} onClear={onClear} />
        </div>
      </div>
    </div>
  );
}

function Input({ value, onChange, onClear }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[513px]" data-name="Input">
      <BaseInputMedium value={value} onChange={onChange} onClear={onClear} />
    </div>
  );
}

function Frame1({ value, onChange, onClear }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">Email Address</p>
      </div>
      <Input value={value} onChange={onChange} onClear={onClear} />
    </div>
  );
}

function Frame3({ value, onChange, onClear }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1 value={value} onChange={onChange} onClear={onClear} />
    </div>
  );
}

function Frame4({ value, onChange, onClear }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start relative shrink-0 w-full">
      <Frame3 value={value} onChange={onChange} onClear={onClear} />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Send reset password</p>
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div 
      className="bg-[#009538] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[8px] shrink-0 w-full cursor-pointer" 
      data-name="Button"
      onClick={onClick}
    >
      <StateLayer />
    </div>
  );
}

function Frame5({ onSendClick }: { onSendClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Button onClick={onSendClick} />
    </div>
  );
}

function Frame8({ onSendClick, email, onEmailChange, onEmailClear }: { onSendClick?: () => void; email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onEmailClear: () => void }) {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[64px] items-start left-1/2 top-[376.25px] w-[640px]">
      <Frame4 value={email} onChange={onEmailChange} onClear={onEmailClear} />
      <Frame5 onSendClick={onSendClick} />
    </div>
  );
}

function Frame2({ onSendClick, email, onEmailChange, onEmailClear }: { onSendClick?: () => void; email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onEmailClear: () => void }) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-gradient-to-b from-white h-[880px] left-[calc(50%+460px)] overflow-clip rounded-[40px] to-[rgba(255,255,255,0.5)] top-[calc(50%-0.25px)] via-[73.077%] via-[rgba(255,255,255,0.79)] w-[800px]">
      <Frame7 />
      <Frame8 onSendClick={onSendClick} email={email} onEmailChange={onEmailChange} onEmailClear={onEmailClear} />
      <p className="-translate-x-1/2 absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[calc(50%-6.63px)] text-[#1fa250] text-[40px] text-center top-[300.25px] tracking-[1.6px]">Forgot Password?</p>
    </div>
  );
}

export default function ForgotPassword({ onBackToHome, onSendResetPassword }: { onBackToHome?: () => void; onSendResetPassword?: () => void }) {
  const [email, setEmail] = useState("");

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleClearEmail = () => {
    setEmail("");
  };

  return (
    <div className="relative size-full" data-name="FORGOT PASSWORD" style={{ backgroundImage: "linear-gradient(119.358deg, rgb(19, 175, 119) 0%, rgb(164, 214, 107) 100%)" }}>
      <div className="absolute h-[1341.186px] left-[-91.78px] top-[-61.19px] w-[2011.779px]" data-name="10634801 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover opacity-20 pointer-events-none size-full scale-x-[-1]" src={img106348011} />
      </div>
      <Frame6 />
      <Frame />
      <Link onClick={onBackToHome} />
      <Frame2 onSendClick={onSendResetPassword} email={email} onEmailChange={handleEmailChange} onEmailClear={handleClearEmail} />
    </div>
  );
}