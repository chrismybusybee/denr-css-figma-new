import React, { useState } from "react";
import svgPaths from "./svg-mq8e7wiyei";
import ModalComponent from "./Modal-162-785";
import ProfilePictureModal from "./Modal-201-29";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p10c17500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6654 8H3.33203" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px] whitespace-nowrap">Back</p>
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

function Container1() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px]" data-name="Button">
      <Container1 />
    </div>
  );
}

function Container({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start justify-between min-h-px min-w-px relative" data-name="Container">
      <Link onClick={onBackClick} />
      <Button />
    </div>
  );
}

function FeedbackForm1({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
    </div>
  );
}

function ButtonText({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 z-[1]" data-name="Button + Text">
      <div className="content-stretch flex gap-[10px] h-[48px] items-center justify-center px-[20px] relative rounded-[5px] shrink-0 cursor-pointer hover:opacity-80 transition-opacity" data-name="Button" onClick={onClick}>
        <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[5px]" />
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon > File">
          <div className="absolute inset-[45.83%_29.17%_29.17%_29.17%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 5">
              <path clipRule="evenodd" d={svgPaths.p138c1080} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[45.83%_45.83%_8.33%_45.83%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66667 9.16667">
              <path clipRule="evenodd" d={svgPaths.p2537700} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[8.34%_0.01%_19.21%_-0.02%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0017 14.4898">
              <path clipRule="evenodd" d={svgPaths.p2e28680} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
          <div className="absolute inset-[45.83%_29.17%_29.17%_29.17%]" data-name="Vector (Stroke)">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 5">
              <path clipRule="evenodd" d={svgPaths.p138c1080} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector (Stroke)" />
            </svg>
          </div>
        </div>
        <p className="font-['Montserrat:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#149d20] text-[18px] whitespace-nowrap">Upload new photo</p>
      </div>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#6c757d] text-[16px] tracking-[-0.32px] whitespace-nowrap">(.jpeg and .png supported - Max size: 10 mb)</p>
    </div>
  );
}

function PhotoButtonText({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[40px] isolate items-center overflow-clip relative rounded-[10px] shrink-0 w-[1203px]" data-name="Photo + Button + Text">
      <div className="flex items-center justify-center relative shrink-0 size-[166.351px] z-[2]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.56deg]">
          <div className="bg-[#d9d9d9] rounded-[100px] size-[164.755px]" data-name="unsplash:DItYlc26zVI" />
        </div>
      </div>
      <ButtonText onClick={onClick} />
    </div>
  );
}

function FeedbackForm2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">ADD NEW USER</p>
        <PhotoButtonText onClick={onClick} />
      </div>
    </div>
  );
}

