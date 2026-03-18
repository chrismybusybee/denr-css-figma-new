import svgPaths from "./svg-xmpl8ui7bk";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { useState } from "react";
import SurveyCsmSurvey2 from "./SurveyCsmSurvey2";
import SurveyCsmSurvey3 from "./SurveyCsmSurvey3";
import SurveyCsmSurvey4 from "./SurveyCsmSurvey4";
import SurveyCsmSurvey5 from "./SurveyCsmSurvey5";
import SurveyCsmSurvey6 from "./SurveyCsmSurvey6";
import SurveyCsmSurvey7 from "./SurveyCsmSurvey7";
import SurveyCsmSurvey8 from "./SurveyCsmSurvey8";
import SurveyCsmSurvey9 from "./SurveyCsmSurvey9";
import SurveyCsmSurvey10 from "./SurveyCsmSurvey10";
import ClientProfile1 from "./ClientProfile1-11-3019";
import Logo75 from "./Logo-138-75";

function Icon() {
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
          <g clipPath="url(#clip0_5_24875)" id="cursor 1">
            <path d={svgPaths.p3e53d600} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.p1ab6e80} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_5_24875">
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
      <Icon />
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none min-w-full relative shrink-0 text-[25.286px] text-white tracking-[1.0114px] w-[min-content] whitespace-pre-wrap">
        <p className="mb-0">DENR CLIENT</p>
        <p>SATISFACTION SURVEY</p>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-center justify-center py-[10px] relative shrink-0 w-[162px] h-[117.11px]" data-name="Logo">
      <Logo75 />
    </div>
  );
}

function Update() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="update 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g clipPath="url(#clip0_5_31703)" id="update 1">
          <path d={svgPaths.pd528c80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p111c5180} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p162f9a80} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_5_31703">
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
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

function NavBase1({ onUpdateInformationClick }: { onUpdateInformationClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase onClick={onUpdateInformationClick} />
    </div>
  );
}

function NavBase({ onUpdateInformationClick }: { onUpdateInformationClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 onUpdateInformationClick={onUpdateInformationClick} />
      </div>
    </div>
  );
}

function NavPpd({ onUpdateInformationClick }: { onUpdateInformationClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase onUpdateInformationClick={onUpdateInformationClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.56%_7.38%]" data-name="Layer_13">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3086 21.7188">
        <g id="Layer_13">
          <path d={svgPaths.p3603c6f0} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p11a85f00} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p22b4ff0} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p3d01fd70} fill="var(--fill-0, #165575)" id="Vector_4" />
          <path d={svgPaths.p2f5cfb80} fill="var(--fill-0, #165575)" id="Vector_5" />
          <path d={svgPaths.p29c23e00} fill="var(--fill-0, #165575)" id="Vector_6" />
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

function SelectBase2() {
  return (
    <div className="bg-[#eef4ff] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1fa250] text-[14px] tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">CSM Survey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase2 />
      </div>
    </div>
  );
}

function SelectBase3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Feedback Survey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase1({ onFeedbackSurveyClick }: { onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase3 onClick={onFeedbackSurveyClick} />
      </div>
    </div>
  );
}

function NavOptions({ onFeedbackSurveyClick }: { onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase />
      <SubNavBase1 onFeedbackSurveyClick={onFeedbackSurveyClick} />
    </div>
  );
}

function NavPamd({ onFeedbackSurveyClick }: { onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase2 />
      <NavOptions onFeedbackSurveyClick={onFeedbackSurveyClick} />
    </div>
  );
}

