import { useState, useEffect, useRef } from "react";
import svgPaths from "./svg-8c7g0iuzwm";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pbf06500} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6663 8H3.33301" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]">Back to Home</p>
    </div>
  );
}

function Container({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onClick} />
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Current Status</p>
    </div>
  );
}

function BadgeBase() {
  return (
    <div className="bg-[#165575] content-stretch flex h-full items-center justify-center px-[20px] relative rounded-[4px] shrink-0" data-name="Badge Base">
      <div aria-hidden="true" className="absolute border-[#165575] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12.8px] text-white whitespace-nowrap">
        <p className="leading-[normal]">Ongoing</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <PrimitiveLabel />
      <div className="content-stretch flex h-[30px] items-start relative shrink-0" data-name="Badge">
        <BadgeBase />
      </div>
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Date Filed:</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="col-3 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <div className="flex flex-col font-['Poppins:SemiBold',sans-serif] h-[30px] justify-center leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] w-[78px]">
        <p className="leading-[14px] whitespace-pre-wrap">11 Jan 2026</p>
      </div>
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Complaint Reference Number:</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <div className="flex flex-col font-['Poppins:SemiBold',sans-serif] h-[30px] justify-center leading-[0] not-italic relative shrink-0 text-[#364153] text-[14px] w-[114px]">
        <p className="leading-[14px] whitespace-pre-wrap">1234-5678-9001</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container3 />
      <Container4 />
    </div>
  );
}

function ClientReferenceNumber() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Client Reference Number">
      <Container1 />
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="FeedbackForm">
      <ClientReferenceNumber />
    </div>
  );
}

function ProfilePicture() {
  return (
    <div className="relative shrink-0 w-full" data-name="Profile Picture">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative w-full">
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function ClientProfile() {
  return (
    <div className="bg-gradient-to-b from-[#13af77] overflow-clip relative rounded-[100px] shrink-0 size-[48px] to-[#a4d66b] to-[149.79%]" data-name="Client Profile_1">
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[14px] left-[calc(50%-4.5px)] not-italic text-[24px] text-white top-[calc(50%-8.5px)]">1</p>
    </div>
  );
}

function ClientProfile1() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[48px]" data-name="Client Profile_1">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[14px] left-[calc(50%-7.5px)] not-italic text-[#149d20] text-[24px] top-[calc(50%-8.5px)]">2</p>
      </div>
      <div aria-hidden="true" className="absolute border-3 border-[#149d20] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function ClientProfile2() {
  return (
    <div className="relative rounded-[100px] shrink-0 size-[48px]" data-name="Client Profile_1">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[14px] left-[calc(50%-8px)] not-italic text-[#e7e7e7] text-[24px] top-[calc(50%-8.5px)]">3</p>
      </div>
      <div aria-hidden="true" className="absolute border-3 border-[#e7e7e7] border-solid inset-0 pointer-events-none rounded-[100px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[80px] relative w-full">
          <ClientProfile />
          <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 577.5 3">
                <line id="Line 160" stroke="var(--stroke-0, #149D20)" strokeWidth="3" x2="577.5" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
          <ClientProfile1 />
          <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 577.5 3">
                <line id="Line 162" stroke="var(--stroke-0, #E7E7E7)" strokeWidth="3" x2="577.5" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
          <ClientProfile2 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="font-['Poppins:SemiBold',sans-serif] h-[14px] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] w-full">
      <p className="absolute left-[66px] top-0">Referred</p>
      <p className="absolute left-[682.77px] top-0">On-going</p>
      <p className="absolute left-[1328px] top-0">Closed</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start relative w-full">
        <Frame2 />
        <Frame3 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[32px] relative w-full">
        <ProfilePicture />
        <Frame4 />
      </div>
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Person being complained</p>
    </div>
  );
}

function Input({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 bg-transparent px-[12px] py-[4px] w-full h-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none rounded-[8px] z-10"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input value={value} onChange={onChange} />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Position/Office</p>
    </div>
  );
}

function Input1({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 bg-transparent px-[12px] py-[4px] w-full h-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none rounded-[8px] z-10"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container7({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input1 value={value} onChange={onChange} />
    </div>
  );
}

function Container5({ personName, positionOffice, onPersonNameChange, onPositionOfficeChange }: { personName: string; positionOffice: string; onPersonNameChange: (value: string) => void; onPositionOfficeChange: (value: string) => void }) {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container6 value={personName} onChange={onPersonNameChange} />
      <Container7 value={positionOffice} onChange={onPositionOfficeChange} />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Reason for Complaint</p>
    </div>
  );
}

function Textarea({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 bg-transparent px-[12px] py-[8px] w-full h-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none resize-none rounded-[8px] z-10"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container8({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[86px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel5 />
      <Textarea value={value} onChange={onChange} />
    </div>
  );
}

function PersonalInformation() {
  const [personName, setPersonName] = useState("");
  const [positionOffice, setPositionOffice] = useState("");
  const [reason, setReason] = useState("");

  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">COMPLAINT DETAILS</p>
      <Container5 
        personName={personName} 
        positionOffice={positionOffice}
        onPersonNameChange={setPersonName}
        onPositionOfficeChange={setPositionOffice}
      />
      <Container8 value={reason} onChange={setReason} />
    </div>
  );
}