function Card({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 onClick={onClick} />
      </div>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`First Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container5({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input value={value} onChange={onChange} placeholder="Enter first name" />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Middle Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input1({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 value={value} onChange={onChange} placeholder="Enter middle name" />
    </div>
  );
}

function Container4({ firstName, middleName, onFirstNameChange, onMiddleNameChange }: { firstName?: string; middleName?: string; onFirstNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onMiddleNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container5 value={firstName} onChange={onFirstNameChange} />
      <Container6 value={middleName} onChange={onMiddleNameChange} />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Last Name `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input2({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container8({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 value={value} onChange={onChange} placeholder="Enter last name" />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Suffix `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input3({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none"
          >
            <option value="" disabled>Select suffix</option>
            <option value="Jr.">Jr.</option>
            <option value="Sr.">Sr.</option>
            <option value="II">II</option>
            <option value="III">III</option>
            <option value="IV">IV</option>
            <option value="V">V</option>
          </select>
          <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1.5L6 6.5L11 1.5" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 value={value} onChange={onChange} placeholder="Enter suffix" />
    </div>
  );
}

function Container7({ lastName, suffix, onLastNameChange, onSuffixChange }: { lastName?: string; suffix?: string; onLastNameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onSuffixChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container8 value={lastName} onChange={onLastNameChange} />
      <Container9 value={suffix} onChange={onSuffixChange} />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Sex `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input4({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer"
          >
            <option value="" disabled>{placeholder || "Select sex"}</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container11({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 value={value} onChange={onChange} placeholder="Select sex" />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Birthdate `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input5({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="date"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 value={value} onChange={onChange} placeholder="Select birthdate" />
    </div>
  );
}

function Container10({ sex, birthdate, onSexChange, onBirthdateChange }: { sex?: string; birthdate?: string; onSexChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onBirthdateChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container11 value={sex} onChange={onSexChange} />
      <Container12 value={birthdate} onChange={onBirthdateChange} />
    </div>
  );
}

function PersonalInformation() {
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [sex, setSex] = useState("");
  const [birthdate, setBirthdate] = useState("");

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px] whitespace-nowrap">PERSONAL INFORMATION</p>
      <Container4 
        firstName={firstName}
        middleName={middleName}
        onFirstNameChange={(e) => setFirstName(e.target.value)}
        onMiddleNameChange={(e) => setMiddleName(e.target.value)}
      />
      <Container7 
        lastName={lastName}
        suffix={suffix}
        onLastNameChange={(e) => setLastName(e.target.value)}
        onSuffixChange={(e) => setSuffix(e.target.value)}
      />
      <Container10 
        sex={sex}
        birthdate={birthdate}
        onSexChange={(e) => setSex(e.target.value)}
        onBirthdateChange={(e) => setBirthdate(e.target.value)}
      />
    </div>
  );
}

function FeedbackForm3() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[1523px]" data-name="Card">
      <FeedbackForm3 />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Region `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input6({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer"
          >
            <option value="" disabled>{placeholder || "Select region"}</option>
            <option value="NCR">NCR - National Capital Region</option>
            <option value="CAR">CAR - Cordillera Administrative Region</option>
            <option value="Region I">Region I - Ilocos Region</option>
            <option value="Region II">Region II - Cagayan Valley</option>
            <option value="Region III">Region III - Central Luzon</option>
            <option value="Region IV-A">Region IV-A - CALABARZON</option>
            <option value="Region IV-B">Region IV-B - MIMAROPA</option>
            <option value="Region V">Region V - Bicol Region</option>
            <option value="Region VI">Region VI - Western Visayas</option>
            <option value="Region VII">Region VII - Central Visayas</option>
            <option value="Region VIII">Region VIII - Eastern Visayas</option>
            <option value="Region IX">Region IX - Zamboanga Peninsula</option>
            <option value="Region X">Region X - Northern Mindanao</option>
            <option value="Region XI">Region XI - Davao Region</option>
            <option value="Region XII">Region XII - SOCCSKSARGEN</option>
            <option value="Region XIII">Region XIII - Caraga</option>
            <option value="BARMM">BARMM - Bangsamoro Autonomous Region in Muslim Mindanao</option>
          </select>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container14({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input6 value={value} onChange={onChange} placeholder="Select region" />
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Province `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input7({ value, onChange, placeholder, disabled, selectedRegion }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string; disabled?: boolean; selectedRegion?: string }) {
  // Province mapping by region
  const provincesByRegion: { [key: string]: string[] } = {
    "NCR": ["Metro Manila"],
    "CAR": ["Abra", "Apayao", "Benguet", "Ifugao", "Kalinga", "Mountain Province"],
    "Region I": ["Ilocos Norte", "Ilocos Sur", "La Union", "Pangasinan"],
    "Region II": ["Batanes", "Cagayan", "Isabela", "Nueva Vizcaya", "Quirino"],
    "Region III": ["Aurora", "Bataan", "Bulacan", "Nueva Ecija", "Pampanga", "Tarlac", "Zambales"],
    "Region IV-A": ["Batangas", "Cavite", "Laguna", "Quezon", "Rizal"],
    "Region IV-B": ["Marinduque", "Occidental Mindoro", "Oriental Mindoro", "Palawan", "Romblon"],
    "Region V": ["Albay", "Camarines Norte", "Camarines Sur", "Catanduanes", "Masbate", "Sorsogon"],
    "Region VI": ["Aklan", "Antique", "Capiz", "Guimaras", "Iloilo", "Negros Occidental"],
    "Region VII": ["Bohol", "Cebu", "Negros Oriental", "Siquijor"],
    "Region VIII": ["Biliran", "Eastern Samar", "Leyte", "Northern Samar", "Samar", "Southern Leyte"],
    "Region IX": ["Zamboanga del Norte", "Zamboanga del Sur", "Zamboanga Sibugay"],
    "Region X": ["Bukidnon", "Camiguin", "Lanao del Norte", "Misamis Occidental", "Misamis Oriental"],
    "Region XI": ["Davao de Oro", "Davao del Norte", "Davao del Sur", "Davao Occidental", "Davao Oriental"],
    "Region XII": ["Cotabato", "Sarangani", "South Cotabato", "Sultan Kudarat"],
    "Region XIII": ["Agusan del Norte", "Agusan del Sur", "Dinagat Islands", "Surigao del Norte", "Surigao del Sur"],
    "BARMM": ["Basilan", "Lanao del Sur", "Maguindanao", "Sulu", "Tawi-Tawi"]
  };

  const provinces = selectedRegion ? provincesByRegion[selectedRegion] || [] : [];

  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            disabled={disabled || !selectedRegion}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>{placeholder || "Select province"}</option>
            {provinces.map((province) => (
              <option key={province} value={province}>{province}</option>
            ))}
          </select>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container15({ value, onChange, selectedRegion }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; selectedRegion?: string }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input7 value={value} onChange={onChange} placeholder="Select province" selectedRegion={selectedRegion} />
    </div>
  );
}

function Container13({ region, province, onRegionChange, onProvinceChange }: { region?: string; province?: string; onRegionChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onProvinceChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container14 value={region} onChange={onRegionChange} />
      <Container15 value={province} onChange={onProvinceChange} selectedRegion={region} />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`City/Municipality `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input8({ value, onChange, placeholder, disabled, selectedProvince }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string; disabled?: boolean; selectedProvince?: string }) {
  // Cities/Municipalities mapping by province
  const citiesByProvince: { [key: string]: string[] } = {
    // NCR
    "Metro Manila": ["Caloocan", "Las Piñas", "Makati", "Malabon", "Mandaluyong", "Manila", "Marikina", "Muntinlupa", "Navotas", "Parañaque", "Pasay", "Pasig", "Quezon City", "San Juan", "Taguig", "Valenzuela", "Pateros"],
    
    // CAR
    "Abra": ["Bangued", "Boliney", "Bucay", "Bucloc", "Daguioman", "Danglas", "Dolores", "La Paz", "Lacub", "Lagangilang", "Lagayan", "Langiden", "Licuan-Baay", "Luba", "Malibcong", "Manabo", "Peñarrubia", "Pidigan", "Pilar", "Sallapadan", "San Isidro", "San Juan", "San Quintin", "Tayum", "Tineg", "Tubo", "Villaviciosa"],
    "Apayao": ["Calanasan", "Conner", "Flora", "Kabugao", "Luna", "Pudtol", "Santa Marcela"],
    "Benguet": ["Baguio City", "Atok", "Bakun", "Bokod", "Buguias", "Itogon", "Kabayan", "Kapangan", "Kibungan", "La Trinidad", "Mankayan", "Sablan", "Tuba", "Tublay"],
    "Ifugao": ["Aguinaldo", "Alfonso Lista", "Asipulo", "Banaue", "Hingyon", "Hungduan", "Kiangan", "Lagawe", "Lamut", "Mayoyao", "Tinoc"],
    "Kalinga": ["Balbalan", "Lubuagan", "Pasil", "Pinukpuk", "Rizal", "Tabuk City", "Tanudan", "Tinglayan"],
    "Mountain Province": ["Barlig", "Bauko", "Besao", "Bontoc", "Natonin", "Paracelis", "Sabangan", "Sadanga", "Sagada", "Tadian"],
    
    // Region I
    "Ilocos Norte": ["Batac City", "Laoag City", "Adams", "Bacarra", "Badoc", "Bangui", "Banna", "Burgos", "Carasi", "Currimao", "Dingras", "Dumalneg", "Marcos", "Nueva Era", "Pagudpud", "Paoay", "Pasuquin", "Piddig", "Pinili", "San Nicolas", "Sarrat", "Solsona", "Vintar"],
    "Ilocos Sur": ["Candon City", "Vigan City", "Alilem", "Banayoyo", "Bantay", "Burgos", "Cabugao", "Caoayan", "Cervantes", "Galimuyod", "Gregorio del Pilar", "Lidlidda", "Magsingal", "Nagbukel", "Narvacan", "Quirino", "Salcedo", "San Emilio", "San Esteban", "San Ildefonso", "San Juan", "San Vicente", "Santa", "Santa Catalina", "Santa Cruz", "Santa Lucia", "Santa Maria", "Santiago", "Santo Domingo", "Sigay", "Sinait", "Sugpon", "Suyo", "Tagudin"],
    "La Union": ["San Fernando City", "Agoo", "Aringay", "Bacnotan", "Bagulin", "Balaoan", "Bangar", "Bauang", "Burgos", "Caba", "Luna", "Naguilian", "Pugo", "Rosario", "San Gabriel", "San Juan", "Santo Tomas", "Santol", "Sudipen", "Tubao"],
    "Pangasinan": ["Alaminos City", "Dagupan City", "San Carlos City", "Urdaneta City", "Agno", "Aguilar", "Alcala", "Anda", "Asingan", "Balungao", "Bani", "Basista", "Bautista", "Bayambang", "Binalonan", "Binmaley", "Bolinao", "Bugallon", "Burgos", "Calasiao", "Dasol", "Infanta", "Labrador", "Laoac", "Lingayen", "Mabini", "Malasiqui", "Manaoag", "Mangaldan", "Mangatarem", "Mapandan", "Natividad", "Pozorrubio", "Rosales", "San Fabian", "San Jacinto", "San Manuel", "San Nicolas", "San Quintin", "Santa Barbara", "Santa Maria", "Santo Tomas", "Sison", "Sual", "Tayug", "Umingan", "Urbiztondo", "Villasis"],
    
    // Region II
    "Batanes": ["Basco", "Itbayat", "Ivana", "Mahatao", "Sabtang", "Uyugan"],
    "Cagayan": ["Tuguegarao City", "Abulug", "Alcala", "Allacapan", "Amulung", "Aparri", "Baggao", "Ballesteros", "Buguey", "Calayan", "Camalaniugan", "Claveria", "Enrile", "Gattaran", "Gonzaga", "Iguig", "Lal-lo", "Lasam", "Pamplona", "Peñablanca", "Piat", "Rizal", "Sanchez-Mira", "Santa Ana", "Santa Praxedes", "Santa Teresita", "Santo Niño", "Solana", "Tuao"],
    "Isabela": ["Cauayan City", "Ilagan City", "Santiago City", "Alicia", "Angadanan", "Aurora", "Benito Soliven", "Burgos", "Cabagan", "Cabatuan", "Cordon", "Delfin Albano", "Dinapigue", "Divilacan", "Echague", "Gamu", "Jones", "Luna", "Maconacon", "Mallig", "Naguilian", "Palanan", "Quezon", "Quirino", "Ramon", "Reina Mercedes", "Roxas", "San Agustin", "San Guillermo", "San Isidro", "San Manuel", "San Mariano", "San Mateo", "San Pablo", "Santa Maria", "Santo Tomas", "Tumauini"],
    "Nueva Vizcaya": ["Ambaguio", "Aritao", "Bagabag", "Bambang", "Bayombong", "Diadi", "Dupax del Norte", "Dupax del Sur", "Kasibu", "Kayapa", "Quezon", "Santa Fe", "Solano", "Villaverde", "Alfonso Castañeda"],
    "Quirino": ["Cabarroguis", "Aglipay", "Diffun", "Maddela", "Nagtipunan", "Saguday"],
    
    // Region III
    "Aurora": ["Baler", "Casiguran", "Dilasag", "Dinalungan", "Dingalan", "Dipaculao", "Maria Aurora", "San Luis"],
    "Bataan": ["Balanga City", "Abucay", "Bagac", "Dinalupihan", "Hermosa", "Limay", "Mariveles", "Morong", "Orani", "Orion", "Pilar", "Samal"],
    "Bulacan": ["Malolos City", "Meycauayan City", "San Jose del Monte City", "Angat", "Balagtas", "Baliuag", "Bocaue", "Bulakan", "Bustos", "Calumpit", "Doña Remedios Trinidad", "Guiguinto", "Hagonoy", "Marilao", "Norzagaray", "Obando", "Pandi", "Paombong", "Plaridel", "Pulilan", "San Ildefonso", "San Miguel", "San Rafael", "Santa Maria"],
    "Nueva Ecija": ["Cabanatuan City", "Gapan City", "Palayan City", "San Jose City", "Science City of Muñoz", "Aliaga", "Bongabon", "Cabiao", "Carranglan", "Cuyapo", "Gabaldon", "General Mamerto Natividad", "General Tinio", "Guimba", "Jaen", "Laur", "Licab", "Llanera", "Lupao", "Nampicuan", "Pantabangan", "Peñaranda", "Quezon", "Rizal", "San Antonio", "San Isidro", "San Leonardo", "Santa Rosa", "Santo Domingo", "Talavera", "Talugtug", "Zaragoza"],
    "Pampanga": ["Angeles City", "San Fernando City", "Apalit", "Arayat", "Bacolor", "Candaba", "Floridablanca", "Guagua", "Lubao", "Mabalacat City", "Macabebe", "Magalang", "Masantol", "Mexico", "Minalin", "Porac", "San Luis", "San Simon", "Santa Ana", "Santa Rita", "Santo Tomas", "Sasmuan"],
    "Tarlac": ["Tarlac City", "Anao", "Bamban", "Camiling", "Capas", "Concepcion", "Gerona", "La Paz", "Mayantoc", "Moncada", "Paniqui", "Pura", "Ramos", "San Clemente", "San Jose", "San Manuel", "Santa Ignacia", "Victoria"],
    "Zambales": ["Olongapo City", "Botolan", "Cabangan", "Candelaria", "Castillejos", "Iba", "Masinloc", "Palauig", "San Antonio", "San Felipe", "San Marcelino", "San Narciso", "Santa Cruz", "Subic"],
    
    // Region IV-A (CALABARZON)
    "Batangas": ["Batangas City", "Lipa City", "Tanauan City", "Agoncillo", "Alitagtag", "Balayan", "Balete", "Bauan", "Calaca", "Calatagan", "Cuenca", "Ibaan", "Laurel", "Lemery", "Lian", "Lobo", "Mabini", "Malvar", "Mataas na Kahoy", "Nasugbu", "Padre Garcia", "Rosario", "San Jose", "San Juan", "San Luis", "San Nicolas", "San Pascual", "Santa Teresita", "Santo Tomas", "Taal", "Talisay", "Taysan", "Tingloy", "Tuy"],
    "Cavite": ["Bacoor City", "Cavite City", "Dasmariñas City", "General Trias City", "Imus City", "Tagaytay City", "Trece Martires City", "Alfonso", "Amadeo", "Carmona", "General Emilio Aguinaldo", "Indang", "Kawit", "Magallanes", "Maragondon", "Mendez", "Naic", "Noveleta", "Rosario", "Silang", "Tanza", "Ternate"],
    "Laguna": ["Biñan City", "Calamba City", "San Pablo City", "San Pedro City", "Santa Rosa City", "Alaminos", "Bay", "Cabuyao City", "Calauan", "Cavinti", "Famy", "Kalayaan", "Liliw", "Los Baños", "Luisiana", "Lumban", "Mabitac", "Magdalena", "Majayjay", "Nagcarlan", "Paete", "Pagsanjan", "Pakil", "Pangil", "Pila", "Rizal", "San Pedro", "Santa Cruz", "Santa Maria", "Siniloan", "Victoria"],
    "Quezon": ["Lucena City", "Tayabas City", "Agdangan", "Alabat", "Atimonan", "Buenavista", "Burdeos", "Calauag", "Candelaria", "Catanauan", "Dolores", "General Luna", "General Nakar", "Guinayangan", "Gumaca", "Infanta", "Jomalig", "Lopez", "Lucban", "Macalelon", "Mauban", "Mulanay", "Padre Burgos", "Pagbilao", "Panukulan", "Patnanungan", "Perez", "Pitogo", "Plaridel", "Polillo", "Quezon", "Real", "Sampaloc", "San Andres", "San Antonio", "San Francisco", "San Narciso", "Sariaya", "Tagkawayan", "Tiaong", "Unisan"],
    "Rizal": ["Antipolo City", "Angono", "Baras", "Binangonan", "Cainta", "Cardona", "Jalajala", "Morong", "Pililla", "Rodriguez", "San Mateo", "Tanay", "Taytay", "Teresa"],
    
    // Region IV-B (MIMAROPA)
    "Marinduque": ["Boac", "Buenavista", "Gasan", "Mogpog", "Santa Cruz", "Torrijos"],
    "Occidental Mindoro": ["Abra de Ilog", "Calintaan", "Looc", "Lubang", "Magsaysay", "Mamburao", "Paluan", "Rizal", "Sablayan", "San Jose", "Santa Cruz"],
    "Oriental Mindoro": ["Calapan City", "Baco", "Bansud", "Bongabong", "Bulalacao", "Gloria", "Mansalay", "Naujan", "Pinamalayan", "Pola", "Puerto Galera", "Roxas", "San Teodoro", "Socorro", "Victoria"],
    "Palawan": ["Puerto Princesa City", "Aborlan", "Agutaya", "Araceli", "Balabac", "Bataraza", "Brooke's Point", "Busuanga", "Cagayancillo", "Coron", "Culion", "Cuyo", "Dumaran", "El Nido", "Kalayaan", "Linapacan", "Magsaysay", "Narra", "Quezon", "Rizal", "Roxas", "San Vicente", "Sofronio Española", "Taytay"],
    "Romblon": ["Alcantara", "Banton", "Cajidiocan", "Calatrava", "Concepcion", "Corcuera", "Ferrol", "Looc", "Magdiwang", "Odiongan", "Romblon", "San Agustin", "San Andres", "San Fernando", "San Jose", "Santa Fe", "Santa Maria"],
    
    // Region V (Bicol)
    "Albay": ["Legazpi City", "Ligao City", "Tabaco City", "Bacacay", "Camalig", "Daraga", "Guinobatan", "Jovellar", "Libon", "Malilipot", "Malinao", "Manito", "Oas", "Pio Duran", "Polangui", "Rapu-Rapu", "Santo Domingo", "Tiwi"],
    "Camarines Norte": ["Basud", "Capalonga", "Daet", "Jose Panganiban", "Labo", "Mercedes", "Paracale", "San Lorenzo Ruiz", "San Vicente", "Santa Elena", "Talisay", "Vinzons"],
    "Camarines Sur": ["Iriga City", "Naga City", "Baao", "Balatan", "Bato", "Bombon", "Buhi", "Bula", "Cabusao", "Calabanga", "Camaligan", "Canaman", "Caramoan", "Del Gallego", "Gainza", "Garchitorena", "Goa", "Lagonoy", "Libmanan", "Lupi", "Magarao", "Milaor", "Minalabac", "Nabua", "Ocampo", "Pamplona", "Pasacao", "Pili", "Presentacion", "Ragay", "Sagñay", "San Fernando", "San Jose", "Sipocot", "Siruma", "Tigaon", "Tinambac"],
    "Catanduanes": ["Virac", "Bagamanoc", "Baras", "Bato", "Caramoran", "Gigmoto", "Pandan", "Panganiban", "San Andres", "San Miguel", "Viga"],
    "Masbate": ["Masbate City", "Aroroy", "Baleno", "Balud", "Batuan", "Cataingan", "Cawayan", "Claveria", "Dimasalang", "Esperanza", "Mandaon", "Milagros", "Mobo", "Monreal", "Palanas", "Pio V. Corpuz", "Placer", "San Fernando", "San Jacinto", "San Pascual", "Uson"],
    "Sorsogon": ["Sorsogon City", "Barcelona", "Bulan", "Bulusan", "Casiguran", "Castilla", "Donsol", "Gubat", "Irosin", "Juban", "Magallanes", "Matnog", "Pilar", "Prieto Diaz", "Santa Magdalena"],
    
    // Region VI (Western Visayas)
    "Aklan": ["Altavas", "Balete", "Banga", "Batan", "Buruanga", "Ibajay", "Kalibo", "Lezo", "Libacao", "Madalag", "Makato", "Malay", "Malinao", "Nabas", "New Washington", "Numancia", "Tangalan"],
    "Antique": ["Anini-y", "Barbaza", "Belison", "Bugasong", "Caluya", "Culasi", "Hamtic", "Laua-an", "Libertad", "Pandan", "Patnongon", "San Jose", "San Remigio", "Sebaste", "Sibalom", "Tibiao", "Tobias Fornier", "Valderrama"],
    "Capiz": ["Roxas City", "Cuartero", "Dao", "Dumalag", "Dumarao", "Ivisan", "Jamindan", "Maayon", "Mambusao", "Panay", "Panitan", "Pilar", "Pontevedra", "President Roxas", "Sapi-an", "Sigma", "Tapaz"],
    "Guimaras": ["Buenavista", "Jordan", "Nueva Valencia", "San Lorenzo", "Sibunag"],
    "Iloilo": ["Iloilo City", "Passi City", "Ajuy", "Alimodian", "Anilao", "Badiangan", "Balasan", "Banate", "Barotac Nuevo", "Barotac Viejo", "Batad", "Bingawan", "Cabatuan", "Calinog", "Carles", "Concepcion", "Dingle", "Dueñas", "Dumangas", "Estancia", "Guimbal", "Igbaras", "Janiuay", "Lambunao", "Leganes", "Lemery", "Leon", "Maasin", "Miagao", "Mina", "New Lucena", "Oton", "Pavia", "Pototan", "San Dionisio", "San Enrique", "San Joaquin", "San Miguel", "San Rafael", "Santa Barbara", "Sara", "Tigbauan", "Tubungan", "Zarraga"],
    "Negros Occidental": ["Bacolod City", "Bago City", "Cadiz City", "Escalante City", "Himamaylan City", "Kabankalan City", "La Carlota City", "Sagay City", "San Carlos City", "Silay City", "Sipalay City", "Talisay City", "Victorias City", "Binalbagan", "Calatrava", "Candoni", "Cauayan", "Enrique B. Magalona", "Hinigaran", "Hinoba-an", "Ilog", "Isabela", "La Castellana", "Manapla", "Moises Padilla", "Murcia", "Pontevedra", "Pulupandan", "Salvador Benedicto", "San Enrique", "Toboso", "Valladolid"],
    
    // Region VII (Central Visayas) - Partial list continued
    "Bohol": ["Tagbilaran City", "Alburquerque", "Alicia", "Anda", "Antequera", "Baclayon", "Balilihan", "Batuan", "Bien Unido", "Bilar", "Buenavista", "Calape", "Candijay", "Carmen", "Catigbian", "Clarin", "Corella", "Cortes", "Dagohoy", "Danao", "Dauis", "Dimiao", "Duero", "Garcia Hernandez", "Getafe", "Guindulman", "Inabanga", "Jagna", "Lila", "Loay", "Loboc", "Loon", "Mabini", "Maribojoc", "Panglao", "Pilar", "President Carlos P. Garcia", "Sagbayan", "San Isidro", "San Miguel", "Sevilla", "Sierra Bullones", "Sikatuna", "Talibon", "Trinidad", "Tubigon", "Ubay", "Valencia"],
    "Cebu": ["Cebu City", "Carcar City", "Danao City", "Lapu-Lapu City", "Mandaue City", "Naga City", "Talisay City", "Toledo City", "Alcantara", "Alcoy", "Alegria", "Aloguinsan", "Argao", "Asturias", "Badian", "Balamban", "Bantayan", "Barili", "Bogo City", "Boljoon", "Borbon", "Carmen", "Catmon", "Compostela", "Consolacion", "Cordova", "Daanbantayan", "Dalaguete", "Dumanjug", "Ginatilan", "Liloan", "Madridejos", "Malabuyoc", "Medellin", "Minglanilla", "Moalboal", "Oslob", "Pilar", "Pinamungajan", "Poro", "Ronda", "Samboan", "San Fernando", "San Francisco", "San Remigio", "Santa Fe", "Santander", "Sibonga", "Sogod", "Tabogon", "Tabuelan", "Tuburan", "Tudela"],
    "Negros Oriental": ["Bais City", "Bayawan City", "Canlaon City", "Dumaguete City", "Guihulngan City", "Tanjay City", "Amlan", "Ayungon", "Bacong", "Basay", "Bindoy", "Dauin", "Jimalalud", "La Libertad", "Mabinay", "Manjuyod", "Pamplona", "San Jose", "Santa Catalina", "Siaton", "Sibulan", "Tayasan", "Valencia", "Vallehermoso", "Zamboanguita"],
    "Siquijor": ["Enrique Villanueva", "Larena", "Lazi", "Maria", "San Juan", "Siquijor"],
    
    // Remaining regions abbreviated for space - following same pattern
    "Biliran": ["Naval", "Almeria", "Biliran", "Cabucgayan", "Caibiran", "Culaba", "Kawayan", "Maripipi"],
    "Eastern Samar": ["Borongan City", "Arteche", "Balangiga", "Balangkayan", "Can-avid", "Dolores"],
    "Leyte": ["Tacloban City", "Baybay City", "Ormoc City", "Abuyog", "Alangalang"],
    "Northern Samar": ["Catarman", "Allen", "Biri", "Bobon", "Capul"],
    "Samar": ["Calbayog City", "Catbalogan City", "Almagro", "Basey"],
    "Southern Leyte": ["Maasin City", "Anahawan", "Bontoc", "Hinunangan"],
    "Zamboanga del Norte": ["Dapitan City", "Dipolog City", "Baliguian"],
    "Zamboanga del Sur": ["Pagadian City", "Zamboanga City", "Aurora"],
    "Zamboanga Sibugay": ["Ipil", "Alicia", "Buug"],
    "Bukidnon": ["Malaybalay City", "Valencia City", "Baungon"],
    "Camiguin": ["Mambajao", "Catarman", "Guinsiliban"],
    "Lanao del Norte": ["Iligan City", "Bacolod", "Baloi"],
    "Misamis Occidental": ["Oroquieta City", "Ozamiz City", "Tangub City"],
    "Misamis Oriental": ["Cagayan de Oro City", "Gingoog City", "Alubijid"],
    "Davao de Oro": ["Nabunturan", "Compostela", "Laak"],
    "Davao del Norte": ["Tagum City", "Panabo City", "Samal City"],
    "Davao del Sur": ["Digos City", "Bansalan", "Hagonoy"],
    "Davao Occidental": ["Malita", "Don Marcelino", "Jose Abad Santos"],
    "Davao Oriental": ["Mati City", "Baganga", "Banaybanay"],
    "Cotabato": ["Kidapawan City", "Alamada", "Aleosan"],
    "Sarangani": ["Alabel", "Glan", "Kiamba"],
    "South Cotabato": ["General Santos City", "Koronadal City", "Banga"],
    "Sultan Kudarat": ["Tacurong City", "Bagumbayan", "Columbio"],
    "Agusan del Norte": ["Butuan City", "Cabadbaran City", "Buenavista"],
    "Agusan del Sur": ["Bayugan City", "Bunawan", "Esperanza"],
    "Dinagat Islands": ["Basilisa", "Cagdianao", "Dinagat"],
    "Surigao del Norte": ["Surigao City", "Alegria", "Bacuag"],
    "Surigao del Sur": ["Bislig City", "Tandag City", "Barobo"],
    "Basilan": ["Isabela City", "Lamitan City", "Akbar"],
    "Lanao del Sur": ["Marawi City", "Bacolod-Kalawi", "Balabagan"],
    "Maguindanao": ["Cotabato City", "Ampatuan", "Barira"],
    "Sulu": ["Jolo", "Banguingui", "Hadji Panglima Tahil"],
    "Tawi-Tawi": ["Bongao", "Languyan", "Mapun"]
  };

  const cities = selectedProvince ? citiesByProvince[selectedProvince] || [] : [];

  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            disabled={disabled || !selectedProvince}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>{placeholder || "Select city/municipality"}</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container17({ value, onChange, selectedProvince }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; selectedProvince?: string }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input8 value={value} onChange={onChange} placeholder="Select city/municipality" selectedProvince={selectedProvince} />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Barangay `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input9({ value, onChange, placeholder, disabled, selectedCity }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; placeholder?: string; disabled?: boolean; selectedCity?: string }) {
  // Barangays mapping by city/municipality (representative sample of major cities)
  const barangaysByCity: { [key: string]: string[] } = {
    // NCR - Metro Manila
    "Manila": ["Ermita", "Intramuros", "Malate", "Paco", "Pandacan", "Port Area", "Quiapo", "Sampaloc", "San Miguel", "San Nicolas", "Santa Ana", "Santa Cruz", "Santa Mesa", "Tondo", "Binondo"],
    "Quezon City": ["Bagong Pag-asa", "Bahay Toro", "Balingasa", "Bungad", "Commonwealth", "Culiat", "Kamuning", "Loyola Heights", "Novaliches", "Project 4", "Project 6", "Project 8", "San Bartolome", "Santa Cruz", "Tatalon", "U.P. Campus", "Veterans Village", "West Triangle"],
    "Makati": ["Bel-Air", "Carmona", "Cembo", "Comembo", "Dasmariñas", "East Rembo", "Forbes Park", "Guadalupe Nuevo", "Guadalupe Viejo", "Kasilawan", "La Paz", "Magallanes", "Olympia", "Palanan", "Pembo", "Pinagkaisahan", "Pio del Pilar", "Poblacion", "Rockwell", "San Antonio", "San Isidro", "San Lorenzo", "Santa Cruz", "Singkamas", "Tejeros", "Urdaneta", "Valenzuela"],
    "Pasig": ["Bagong Ilog", "Bagong Katipunan", "Bambang", "Buting", "Caniogan", "Dela Paz", "Kalawaan", "Kapasigan", "Kapitolyo", "Malinao", "Manggahan", "Maybunga", "Oranbo", "Palatiw", "Pinagbuhatan", "Pineda", "Rosario", "Sagad", "San Antonio", "San Joaquin", "San Jose", "San Miguel", "San Nicolas", "Santa Cruz", "Santa Lucia", "Santa Rosa", "Santo Tomas", "Santolan", "Sumilang", "Ugong"],
    "Taguig": ["Bagumbayan", "Bambang", "Calzada", "Central Bicutan", "Central Signal Village", "Fort Bonifacio", "Hagonoy", "Ibayo-Tipas", "Katuparan", "Ligid-Tipas", "Lower Bicutan", "Maharlika Village", "Napindan", "New Lower Bicutan", "North Daang Hari", "North Signal Village", "Palingon", "Pinagsama", "San Miguel", "Santa Ana", "South Daang Hari", "South Signal Village", "Tanyag", "Tuktukan", "Ususan", "Upper Bicutan", "Wawa", "Western Bicutan"],
    "Mandaluyong": ["Addition Hills", "Bagong Silang", "Barangka Drive", "Barangka Ibaba", "Barangka Ilaya", "Barangka Itaas", "Buayang Bato", "Burol", "Daang Bakal", "Hagdang Bato Itaas", "Hagdang Bato Libis", "Harapin ang Bukas", "Highway Hills", "Hulo", "Mabini-J. Rizal", "Malamig", "Mauway", "Namayan", "New Zañiga", "Old Zañiga", "Pag-asa", "Plainview", "Pleasant Hills", "Poblacion", "San Jose", "Vergara", "Wack-Wack Greenhills"],
    "Caloocan": ["Bagong Silang", "Bagumbong", "Barangka", "Fiscal", "Grace Park", "Kaunlaran", "Maypajo", "Maysilo", "Sangandaan", "Tala", "Bagong Barrio", "Camarin", "Kaybiga", "Novaliches North", "Novaliches Proper"],
    "Pasay": ["Baclaran", "F.B. Harrison", "Libertad", "Malibay", "Maricaban", "Pasay City Proper", "San Isidro", "San Rafael", "San Roque", "Santa Clara", "Santo Niño", "Tramo", "Villamor", "Zone 1", "Zone 14", "Zone 19"],
    "Parañaque": ["B.F. Homes", "Baclaran", "Don Bosco", "Don Galo", "La Huerta", "Marcelo Green", "Merville", "Moonwalk", "San Antonio", "San Dionisio", "San Isidro", "San Martin de Porres", "Santo Niño", "Sun Valley", "Tambo", "Vitalez"],
    "Las Piñas": ["Almanza Uno", "Almanza Dos", "B.F. International", "Daniel Fajardo", "Elias Aldana", "Ilaya", "Manuyo Uno", "Manuyo Dos", "Pamplona Uno", "Pamplona Dos", "Pamplona Tres", "Pilar", "Pulang Lupa Uno", "Pulang Lupa Dos", "Talon Uno", "Talon Dos", "Talon Tres", "Talon Cuatro", "Talon Singko"],
    "Muntinlupa": ["Alabang", "Bayanan", "Buli", "Cupang", "Poblacion", "Putatan", "Sucat", "Tunasan", "Ayala Alabang"],
    
    // Major Provincial Cities
    "Cebu City": ["Apas", "Banilad", "Basak Pardo", "Basak San Nicolas", "Binaliw", "Capitol Site", "Carreta", "Cogon Pardo", "Cogon Ramos", "Day-as", "Duljo-Fatima", "Ermita", "Guadalupe", "Kamputhaw", "Kasambagan", "Kinasang-an", "Labangon", "Lahug", "Lorega-San Miguel", "Mabolo", "Malubog", "Mambaling", "Pahina Central", "Pardo", "Pasil", "Pit-os", "Poblacion Pardo", "Pung-ol-Sibugay", "Punta Princesa", "Sambag I", "Sambag II", "San Antonio", "San Jose", "San Nicolas Proper", "Santa Cruz", "Santo Niño", "Sapangdaku", "Suba", "T. Padilla", "Talamban", "Tejero", "Tinago", "Tisa", "Zapatera"],
    "Davao City": ["Agdao", "Bago Aplaya", "Bago Gallera", "Bago Oshiro", "Baliok", "Bangkas Heights", "Buhangin", "Bunawan", "Cabantian", "Calinan", "Catalunan Grande", "Catalunan Pequeño", "Communal", "Daliao", "Ecoland", "Indangan", "Lanang", "Leon Garcia", "Ma-a", "Maa", "Matina Aplaya", "Matina Biao", "Matina Crossing", "Matina Pangi", "Mintal", "Panacan", "Poblacion", "San Antonio", "Sasa", "Talomo", "Tibungco", "Toril", "Tugbok", "Ula"],
    "Baguio City": ["A-Z-K-C-O", "Alfonso Tabora", "Aurora Hill Proper", "Bakakeng Central", "Bakakeng North", "Bal-Marcoville", "Balsigan", "Bayan Park East", "Bayan Park Village", "Bayan Park West", "Brookside", "Brookspoint", "Cabinet Hill-Teachers Camp", "Camp 7", "Camp 8", "Camp Allen", "Campo Filipino", "City Camp Central", "City Camp Proper", "Country Club Village", "DPS Area", "Engineers' Hill", "Fairview Village", "Gibraltar", "Greenwater Village", "Guisad Central", "Happy Hollow", "Harrison-Claudio Carantes", "Holy Ghost Extension", "Holy Ghost Proper", "Irisan", "Kagitingan", "Kayang-Hilltop", "Kias", "Legarda-Burnham-Kisad", "Loakan Proper", "Lourdes Subdivision", "Lucnab", "Malcolm Square-Perfecto", "Manuel A. Roxas", "Middle Quezon Hill", "Military Cut-off", "Mines View Park", "New Lucban", "Outlook Drive", "Pacdal", "Padre Burgos", "Padre Zamora", "Phil-Am", "Pinget", "Pinsao Proper", "Quezon Hill Proper", "Rock Quarry", "Saint Joseph Village", "Salud Mitra", "San Antonio Village", "San Luis Village", "San Roque Village", "San Vicente", "Santa Escolastica", "Santo Rosario", "Scout Barrio", "Session Road Area", "South Drive"],
    "Iloilo City": ["Arevalo", "City Proper", "Jaro", "La Paz", "Mandurriao", "Molo", "Baluarte", "Benedicto", "Bolilao", "Danao", "Dungon A", "Dungon B", "Fajardo", "Filipino", "Fundidor", "Habog-habog Salvacion", "Hipodromo", "Javellana", "Kasing-kasing", "Laguda", "Lanit", "Lopez Jaena Norte", "Lopez Jaena Sur", "M. H. del Pilar", "Mabolo-Delgado", "Monica Blumentritt", "Nabitasan", "Obrero-Lapuz", "Ortiz", "Our Lady of Fatima", "Our Lady of Lourdes", "Poblacion Molo", "Quintin Salas", "Rizal Estanzuela", "Rizal Ibarra", "Roxas Village", "Sampaguita", "San Felix", "San Isidro", "San Jose", "San Juan", "San Nicolas", "San Pedro", "San Rafael", "San Roque", "San Vicente", "Santa Cruz", "Santa Rosa", "Santo Domingo", "Santo Niño Norte", "Santo Niño Sur", "Seminario", "Tabuc Suba", "Tacas", "Tagbac", "Taytay Zone II", "Taytay Zone III", "Villa Anita"],
    "Cagayan de Oro": ["Agusan", "Balubal", "Balulang", "Barangay 1", "Barangay 10", "Barangay 20", "Barangay 30", "Barangay 40", "Bayabas", "Bayanga", "Besigan", "Bonbon", "Bugo", "Bulua", "Camaman-an", "Canito-an", "Carmen", "Consolacion", "Cugman", "Dansolihon", "F. S. Catanico", "Gusa", "Indahag", "Iponan", "Kauswagan", "Lapasan", "Lumbia", "Macabalan", "Macasandig", "Mambuaya", "Nazareth", "Pagalungan", "Pagatpat", "Patag", "Pigsag-an", "Puerto", "Puntod", "San Simon", "Tablon", "Taglimao", "Taguanao", "Tignapoloan", "Tuburan", "Tumpagon"],
    "Zamboanga City": ["Arena Blanco", "Ayala", "Baliwasan", "Baluno", "Boalan", "Bolong", "Buenavista", "Bunguiao", "Cabaluay", "Cabatangan", "Cacao", "Calabasa", "Calarian", "Camino Nuevo", "Campo Islam", "Canelar", "Capisan", "Cawit", "Culianan", "Curuan", "Dita", "Divisoria", "Guisao", "Guiwan", "La Paz", "Labuan", "Lamisahan", "Landang Gua", "Landang Laum", "Lanzones", "Lapakan", "Licomo", "Limaong", "Limpapa", "Lubigan", "Lumayang", "Lumbangan", "Lunzuran", "Maasin", "Malagutay", "Mampang", "Manalipa", "Mangusu", "Manicahan", "Mariki", "Mercedes", "Muti", "Pamucutan", "Pangapuyan", "Panubigan", "Pasonanca", "Patalon", "Putik", "Quiniput", "Recodo", "Rio Hondo", "Salaan", "San Jose Cawa-cawa", "San Jose Gusu", "San Roque", "Sangali", "Santa Barbara", "Santa Catalina", "Santa Maria", "Santo Niño", "Talon-talon", "Tetuan", "Tigbalabag", "Tolosa", "Tugbungan", "Tumaga", "Victoria", "Vitali", "Zambowood", "Zone I", "Zone II", "Zone III", "Zone IV"],
    "Bacolod City": ["Alangilan", "Alijis", "Banago", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Barangay 6", "Bata", "Cabug", "Estefania", "Felisa", "Granada", "Handumanan", "Mandalagan", "Mansilingan", "Montevista", "Pahanocoy", "Punta Taytay", "Singcang-Airport", "Sum-ag", "Taculing", "Tangub", "Villamonte"],
    
    // Sample municipalities
    "Baler": ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5", "Buhangin", "Calabuanan", "Obligacion", "Pingit", "Reserva", "Sabang", "Suclayin", "Zabali"],
    "Bangued": ["Agtangao", "Angad", "Bangbangar", "Bañacao", "Cabuloan", "Calaba", "Dangdangla", "Lingtan", "Lipcan", "Lubong", "Macarcarmay", "Macray", "Malita", "Palao", "San Antonio", "Santa Rosa", "Sappaac", "Zone 1", "Zone 2", "Zone 3", "Zone 4", "Zone 5", "Zone 6", "Zone 7"],
    "La Trinidad": ["Alapang", "Alno", "Ambiong", "Bahong", "Balili", "Beckel", "Bineng", "Cruz", "Lubas", "Pico", "Poblacion", "Puguis", "Shilan", "Tawang", "Wangal"]
  };

  const barangays = selectedCity ? barangaysByCity[selectedCity] || [] : [];

  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <select
            value={value}
            onChange={onChange}
            disabled={disabled || !selectedCity}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="" disabled>{placeholder || "Select barangay"}</option>
            {barangays.map((barangay) => (
              <option key={barangay} value={barangay}>{barangay}</option>
            ))}
          </select>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container18({ value, onChange, selectedCity }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; selectedCity?: string }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input9 value={value} onChange={onChange} placeholder="Select barangay" selectedCity={selectedCity} />
    </div>
  );
}

function Container16({ city, barangay, onCityChange, onBarangayChange, selectedProvince }: { city?: string; barangay?: string; onCityChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; onBarangayChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void; selectedProvince?: string }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container17 value={city} onChange={onCityChange} selectedProvince={selectedProvince} />
      <Container18 value={barangay} onChange={onBarangayChange} selectedCity={city} />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Email Address</p>
    </div>
  );
}

function Input10({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="email"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container20({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input10 value={value} onChange={onChange} placeholder="Enter email address" />
    </div>
  );
}

function PrimitiveLabel11() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Telephone/Cellphone Number</p>
    </div>
  );
}

function Input11({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="tel"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container21({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel11 />
      <Input11 value={value} onChange={onChange} placeholder="Enter phone number" />
    </div>
  );
}

function Container19({ emailAddress, phoneNumber, onEmailChange, onPhoneChange }: { emailAddress?: string; phoneNumber?: string; onEmailChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onPhoneChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container20 value={emailAddress} onChange={onEmailChange} />
      <Container21 value={phoneNumber} onChange={onPhoneChange} />
    </div>
  );
}

function PrimitiveLabel12() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">
        <span className="leading-[14px]">{`Specific Address `}</span>
        <span className="leading-[14px] text-[#ee596b]">*</span>
      </p>
    </div>
  );
}

function Input12({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container22({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel12 />
      <Input12 value={value} onChange={onChange} placeholder="Enter your specific address" />
    </div>
  );
}

function PrimitiveLabel13() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Office/Division</p>
    </div>
  );
}

function Input13() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel13 />
      <Input13 />
    </div>
  );
}

function PrimitiveLabel14() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Role</p>
    </div>
  );
}

function Input14() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container25() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel14 />
      <Input14 />
    </div>
  );
}

function Container23() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container24 />
      <Container25 />
    </div>
  );
}

function ContactDetails() {
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [barangay, setBarangay] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specificAddress, setSpecificAddress] = useState("");

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRegion(e.target.value);
    // Reset province, city, and barangay when region changes
    setProvince("");
    setCity("");
    setBarangay("");
  };

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProvince(e.target.value);
    // Reset city and barangay when province changes
    setCity("");
    setBarangay("");
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
    // Reset barangay when city changes
    setBarangay("");
  };

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[#149d20] text-[16px] whitespace-nowrap">CONTACT DETAILS</p>
      <Container13 
        region={region}
        province={province}
        onRegionChange={handleRegionChange}
        onProvinceChange={handleProvinceChange}
      />
      <Container16 
        city={city}
        barangay={barangay}
        onCityChange={handleCityChange}
        onBarangayChange={(e) => setBarangay(e.target.value)}
        selectedProvince={province}
      />
      <Container19 
        emailAddress={emailAddress}
        phoneNumber={phoneNumber}
        onEmailChange={(e) => setEmailAddress(e.target.value)}
        onPhoneChange={(e) => setPhoneNumber(e.target.value)}
      />
      <Container22 
        value={specificAddress}
        onChange={(e) => setSpecificAddress(e.target.value)}
      />
      <Container23 />
    </div>
  );
}

function FeedbackForm4() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <ContactDetails />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[1523px]" data-name="Card">
      <FeedbackForm4 />
    </div>
  );
}

