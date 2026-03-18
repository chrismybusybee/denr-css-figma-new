import svgPaths from "./svg-7m0i9bjm91";
import { useState, useRef, KeyboardEvent, ClipboardEvent } from "react";

function Close() {
  return (
    <div className="relative shrink-0 w-full" data-name="Close">
      <div className="flex flex-col items-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end p-[20px] relative w-full">
          <button className="block cursor-pointer h-[14px] opacity-30 relative shrink-0 w-[15px]" data-name="Icon - X Mark">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
              <path d={svgPaths.p6869680} fill="var(--fill-0, black)" id="X Mark" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function Bling() {
  return (
    <div className="absolute inset-[1.43%_20.37%_84.29%_70.37%]" data-name="bling">
      <div className="absolute inset-[-6.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5 22.5">
          <g id="bling">
            <path d="M11.25 1.25V7.25" id="Line" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M11.25 15.25V21.25" id="Line_2" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M1.25 11.25H7.25" id="Line_3" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M15.25 11.25H21.25" id="Line_4" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Bling1() {
  return (
    <div className="absolute bottom-[1.43%] left-[17.59%] right-3/4 top-[87.14%]" data-name="bling">
      <div className="absolute inset-[-7.81%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
          <g id="bling">
            <path d="M9.25 1.25V5.25" id="Line" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M9.25 13.25V17.25" id="Line_2" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M1.25 9.25H5.25" id="Line_3" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M13.25 9.25H17.25" id="Line_4" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute left-[58px] size-[100px] top-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <g id="Group 2267">
          <circle cx="50" cy="50" fill="var(--fill-0, #165575)" id="Ellipse 33" opacity="0.75" r="50" />
          <circle cx="50" cy="50" fill="var(--fill-0, #165575)" id="Ellipse 34" r="43.75" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[14.84%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 28.125">
        <g id="Group">
          <path d={svgPaths.p1bbf9aa2} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[14.84%_0]" data-name="Group">
      <Group1 />
    </div>
  );
}

function Mail() {
  return (
    <div className="absolute left-[88px] overflow-clip size-[40px] top-[50px]" data-name="mail (2) 1">
      <Group />
    </div>
  );
}

function Illustration1() {
  return (
    <div className="h-[140px] relative shrink-0 w-[216px]" data-name="Illustration">
      <div className="absolute inset-[20%_0_30%_0]" data-name="Background">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 216 70">
          <path d={svgPaths.p2e9f7400} fill="var(--fill-0, #F8F9FA)" id="Background" />
        </svg>
      </div>
      <Bling />
      <Bling1 />
      <Group2 />
      <Mail />
    </div>
  );
}

function Illustration() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[10px] relative shrink-0 w-[250px]" data-name="Illustration">
      <Illustration1 />
    </div>
  );
}

function Group3() {
  const [values, setValues] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    // Only allow single digit
    if (value.length > 1) return;
    
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    const newValues = [...values];
    
    for (let i = 0; i < pastedData.length && i < 6; i++) {
      newValues[i] = pastedData[i];
    }
    
    setValues(newValues);
    
    // Focus the next empty input or the last one
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="flex gap-[25.77px] items-center justify-center">
      {values.map((value, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={index === 0 ? handlePaste : undefined}
          className="border border-[#c6c6c6] border-solid rounded-[4px] size-[46.857px] text-center font-['Poppins:Regular',sans-serif] text-[24px] text-[#364153] focus:border-[#149d20] focus:outline-none"
        />
      ))}
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <Group3 />
      <p className="col-1 font-['Poppins:Light',sans-serif] leading-[1.5] ml-[19px] mt-[2px] not-italic relative row-1 text-[#878787] text-[28px]">|</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center leading-[0] pb-[20px] relative shrink-0 w-full" data-name="Text">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center not-italic relative shrink-0 text-[32px] text-black text-center tracking-[-0.5px] whitespace-nowrap">
        <p className="leading-[normal]">Check your email</p>
      </div>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[#6c757d] text-[14px] text-center tracking-[-0.32px] w-[min-content]">
        <p className="leading-[1.25] whitespace-pre-wrap">Enter the verification code sent to juandelacruz@email.com</p>
      </div>
      <Group4 />
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[#6c757d] text-[14px] text-center tracking-[-0.32px] w-[min-content]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[1.25]">Didn’t get a code?</span>
          <span className="leading-[1.25] text-[#006fff]">{` `}</span>
          <span className="decoration-solid leading-[1.25] text-[#006fff] underline">resend</span>
        </p>
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#149d20] h-[48px] relative rounded-[5px] shrink-0 w-full cursor-pointer" data-name="Button" onClick={onClick}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
          <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-white">Verify</p>
        </div>
      </div>
    </div>
  );
}

function Contents({ onVerifyClick }: { onVerifyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center pb-[40px] px-[60px] relative shrink-0" data-name="Contents">
      <Illustration />
      <Text />
      <Button onClick={onVerifyClick} />
    </div>
  );
}

export default function Modal({ onVerifyClick }: { onVerifyClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip relative rounded-[10px] size-full" data-name="Modal">
      <Close />
      <Contents onVerifyClick={onVerifyClick} />
    </div>
  );
}