function FeedbackForm2() {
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
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function PersonalInformation1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] relative shrink-0 text-[#149d20] text-[16px]">UPDATES</p>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] h-[36px] justify-center leading-[0] relative shrink-0 text-[#364153] text-[14px] w-full">
        <p className="whitespace-pre-wrap">
          <span className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic">18 January 2026 - Investigation in process:</span>
          <span className="leading-[14px]">{` Our team is currently investigating the issue.`}</span>
        </p>
      </div>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] h-[36px] justify-center leading-[0] relative shrink-0 text-[#364153] text-[14px] w-full">
        <p className="whitespace-pre-wrap">
          <span className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic">12 January 2026 - Assigned:</span>
          <span className="leading-[14px]">{` Your complaint has been assigned to an officer for review.`}</span>
        </p>
      </div>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] h-[36px] justify-center leading-[0] relative shrink-0 text-[#364153] text-[14px] w-full">
        <p className="whitespace-pre-wrap">
          <span className="font-['Poppins:SemiBold',sans-serif] leading-[14px] not-italic">11 January 2026 - Submitted:</span>
          <span className="leading-[14px]">{` Complaint has been filed.`}</span>
        </p>
      </div>
    </div>
  );
}

function FeedbackForm3() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <PersonalInformation1 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm3 />
      </div>
    </div>
  );
}

function PersonalInformation2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Personal Information">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">MESSAGE TO SUPPORT</p>
    </div>
  );
}

function Textarea1({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="bg-[#f3f3f5] h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your message here..."
        className="absolute inset-0 bg-transparent px-[12px] py-[8px] w-full h-full font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] outline-none border-none resize-none rounded-[8px] z-10 placeholder:text-[#9ca3af]"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function FileUploadButton({ label, accept, onChange }: { label: string; accept: string; onChange: (files: FileList | null) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple
        onChange={(e) => onChange(e.target.files)}
        className="hidden"
        id={`file-upload-${label}`}
      />
      <label
        htmlFor={`file-upload-${label}`}
        className="bg-white border-[#d1d5dc] border-[1px] border-solid px-[16px] py-[8px] rounded-[8px] cursor-pointer hover:bg-[#f9fafb] transition-colors flex items-center gap-[8px]"
      >
        <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
          <path d="M14 10v2.667A1.334 1.334 0 0112.667 14H3.333A1.333 1.333 0 012 12.667V10M11.333 5.333L8 2m0 0L4.667 5.333M8 2v8" stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#4a5565]">{label}</span>
      </label>
    </>
  );
}

function FilePreview({ file, onRemove }: { file: File; onRemove: () => void }) {
  const isImage = file.type.startsWith('image/');
  const [preview, setPreview] = useState<string>('');

  useEffect(() => {
    if (isImage) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [file]);

  return (
    <div className="flex items-center gap-[12px] bg-white border-[#d1d5dc] border-[1px] border-solid rounded-[8px] p-[12px] group">
      {isImage && preview ? (
        <img src={preview} alt={file.name} className="size-[40px] object-cover rounded-[4px]" />
      ) : (
        <div className="size-[40px] bg-[#f3f3f5] rounded-[4px] flex items-center justify-center">
          <svg className="size-[20px]" fill="none" viewBox="0 0 20 20">
            <path d="M11.667 1.667H5A1.667 1.667 0 003.333 3.333v13.334A1.667 1.667 0 005 18.333h10a1.667 1.667 0 001.667-1.666V6.667m-5-5l5 5m-5-5v5h5" stroke="#4A5565" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] truncate">{file.name}</p>
        <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-[#9ca3af]">{(file.size / 1024).toFixed(1)} KB</p>
      </div>
      <button
        onClick={onRemove}
        className="size-[24px] flex items-center justify-center rounded-[4px] hover:bg-[#fee2e2] transition-colors opacity-0 group-hover:opacity-100"
      >
        <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
          <path d="M12 4L4 12M4 4l8 8" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

function Button({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] ${
        disabled ? 'bg-[#9ca3af] cursor-not-allowed' : 'bg-[#1fa250] hover:bg-[#188a42] cursor-pointer'
      } transition-colors`}
      data-name="Button"
    >
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-1/2 not-italic text-[14px] text-center text-white top-[8.8px]">Send Message</p>
    </button>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
      <Button />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Frame />
    </div>
  );
}

function FeedbackForm4() {
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (newFiles: FileList | null) => {
    if (newFiles) {
      setFiles(prev => [...prev, ...Array.from(newFiles)]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSendMessage = () => {
    if (message.trim() || files.length > 0) {
      // Here you would normally send the message and files to the server
      console.log('Sending message:', { message, files });
      alert(`Message sent successfully!\n\nMessage: ${message}\nAttachments: ${files.length} file(s)`);
      
      // Reset form
      setMessage("");
      setFiles([]);
    }
  };

  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <PersonalInformation2 />
        <Textarea1 value={message} onChange={setMessage} />
        
        {/* File Upload Buttons */}
        <div className="flex gap-[12px] w-full">
          <FileUploadButton 
            label="Add Image" 
            accept="image/*" 
            onChange={handleFileChange}
          />
          <FileUploadButton 
            label="Add Document" 
            accept=".pdf,.doc,.docx,.txt" 
            onChange={handleFileChange}
          />
        </div>

        {/* Uploaded Files Preview */}
        {files.length > 0 && (
          <div className="flex flex-col gap-[12px] w-full">
            <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#364153]">
              Attached Files ({files.length})
            </p>
            <div className="flex flex-col gap-[8px] w-full">
              {files.map((file, index) => (
                <FilePreview 
                  key={index} 
                  file={file} 
                  onRemove={() => handleRemoveFile(index)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Send Button */}
        <div className="content-stretch flex items-start relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px relative">
            <Button onClick={handleSendMessage} disabled={!message.trim() && files.length === 0} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm4 />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function FeedbackForm({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-[1523px]" data-name="FeedbackForm">
      <Container onClick={onBackToHome} />
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">COMPLAINT STATUS</p>
      <Frame6 />
    </div>
  );
}

export default function Frame5({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col items-center justify-center px-[199px] py-[40px] relative size-full">
      <FeedbackForm onBackToHome={onBackToHome} />
    </div>
  );
}