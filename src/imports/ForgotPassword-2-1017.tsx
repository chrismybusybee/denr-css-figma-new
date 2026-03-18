import svgPaths from "./svg-xnbrsd5rr9";
import img106348011 from "figma:asset/8c72fdce59589c86cd8d81980ddcb4c152bb1489.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Frame10Logo from "./Frame1000003629-138-235";

function Frame9() {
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

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] items-center left-1/2 -translate-x-1/2 top-[80.25px]">
      <Frame10Logo />
    </div>
  );
}

function IconButton({ showPassword, onToggle }: { showPassword: boolean; onToggle: () => void }) {
  return (
    <div 
      className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px] cursor-pointer" 
      data-name="Icon Button"
      onClick={onToggle}
    >
      {showPassword ? (
        <EyeOff className="w-4 h-4 text-gray-600" />
      ) : (
        <Eye className="w-4 h-4 text-gray-600" />
      )}
    </div>
  );
}

function Icons({ showPassword, onToggle }: { showPassword: boolean; onToggle: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton showPassword={showPassword} onToggle={onToggle} />
    </div>
  );
}

function BaseInputMedium({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="h-[38px] relative rounded-[4px] shrink-0 w-full" data-name="_Base Input / Medium">
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-between pl-[13px] pr-[5px] py-[7px] relative size-full">
          <input
            type={showPassword ? "text" : "password"}
            value={value}
            onChange={onChange}
            className="flex-1 bg-transparent border-none outline-none font-['Montserrat:Regular',sans-serif] text-[14px] text-black"
            placeholder="Enter password"
          />
          <Icons showPassword={showPassword} onToggle={onToggle} />
        </div>
      </div>
    </div>
  );
}