function Navigation({ onUpdateInformationClick, onFeedbackSurveyClick }: { onUpdateInformationClick?: () => void; onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd onUpdateInformationClick={onUpdateInformationClick} />
      <NavPamd onFeedbackSurveyClick={onFeedbackSurveyClick} />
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

function NavSide({ onUpdateInformationClick, onFeedbackSurveyClick }: { onUpdateInformationClick?: () => void; onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="w-[162px] h-[117.11px] flex items-center justify-center">
        <Logo />
      </div>
      <Navigation onUpdateInformationClick={onUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} />
      <Frame />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[16px] top-[4.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p3a9ab180} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" data-name="Link" onClick={onClick}>
      <Icon1 />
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

function Frame5() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <Language />
      <p className="decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] tracking-[-0.32px] underline">Language</p>
    </div>
  );
}

function Frame6({ onBackToHomeClick }: { onBackToHomeClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Link onClick={onBackToHomeClick} />
      <Frame5 />
    </div>
  );
}

function Icon2() {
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
        <Icon2 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[40px] relative shrink-0 w-[352.988px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[40px] left-0 not-italic text-[36px] text-white top-[-2.75px] whitespace-nowrap">Client Satisfaction Measurement Survey</p>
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
      <p className="absolute font-['Poppins:Medium',sans-serif] leading-[28px] left-0 not-italic text-[#eff6ff] text-[16px] top-[7.85px] w-[979px] whitespace-pre-wrap">HELP US SERVE YOU BETTER!</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-0 top-[8px] w-[1459px]">
      <Paragraph1 />
      <p className="font-['Poppins:Regular',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eff6ff] text-[16px] w-full whitespace-pre-wrap">This Client Satisfaction Measurement (CSM) tracks the customer experience of government offices. Your feedback on your recently concluded transaction will help DENR provide a better service. Personal information shared will be kept confidential and you always have the option to not answer this form.</p>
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

function Container({ onBackToHomeClick }: { onBackToHomeClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Container">
      <Frame6 onBackToHomeClick={onBackToHomeClick} />
      <Container1 />
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">DENR Office *</p>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container5() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel />
      <Input />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Service Office *</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel1 />
      <Input1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">From what office are you transacting?</p>
      <Container4 />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Date of Application</p>
    </div>
  );
}

function Input2() {
  const [date, setDate] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="date"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container8() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel2 />
      <Input2 />
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Date of Release of Product/Services</p>
    </div>
  );
}

function Input3() {
  const [date, setDate] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="date"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel3 />
      <Input3 />
    </div>
  );
}

function Container7() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Name *</p>
    </div>
  );
}

function Input4() {
  const [name, setName] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="text"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[58px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel4 />
      <Input4 />
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Sex</p>
    </div>
  );
}

function Input5() {
  const [sex, setSex] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <select 
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] cursor-pointer appearance-none"
          value={sex}
          onChange={(e) => setSex(e.target.value)}
        >
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Prefer not to specify">Prefer not to specify</option>
        </select>
        <div className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="#364153" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel5 />
      <Input5 />
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Age</p>
    </div>
  );
}

function Input6() {
  const [age, setAge] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full z-10" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="number"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153] relative z-10"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter age"
          min="0"
          max="150"
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container13() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel6 />
      <Input6 />
    </div>
  );
}

function Container11() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Email Address</p>
    </div>
  );
}

function Input7() {
  const [email, setEmail] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="email"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder=""
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container15() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel7 />
      <Input7 />
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Telephone / Cellphone Number</p>
    </div>
  );
}

function Input8() {
  const [phone, setPhone] = useState("");
  
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <input 
          type="tel"
          className="content-stretch flex items-center px-[12px] py-[4px] size-full bg-transparent border-none outline-none font-['Poppins:Regular',sans-serif] text-[14px] text-[#364153]"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder=""
        />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container16() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-[1] self-stretch shrink-0" data-name="Container">
      <PrimitiveLabel8 />
      <Input8 />
    </div>
  );
}

function Container14() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[58px] relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Container16 />
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Service Availed</p>
    </div>
  );
}

function Input9() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="col-[1] content-stretch flex flex-col gap-[8px] h-[58px] items-start justify-self-stretch relative row-[1] shrink-0" data-name="Container">
      <PrimitiveLabel9 />
      <Input9 />
    </div>
  );
}

function PrimitiveLabel10() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#364153] text-[14px]">Type of Client</p>
    </div>
  );
}

function Input10() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] size-full" />
      </div>
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="col-[2] content-stretch flex flex-col gap-[8px] h-[58px] items-start justify-self-stretch relative row-[1] shrink-0" data-name="Container">
      <PrimitiveLabel10 />
      <Input10 />
    </div>
  );
}

function Container17() {
  return (
    <div className="gap-[24px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_fit-content(100%))] relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Container19 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Container7 />
      <Container10 />
      <Container11 />
      <Container14 />
      <Container17 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px]">CLIENT PROFILE</p>
      <Frame4 />
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame2 />
        <Frame3 />
        <p className="font-['Poppins:Italic',sans-serif] italic leading-[14px] relative shrink-0 text-[#364153] text-[14px] w-full whitespace-pre-wrap">Note: By providing your contact information, you may receive communication from ARTA, SDRMD, or authorized DENR personnel to validate or confirm your survey responses. Additionaly, if there are any complaints or negative experiences, you may be contacted for further details and resolution regarding your concerns.</p>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 />
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] h-[40px] relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-full cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-1/2 not-italic text-[14px] text-center text-white top-[9.05px]">Take Survey</p>
    </div>
  );
}

