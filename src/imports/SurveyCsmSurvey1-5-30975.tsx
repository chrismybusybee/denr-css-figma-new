import svgPaths from "./svg-iz50mcq6fg";
import svgPathsRadio from "./svg-oq2gr523k6";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import DenrLogo from "./Logo-139-2007";
import { useState } from "react";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2b580770} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6673 8H3.33398" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-1.95px]">Back to Home</p>
    </div>
  );
}

function Language() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="language 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_5_30425)" id="language 2">
          <path d={svgPaths.p15fe6400} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_5_30425">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <Language />
      <p className="decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] tracking-[-0.32px] underline">Language</p>
    </div>
  );
}

function Frame8({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Link onClick={onBackToHome} />
      <Frame7 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p37c64500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[26843500px] shrink-0 size-[48px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[40px] relative shrink-0 w-[352.988px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[40px] left-0 not-italic text-[36px] text-white top-[-2.75px]">Client Feedback Survey</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] h-[48px] items-center relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Heading />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[19px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[28px] left-0 not-italic text-[#eff6ff] text-[16px] top-[7.85px] whitespace-nowrap">
        <p className="mb-0">Please let us know how satisfied you are with our services and let us know what we could do bettor so we can keep improving our services.</p>
        <p className="mb-0">&nbsp;</p>
        <p>For any suggestions, commendations or complaints, kindly accomplish the form.</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-[8px] w-[1459px]">
      <Paragraph1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[90px] relative shrink-0 w-full" data-name="Paragraph">
      <Frame1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-gradient-to-r from-[#13af77] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 to-[#a4d66b] w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[32px] relative w-full">
        <Container2 />
        <Paragraph />
      </div>
    </div>
  );
}

function Container({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Frame8 onBackToHome={onBackToHome} />
      <Container1 />
    </div>
  );
}

function RadioButtonIcon({ isChecked }: { isChecked: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
          <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
              {isChecked ? (
                <div className="absolute inset-[8.33%]" data-name="icon">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="icon">
                      <path d={svgPathsRadio.p3a58b490} fill="#009538" />
                      <path d={svgPathsRadio.p240d7000} fill="#009538" />
                    </g>
                  </svg>
                </div>
              ) : (
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <g id="icon">
                    <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
                  </g>
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Textarea({ value, onChange, placeholder }: { value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; placeholder: string }) {
  return (
    <div className="bg-[#f3f3f5] h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="content-stretch flex items-start overflow-clip px-[12px] py-[8px] rounded-[inherit] size-full bg-transparent resize-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] relative z-10"
      />
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
    </div>
  );
}

type FeedbackOption = 'suggestions' | 'commendation' | 'complaint';
type FeedbackType = FeedbackOption[];

function SuggestionsOption({ isSelected, onClick, textValue, onTextChange }: { isSelected: boolean; onClick: () => void; textValue: string; onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full">
      <div className="bg-white h-[42px] relative rounded-[8px] shrink-0 w-full cursor-pointer" data-name="Suggestions" onClick={onClick}>
        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[12px] items-center px-[12.8px] py-[0.8px] relative size-full">
            <RadioButtonIcon isChecked={isSelected} />
            <div className="h-[14px] relative shrink-0 w-[893.4px]" data-name="Primitive.label">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Suggestions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isSelected && (
        <Textarea value={textValue} onChange={onTextChange} placeholder="Enter your suggestions here..." />
      )}
    </div>
  );
}

function CommendationOption({ isSelected, onClick, textValue, onTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange }: { isSelected: boolean; onClick: () => void; textValue: string; onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full">
      <div className="bg-white h-[41px] relative rounded-[8px] shrink-0 w-full cursor-pointer" data-name="Commendation" onClick={onClick}>
        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[12px] items-center px-[12.8px] py-[0.8px] relative size-full">
            <RadioButtonIcon isChecked={isSelected} />
            <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Commendation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isSelected && (
        <>
          <div className="relative shrink-0 w-full" data-name="Container">
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] pl-[40px] relative w-full">
              <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Person being Commended</p>
                </div>
                <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
                    <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
                      <input
                        type="text"
                        value={personCommended}
                        onChange={onPersonCommendedChange}
                        placeholder="Enter name of person"
                        className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
                      />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
                </div>
              </div>
              <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Position/Office</p>
                </div>
                <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
                    <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
                      <input
                        type="text"
                        value={positionOffice}
                        onChange={onPositionOfficeChange}
                        placeholder="Enter position/office"
                        className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
                      />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] pl-[40px] relative size-full">
              <div className="col-span-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Reason for Commendation</p>
                </div>
                <Textarea value={textValue} onChange={onTextChange} placeholder="Enter your commendation here..." />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ComplaintOption({ isSelected, onClick, textValue, onTextChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { isSelected: boolean; onClick: () => void; textValue: string; onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full">
      <div className="bg-white h-[42px] relative rounded-[8px] shrink-0 w-full cursor-pointer" data-name="Complaint" onClick={onClick}>
        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[12px] items-center px-[12.8px] py-[0.8px] relative size-full">
            <RadioButtonIcon isChecked={isSelected} />
            <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
                <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Complaint</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isSelected && (
        <>
          <div className="relative shrink-0 w-full" data-name="Container">
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] pl-[40px] relative w-full">
              <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Person being Complained</p>
                </div>
                <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
                    <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
                      <input
                        type="text"
                        value={personComplained}
                        onChange={onPersonComplainedChange}
                        placeholder="Enter name of person"
                        className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
                      />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
                </div>
              </div>
              <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Position/Office</p>
                </div>
                <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
                    <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
                      <input
                        type="text"
                        value={positionOfficeComplaint}
                        onChange={onPositionOfficeComplaintChange}
                        placeholder="Enter position/office"
                        className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
                      />
                    </div>
                  </div>
                  <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
                </div>
              </div>
            </div>
          </div>
          <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
            <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] pl-[40px] relative size-full">
              <div className="col-span-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Container">
                <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full">
                  <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Reason for Complaint</p>
                </div>
                <Textarea value={textValue} onChange={onTextChange} placeholder="Enter your complaint here..." />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function PrimitiveDiv({ feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-name="Primitive.div">
      <SuggestionsOption isSelected={feedbackType.includes('suggestions')} onClick={() => onFeedbackTypeChange('suggestions')} textValue={suggestionsText} onTextChange={onSuggestionsTextChange} />
      <CommendationOption isSelected={feedbackType.includes('commendation')} onClick={() => onFeedbackTypeChange('commendation')} textValue={commendationText} onTextChange={onCommendationTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} />
      <ComplaintOption isSelected={feedbackType.includes('complaint')} onClick={() => onFeedbackTypeChange('complaint')} textValue={complaintText} onTextChange={onComplaintTextChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
    </div>
  );
}

function Frame2({ feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[14px] text-black">Kindly indicate whether you have any suggestions, commendations (papuri), or complaints (reklamo) regarding the service provided.</p>
      <PrimitiveDiv feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={onSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={onCommendationTextChange} complaintText={complaintText} onComplaintTextChange={onComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
    </div>
  );
}

function ContactDetails({ feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Contact Details">
      <Frame2 feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={onSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={onCommendationTextChange} complaintText={complaintText} onComplaintTextChange={onComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
    </div>
  );
}

function FeedbackForm1({ feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <ContactDetails feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={onSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={onCommendationTextChange} complaintText={complaintText} onComplaintTextChange={onComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
      </div>
    </div>
  );
}

function Card({ feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={onSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={onCommendationTextChange} complaintText={complaintText} onComplaintTextChange={onComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
      </div>
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Email Address</p>
    </div>
  );
}

function Input({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="email"
            value={value}
            onChange={onChange}
            placeholder="Enter email address"
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
    </div>
  );
}

function Container8({ email, onEmailChange }: { email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input value={email} onChange={onEmailChange} />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Contact Number</p>
    </div>
  );
}

function Input1({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full relative z-10">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full">
          <input
            type="tel"
            value={value}
            onChange={onChange}
            placeholder="Enter contact number"
            className="w-full bg-transparent outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px] z-0" />
    </div>
  );
}

function Container9({ contactNumber, onContactNumberChange }: { contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel4 />
      <Input1 value={contactNumber} onChange={onContactNumberChange} />
    </div>
  );
}

function Container7({ email, onEmailChange, contactNumber, onContactNumberChange }: { email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container8 email={email} onEmailChange={onEmailChange} />
      <Container9 contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} />
    </div>
  );
}

function Frame4({ email, onEmailChange, contactNumber, onContactNumberChange }: { email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Container7 email={email} onEmailChange={onEmailChange} contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} />
    </div>
  );
}

function Frame3({ email, onEmailChange, contactNumber, onContactNumberChange }: { email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">CONTACT INFORMATION</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-black w-[min-content] whitespace-pre-wrap">In case of complaints or suggestions, kindly provide your contact number or email address if you want to be contacted by the concerned office regarding your concerns</p>
      <Frame4 email={email} onEmailChange={onEmailChange} contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} />
    </div>
  );
}

function StateLayer3({ isChecked }: { isChecked: boolean }) {
  return (
    <div className="content-stretch flex items-center justify-center p-[11px] relative rounded-[100px] shrink-0" data-name="state-layer">
      <div className="relative rounded-[2px] shrink-0 size-[18px]" data-name="container">
        <div
          aria-hidden="true"
          className={`absolute border-2 ${isChecked ? 'border-[#149d20] bg-[#149d20]' : 'border-[#49454f]'} border-solid inset-0 pointer-events-none rounded-[2px]`}
        />
        {isChecked && (
          <svg className="absolute inset-0 size-full pointer-events-none" viewBox="0 0 18 18" fill="none">
            <path d="M4 9L7.5 12.5L14 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

function Checkboxes({ isChecked, onToggle }: { isChecked: boolean; onToggle: () => void }) {
  return (
    <div
      className="content-stretch flex items-center justify-center relative shrink-0 size-[48px] cursor-pointer"
      data-name="Checkboxes"
      onClick={onToggle}
    >
      <StateLayer3 isChecked={isChecked} />
    </div>
  );
}

function Frame6({ isChecked, toggleChecked }: { isChecked: boolean; toggleChecked: () => void }) {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full">
      <Checkboxes isChecked={isChecked} onToggle={toggleChecked} />
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px] w-[1411px] whitespace-pre-wrap">By submitting the form, you hereby consent DENR to collect, process, transmit and store the data provided herein subject to the rules and regulations set by Republic Act No. 10173, otherwise known as the Data Privacy Act of 2012.</p>
    </div>
  );
}

function Frame5({ isChecked, toggleChecked }: { isChecked: boolean; toggleChecked: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">CONSENT</p>
      <Frame6 isChecked={isChecked} toggleChecked={toggleChecked} />
    </div>
  );
}

function FeedbackForm2({ isChecked, toggleChecked, email, onEmailChange, contactNumber, onContactNumberChange, feedbackType, onFeedbackTypeChange, textValue, onTextChange }: { isChecked: boolean; toggleChecked: () => void; email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackType) => void; textValue: string; onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame3 email={email} onEmailChange={onEmailChange} contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} />
        <Frame5 isChecked={isChecked} toggleChecked={toggleChecked} />
      </div>
    </div>
  );
}

function Card1({ isChecked, toggleChecked, email, onEmailChange, contactNumber, onContactNumberChange, feedbackType, onFeedbackTypeChange, textValue, onTextChange }: { isChecked: boolean; toggleChecked: () => void; email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackType) => void; textValue: string; onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 isChecked={isChecked} toggleChecked={toggleChecked} email={email} onEmailChange={onEmailChange} contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} textValue={textValue} onTextChange={onTextChange} />
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px]">Back</p>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Submit</p>
    </div>
  );
}

function Frame9({ onBackClick, onSubmitClick }: { onBackClick?: () => void; onSubmitClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button onClick={onBackClick} />
      <Button1 onClick={onSubmitClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onBackClick, onSubmitClick, isChecked, toggleChecked, email, onEmailChange, contactNumber, onContactNumberChange, feedbackType, onFeedbackTypeChange, suggestionsText, onSuggestionsTextChange, commendationText, onCommendationTextChange, complaintText, onComplaintTextChange, personCommended, onPersonCommendedChange, positionOffice, onPositionOfficeChange, personComplained, onPersonComplainedChange, positionOfficeComplaint, onPositionOfficeComplaintChange }: { onBackToHome?: () => void; onBackClick?: () => void; onSubmitClick?: () => void; isChecked: boolean; toggleChecked: () => void; email: string; onEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void; contactNumber: string; onContactNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void; feedbackType: FeedbackType; onFeedbackTypeChange: (type: FeedbackOption) => void; suggestionsText: string; onSuggestionsTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; commendationText: string; onCommendationTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; complaintText: string; onComplaintTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; personCommended: string; onPersonCommendedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOffice: string; onPositionOfficeChange: (e: React.ChangeEvent<HTMLInputElement>) => void; personComplained: string; onPersonComplainedChange: (e: React.ChangeEvent<HTMLInputElement>) => void; positionOfficeComplaint: string; onPositionOfficeComplaintChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.5px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <Card feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={onSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={onCommendationTextChange} complaintText={complaintText} onComplaintTextChange={onComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={onPersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={onPositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={onPersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={onPositionOfficeComplaintChange} />
      <Card1 isChecked={isChecked} toggleChecked={toggleChecked} email={email} onEmailChange={onEmailChange} contactNumber={contactNumber} onContactNumberChange={onContactNumberChange} feedbackType={feedbackType} onFeedbackTypeChange={onFeedbackTypeChange} textValue={suggestionsText} onTextChange={onSuggestionsTextChange} />
      <Frame9 onBackClick={onBackClick} onSubmitClick={onSubmitClick} />
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[40.394px] relative shrink-0 w-[62.67px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 62.6697 40.3935">
        <g id="Icon">
          <g id="Icon_2">
            <circle cx="30.6949" cy="16.407" id="Ellipse 11" r="14.6338" stroke="var(--stroke-0, white)" strokeWidth="2.10718" />
            <path d={svgPaths.p3e98560} id="Vector 1" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
            <path d={svgPaths.p664cd00} id="Vector 2" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
            <path d={svgPaths.p26011400} id="Vector 3" stroke="var(--stroke-0, white)" strokeWidth="1.05359" />
          </g>
          <path d={svgPaths.p1ef84e00} fill="var(--fill-0, white)" id="Subtract" />
          <path d={svgPaths.p3f8dfc00} fill="var(--fill-0, white)" id="Subtract_2" />
          <g clipPath="url(#clip0_5_30994)" id="cursor 1">
            <path d={svgPaths.p3953df00} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.p271ec300} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_5_30994">
            <rect fill="white" height="23.0957" transform="translate(32.2339 19.3448) rotate(-24.3048)" width="22.9653" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Logo1() {
  return (
    <div className="content-stretch flex flex-col gap-[2.107px] items-start relative shrink-0 w-[204.397px]" data-name="Logo">
      <Icon5 />
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none min-w-full relative shrink-0 text-[25.286px] text-white tracking-[1.0114px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">DENR CLIENT</p>
        <p>SATISFACTION SURVEY</p>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <Logo1 />
    </div>
  );
}

function Update() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="update 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g clipPath="url(#clip0_5_30413)" id="update 1">
          <path d={svgPaths.pd528c80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p37c55300} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p162f9a80} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_5_30413">
            <rect fill="white" height="25" width="25" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Update />
    </div>
  );
}

function SelectBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Update Information</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1({ onUpdateInfoClick }: { onUpdateInfoClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase onClick={onUpdateInfoClick} />
    </div>
  );
}

function NavBase({ onUpdateInfoClick }: { onUpdateInfoClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 onUpdateInfoClick={onUpdateInfoClick} />
      </div>
    </div>
  );
}

function NavPpd({ onUpdateInfoClick }: { onUpdateInfoClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase onUpdateInfoClick={onUpdateInfoClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.56%_7.39%_6.56%_7.38%]" data-name="Layer_13">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3093 21.7188">
        <g id="Layer_13">
          <path d={svgPaths.p3603c6f0} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p31a0a9a0} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p1ff03980} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p311f9d00} fill="var(--fill-0, #165575)" id="Vector_4" />
          <path d={svgPaths.p52dce80} fill="var(--fill-0, #165575)" id="Vector_5" />
          <path d={svgPaths.p343b6700} fill="var(--fill-0, #165575)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Questionnaire() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="questionnaire 1">
      <Layer />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Questionnaire />
    </div>
  );
}

function SelectBase1() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1fa250] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Proceed to Survey</p>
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

function NavBase3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 />
    </div>
  );
}

function NavBase2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 />
      </div>
    </div>
  );
}

function SelectBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer" onClick={onClick}>
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">CSM Survey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase({ onCsmSurveyClick }: { onCsmSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase2 onClick={onCsmSurveyClick} />
      </div>
    </div>
  );
}

function SelectBase3() {
  return (
    <div className="bg-[#eef4ff] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[14px] tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Feedback Survey</p>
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
        <SelectBase3 />
      </div>
    </div>
  );
}

function NavOptions({ onCsmSurveyClick }: { onCsmSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase onCsmSurveyClick={onCsmSurveyClick} />
      <SubNavBase1 />
    </div>
  );
}

function NavPamd({ onCsmSurveyClick }: { onCsmSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase2 />
      <NavOptions onCsmSurveyClick={onCsmSurveyClick} />
    </div>
  );
}

function Navigation({ onUpdateInfoClick, onCsmSurveyClick }: { onUpdateInfoClick?: () => void; onCsmSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd onUpdateInfoClick={onUpdateInfoClick} />
      <NavPamd onCsmSurveyClick={onCsmSurveyClick} />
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

function NavSide({ onUpdateInfoClick, onCsmSurveyClick }: { onUpdateInfoClick?: () => void; onCsmSurveyClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="w-[162px] h-[117.11px] flex items-center justify-center">
        <DenrLogo />
      </div>
      <Navigation onUpdateInfoClick={onUpdateInfoClick} onCsmSurveyClick={onCsmSurveyClick} />
      <Frame />
    </div>
  );
}

export default function SurveyCsmSurvey({ onBackToHome, onBackClick, onSubmitClick, onUpdateInfoClick, onCsmSurveyClick }: { onBackToHome?: () => void; onBackClick?: () => void; onSubmitClick?: () => void; onUpdateInfoClick?: () => void; onCsmSurveyClick?: () => void }) {
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [feedbackType, setFeedbackType] = useState<FeedbackType>([]);
  const [suggestionsText, setSuggestionsText] = useState('');
  const [commendationText, setCommendationText] = useState('');
  const [complaintText, setComplaintText] = useState('');
  const [personCommended, setPersonCommended] = useState('');
  const [positionOffice, setPositionOffice] = useState('');
  const [personComplained, setPersonComplained] = useState('');
  const [positionOfficeComplaint, setPositionOfficeComplaint] = useState('');

  const toggleChecked = () => {
    setIsChecked(!isChecked);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleContactNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContactNumber(e.target.value);
  };

  const handleFeedbackTypeChange = (type: FeedbackOption) => {
    setFeedbackType(prev => {
      if (prev.includes(type)) {
        return prev.filter(t => t !== type);
      } else {
        return [...prev, type];
      }
    });
  };

  const handleSuggestionsTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSuggestionsText(e.target.value);
  };

  const handleCommendationTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCommendationText(e.target.value);
  };

  const handleComplaintTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setComplaintText(e.target.value);
  };

  const handlePersonCommendedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonCommended(e.target.value);
  };

  const handlePositionOfficeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPositionOffice(e.target.value);
  };

  const handlePersonComplainedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonComplained(e.target.value);
  };

  const handlePositionOfficeComplaintChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPositionOfficeComplaint(e.target.value);
  };

  return (
    <div className="bg-white relative size-full" data-name="Survey > CSM Survey_1">
      <FeedbackForm onBackToHome={onBackToHome} onBackClick={onBackClick} onSubmitClick={onSubmitClick} isChecked={isChecked} toggleChecked={toggleChecked} email={email} onEmailChange={handleEmailChange} contactNumber={contactNumber} onContactNumberChange={handleContactNumberChange} feedbackType={feedbackType} onFeedbackTypeChange={handleFeedbackTypeChange} suggestionsText={suggestionsText} onSuggestionsTextChange={handleSuggestionsTextChange} commendationText={commendationText} onCommendationTextChange={handleCommendationTextChange} complaintText={complaintText} onComplaintTextChange={handleComplaintTextChange} personCommended={personCommended} onPersonCommendedChange={handlePersonCommendedChange} positionOffice={positionOffice} onPositionOfficeChange={handlePositionOfficeChange} personComplained={personComplained} onPersonComplainedChange={handlePersonComplainedChange} positionOfficeComplaint={positionOfficeComplaint} onPositionOfficeComplaintChange={handlePositionOfficeComplaintChange} />
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0">
        <NavSide onUpdateInfoClick={onUpdateInfoClick} onCsmSurveyClick={onCsmSurveyClick} />
      </div>
    </div>
  );
}