function Input({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[478px]" data-name="Input">
      <BaseInputMedium showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame1({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex gap-[90px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">Password</p>
      </div>
      <Input showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame4({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame1 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame6({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start relative shrink-0 w-full">
      <Frame4 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Icon2({ showPassword }: { showPassword: boolean }) {
  return (
    <div className="opacity-60 relative shrink-0 size-[16px]" data-name="Icon">
      {showPassword ? (
        <EyeOff className="w-4 h-4 text-gray-600" />
      ) : (
        <Eye className="w-4 h-4 text-gray-600" />
      )}
    </div>
  );
}

function IconButton1({ showPassword, onToggle }: { showPassword: boolean; onToggle: () => void }) {
  return (
    <div 
      className="content-stretch flex items-center justify-center px-[6px] py-[10px] relative shrink-0 size-[20px] cursor-pointer" 
      data-name="Icon Button"
      onClick={onToggle}
    >
      <Icon2 showPassword={showPassword} />
    </div>
  );
}

function Icons1({ showPassword, onToggle }: { showPassword: boolean; onToggle: () => void }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="Icons">
      <IconButton1 showPassword={showPassword} onToggle={onToggle} />
    </div>
  );
}

function BaseInputMedium1({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="h-[38px] relative rounded-[4px] shrink-0 w-full" data-name="_Base Input / Medium">
      <div aria-hidden="true" className="absolute border border-[rgba(108,117,125,0.5)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex items-center justify-between pl-[13px] pr-[5px] py-[7px] relative size-full">
          <input
            type={showPassword ? "text" : "password"}
            value={value}
            onChange={onChange}
            className="flex-1 bg-transparent border-none outline-none font-['Montserrat:Regular',sans-serif] text-[14px] text-black"
            placeholder="Re-enter password"
          />
          <Icons1 showPassword={showPassword} onToggle={onToggle} />
        </div>
      </div>
    </div>
  );
}

function Input1({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[478px]" data-name="Input">
      <BaseInputMedium1 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame2({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-black text-center tracking-[0.1px] whitespace-nowrap">
        <p className="leading-[20px]">Re-enter Password</p>
      </div>
      <Input1 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame5({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame2 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame8({ showPassword, onToggle, value, onChange }: { showPassword: boolean; onToggle: () => void; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col h-[38px] items-start relative shrink-0 w-full">
      <Frame5 showPassword={showPassword} onToggle={onToggle} value={value} onChange={onChange} />
    </div>
  );
}

function Frame12({ 
  showPassword, 
  onTogglePassword, 
  password, 
  onPasswordChange,
  showReEnterPassword,
  onToggleReEnterPassword,
  reEnterPassword,
  onReEnterPasswordChange
}: { 
  showPassword: boolean; 
  onTogglePassword: () => void; 
  password: string; 
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showReEnterPassword: boolean;
  onToggleReEnterPassword: () => void;
  reEnterPassword: string;
  onReEnterPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame6 showPassword={showPassword} onToggle={onTogglePassword} value={password} onChange={onPasswordChange} />
      <Frame8 showPassword={showReEnterPassword} onToggle={onToggleReEnterPassword} value={reEnterPassword} onChange={onReEnterPasswordChange} />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Save New Password</p>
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

function Frame7({ onSaveClick }: { onSaveClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
      <Button onClick={onSaveClick} />
    </div>
  );
}

function Frame11({ 
  onSaveClick, 
  showPassword, 
  onTogglePassword, 
  password, 
  onPasswordChange,
  showReEnterPassword,
  onToggleReEnterPassword,
  reEnterPassword,
  onReEnterPasswordChange
}: { 
  onSaveClick?: () => void; 
  showPassword: boolean; 
  onTogglePassword: () => void; 
  password: string; 
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showReEnterPassword: boolean;
  onToggleReEnterPassword: () => void;
  reEnterPassword: string;
  onReEnterPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[64px] items-start left-1/2 top-[376.25px] w-[640px]">
      <Frame12 
        showPassword={showPassword} 
        onTogglePassword={onTogglePassword} 
        password={password} 
        onPasswordChange={onPasswordChange}
        showReEnterPassword={showReEnterPassword}
        onToggleReEnterPassword={onToggleReEnterPassword}
        reEnterPassword={reEnterPassword}
        onReEnterPasswordChange={onReEnterPasswordChange}
      />
      <Frame7 onSaveClick={onSaveClick} />
    </div>
  );
}

function Frame3({ 
  onSaveClick, 
  showPassword, 
  onTogglePassword, 
  password, 
  onPasswordChange,
  showReEnterPassword,
  onToggleReEnterPassword,
  reEnterPassword,
  onReEnterPasswordChange
}: { 
  onSaveClick?: () => void; 
  showPassword: boolean; 
  onTogglePassword: () => void; 
  password: string; 
  onPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showReEnterPassword: boolean;
  onToggleReEnterPassword: () => void;
  reEnterPassword: string;
  onReEnterPasswordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-gradient-to-b from-white h-[880px] left-[calc(50%+460px)] overflow-clip rounded-[40px] to-[rgba(255,255,255,0.5)] top-[calc(50%-0.25px)] via-[73.077%] via-[rgba(255,255,255,0.79)] w-[800px]">
      <Frame10 />
      <Frame11 
        onSaveClick={onSaveClick} 
        showPassword={showPassword} 
        onTogglePassword={onTogglePassword} 
        password={password} 
        onPasswordChange={onPasswordChange}
        showReEnterPassword={showReEnterPassword}
        onToggleReEnterPassword={onToggleReEnterPassword}
        reEnterPassword={reEnterPassword}
        onReEnterPasswordChange={onReEnterPasswordChange}
      />
      <p className="-translate-x-1/2 absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-1/2 text-[#1fa250] text-[40px] text-center top-[300.25px] tracking-[1.6px] whitespace-nowrap">Create New Password</p>
    </div>
  );
}

export default function ForgotPassword({ onBackToHome, onSavePassword }: { onBackToHome?: () => void; onSavePassword?: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showReEnterPassword, setShowReEnterPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [reEnterPassword, setReEnterPassword] = useState("");

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleReEnterPasswordVisibility = () => {
    setShowReEnterPassword(!showReEnterPassword);
  };

  return (
    <div className="relative size-full" data-name="FORGOT PASSWORD" style={{ backgroundImage: "linear-gradient(119.358deg, rgb(19, 175, 119) 0%, rgb(164, 214, 107) 100%)" }}>
      <div className="absolute h-[1341.186px] left-[-91.78px] top-[-61.19px] w-[2011.779px]" data-name="10634801 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover opacity-20 pointer-events-none size-full scale-x-[-1]" src={img106348011} />
      </div>
      <Frame9 />
      <Frame />
      <Link onClick={onBackToHome} />
      <Frame3 
        onSaveClick={onSavePassword} 
        showPassword={showPassword} 
        onTogglePassword={togglePasswordVisibility} 
        password={password} 
        onPasswordChange={(e) => setPassword(e.target.value)}
        showReEnterPassword={showReEnterPassword}
        onToggleReEnterPassword={toggleReEnterPasswordVisibility}
        reEnterPassword={reEnterPassword}
        onReEnterPasswordChange={(e) => setReEnterPassword(e.target.value)}
      />
    </div>
  );
}