function FeedbackForm({ onBackToHomeClick, onTakeSurveyClick }: { onBackToHomeClick?: () => void; onTakeSurveyClick?: () => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[40px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHomeClick={onBackToHomeClick} />
      <Card />
      <Button onClick={onTakeSurveyClick} />
    </div>
  );
}

export default function SurveyCsmSurvey({ onBackToHome, onUpdateInformationClick, onFeedbackSurveyClick, onTakeSurveyClick, onGenerateClientIdClick }: { onBackToHome?: () => void; onUpdateInformationClick?: () => void; onFeedbackSurveyClick?: () => void; onTakeSurveyClick?: () => void; onGenerateClientIdClick?: () => void }) {
  const [surveyStep, setSurveyStep] = useState<"form" | "survey2" | "survey3" | "survey4" | "survey5" | "survey6" | "survey7" | "survey8" | "survey9" | "survey10" | "clientProfile">("form");

  const handleNext = () => {
    setSurveyStep("survey2");
  };

  const handleNextToSurvey3 = () => {
    setSurveyStep("survey3");
  };

  const handleNextToSurvey4 = () => {
    setSurveyStep("survey4");
  };

  const handleNextToSurvey5 = () => {
    setSurveyStep("survey5");
  };

  const handleNextToSurvey6 = () => {
    setSurveyStep("survey6");
  };

  const handleNextToSurvey7 = () => {
    setSurveyStep("survey7");
  };

  const handleNextToSurvey8 = () => {
    setSurveyStep("survey8");
  };

  const handleNextToSurvey9 = () => {
    setSurveyStep("survey9");
  };

  const handleNextToSurvey10 = () => {
    setSurveyStep("survey10");
  };

  const handleBackToSurvey2 = () => {
    setSurveyStep("survey2");
  };

  const handleBackToSurvey3 = () => {
    setSurveyStep("survey3");
  };

  const handleBackToSurvey4 = () => {
    setSurveyStep("survey4");
  };

  const handleBackToSurvey5 = () => {
    setSurveyStep("survey5");
  };

  const handleBackToSurvey6 = () => {
    setSurveyStep("survey6");
  };

  const handleBackToSurvey7 = () => {
    setSurveyStep("survey7");
  };

  const handleBackToSurvey8 = () => {
    setSurveyStep("survey8");
  };

  const handleBackToSurvey9 = () => {
    setSurveyStep("survey9");
  };

  const handleNavigateToForm = () => {
    setSurveyStep("form");
  };

  const handleUpdateInformationClick = () => {
    setSurveyStep("clientProfile");
  };

  const handleBackToSurvey = () => {
    setSurveyStep("form");
  };

  const handleProceedToFeedbackSurvey = () => {
    if (onFeedbackSurveyClick) {
      onFeedbackSurveyClick();
    }
  };

  return (
    <div className="bg-white relative size-full" data-name="Survey > CSM Survey_1">
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0">
        <NavSide onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} />
      </div>
      {surveyStep === "clientProfile" && <ClientProfile1 onBackClick={handleBackToSurvey} onProceedToSurveyClick={handleProceedToFeedbackSurvey} onGenerateClientIdClick={onGenerateClientIdClick} />}
      {surveyStep === "form" && <FeedbackForm onBackToHomeClick={onBackToHome} onTakeSurveyClick={handleNext} />}
      {surveyStep === "survey2" && <SurveyCsmSurvey2 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onTakeSurveyClick={onTakeSurveyClick} onNextClick={handleNextToSurvey3} />}
      {surveyStep === "survey3" && <SurveyCsmSurvey3 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey2} onNextClick={handleNextToSurvey4} />}
      {surveyStep === "survey4" && <SurveyCsmSurvey4 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey3} onNextClick={handleNextToSurvey5} />}
      {surveyStep === "survey5" && <SurveyCsmSurvey5 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey4} onNextClick={handleNextToSurvey6} />}
      {surveyStep === "survey6" && <SurveyCsmSurvey6 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey5} onNextClick={handleNextToSurvey7} />}
      {surveyStep === "survey7" && <SurveyCsmSurvey7 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey6} onNextClick={handleNextToSurvey8} />}
      {surveyStep === "survey8" && <SurveyCsmSurvey8 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey7} onNextClick={handleNextToSurvey9} />}
      {surveyStep === "survey9" && <SurveyCsmSurvey9 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey8} onNextClick={handleNextToSurvey10} />}
      {surveyStep === "survey10" && <SurveyCsmSurvey10 onBackToHome={onBackToHome} onUpdateInformationClick={handleUpdateInformationClick} onFeedbackSurveyClick={onFeedbackSurveyClick} onBackClick={handleBackToSurvey9} onNavigateToForm={handleNavigateToForm} />}
    </div>
  );
}