function PrimitiveLabel15() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Office/Division</p>
    </div>
  );
}

function Input15({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container27({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel15 />
      <Input15 value={value} onChange={onChange} placeholder="Enter assigned office/division" />
    </div>
  );
}

function PrimitiveLabel16() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Assigned Role</p>
    </div>
  );
}

function Input16({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container28({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel16 />
      <Input16 value={value} onChange={onChange} placeholder="Enter assigned role" />
    </div>
  );
}

function Container26({ assignedOffice, assignedRole, onAssignedOfficeChange, onAssignedRoleChange }: { assignedOffice?: string; assignedRole?: string; onAssignedOfficeChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onAssignedRoleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container27 value={assignedOffice} onChange={onAssignedOfficeChange} />
      <Container28 value={assignedRole} onChange={onAssignedRoleChange} />
    </div>
  );
}

function PrimitiveLabel17() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Username</p>
    </div>
  );
}

function Input17({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container30({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative" data-name="Container">
      <PrimitiveLabel17 />
      <Input17 value={value} onChange={onChange} placeholder="Enter username" />
    </div>
  );
}

function PrimitiveLabel18() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] whitespace-nowrap">Password</p>
    </div>
  );
}

function Input18({ value, onChange, placeholder }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="password"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container31({ value, onChange }: { value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-h-px min-w-px relative" data-name="Container">
      <PrimitiveLabel18 />
      <Input18 value={value} onChange={onChange} placeholder="Enter password" />
    </div>
  );
}

function Container29({ username, password, onUsernameChange, onPasswordChange }: { username?: string; password?: string; onUsernameChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; onPasswordChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex gap-[24px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <Container30 value={username} onChange={onUsernameChange} />
      <Container31 value={password} onChange={onPasswordChange} />
    </div>
  );
}

function ContactDetails1() {
  const [assignedOffice, setAssignedOffice] = useState("");
  const [assignedRole, setAssignedRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Contact Details">
      <Container26 
        assignedOffice={assignedOffice}
        assignedRole={assignedRole}
        onAssignedOfficeChange={(e) => setAssignedOffice(e.target.value)}
        onAssignedRoleChange={(e) => setAssignedRole(e.target.value)}
      />
      <Container29 
        username={username}
        password={password}
        onUsernameChange={(e) => setUsername(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
      />
    </div>
  );
}

function FeedbackForm5() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <ContactDetails1 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[32px] relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[1523px]" data-name="Card">
      <FeedbackForm5 />
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px] whitespace-nowrap">Back</p>
    </div>
  );
}

function Button2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px] whitespace-nowrap">Submit</p>
    </div>
  );
}

function Frame({ onBackClick, onSubmitClick }: { onBackClick?: () => void; onSubmitClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button1 onClick={onBackClick} />
      <Button2 onClick={onSubmitClick} />
    </div>
  );
}

export default function FeedbackForm({ onBackClick, onUserAdded }: { onBackClick?: () => void; onUserAdded?: () => void }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProfilePictureModalOpen, setIsProfilePictureModalOpen] = useState(false);

  const handleSubmitClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Navigate to user management page after closing modal
    if (onUserAdded) {
      onUserAdded();
    }
  };

  const handleUploadPhotoClick = () => {
    setIsProfilePictureModalOpen(true);
  };

  const handleCloseProfilePictureModal = () => {
    setIsProfilePictureModalOpen(false);
  };

  return (
    <>
      <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="FeedbackForm">
        <FeedbackForm1 onBackClick={onBackClick} />
        <Card onClick={handleUploadPhotoClick} />
        <Card1 />
        <Card2 />
        <Card3 />
        <Frame onBackClick={onBackClick} onSubmitClick={handleSubmitClick} />
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-[370px] h-[394px]">
            <ModalComponent onClose={handleCloseModal} />
          </div>
        </div>
      )}
      {isProfilePictureModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-[600px] h-[281px]">
            <ProfilePictureModal onClose={handleCloseProfilePictureModal} />
          </div>
        </div>
      )}
    </>
  );
}