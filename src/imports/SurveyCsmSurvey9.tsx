import { useState } from "react";
import svgPaths from "./svg-v0mw2wbqin";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import NewLogoComponent from "./Logo-143-276";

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
          <g clipPath="url(#clip0_11_2196)" id="cursor 1">
            <path d={svgPaths.p635700} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.pb963d80} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_11_2196">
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
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <NewLogoComponent />
    </div>
  );
}

function Update() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="update 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g clipPath="url(#clip0_11_2183)" id="update 1">
          <path d={svgPaths.pd528c80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p37c55300} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.pafb5f00} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_11_2183">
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

function NavBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase onClick={onClick} />
    </div>
  );
}

function NavBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd({ onUpdateInformationClick }: { onUpdateInformationClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase onClick={onUpdateInformationClick} />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.56%_7.4%_6.56%_7.38%]" data-name="Layer_13">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3073 21.7188">
        <g id="Layer_13">
          <path d={svgPaths.p3603c6f0} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p31a0a9a0} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p29a5c100} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p311f9d00} fill="var(--fill-0, #165575)" id="Vector_4" />
          <path d={svgPaths.p21c51200} fill="var(--fill-0, #165575)" id="Vector_5" />
          <path d={svgPaths.p4b42880} fill="var(--fill-0, #165575)" id="Vector_6" />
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

function SubNavBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase3 onClick={onClick} />
      </div>
    </div>
  );
}

function NavOptions({ onFeedbackSurveyClick }: { onFeedbackSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase />
      <SubNavBase1 onClick={onFeedbackSurveyClick} />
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

function Navigation({ onFeedbackSurveyClick, onUpdateInformationClick }: { onFeedbackSurveyClick?: () => void; onUpdateInformationClick?: () => void }) {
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

function NavSide({ onFeedbackSurveyClick, onUpdateInformationClick }: { onFeedbackSurveyClick?: () => void; onUpdateInformationClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation onFeedbackSurveyClick={onFeedbackSurveyClick} onUpdateInformationClick={onUpdateInformationClick} />
      <Frame />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[16px] top-[4.25px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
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
    <div 
      className="h-[24px] relative shrink-0 w-[135px] cursor-pointer" 
      data-name="Link" 
      onClick={onClick}
    >
      <Icon1 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-1.95px]">Back to Home</p>
    </div>
  );
}

function Language() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="language 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_11_365)" id="language 2">
          <path d={svgPaths.p15fe6400} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_11_365">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <Language />
      <p className="decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] tracking-[-0.32px] underline">Language</p>
    </div>
  );
}

function Frame3({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <Link onClick={onBackToHome} />
      <Frame2 />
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
    <div className="flex-[1_0_0] h-[40px] min-h-px min-w-px relative" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[40px] left-0 not-italic text-[36px] text-white top-[-2.75px]">Client Satisfaction Measurement Survey</p>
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
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[16px] text-white w-full whitespace-pre-wrap">Please indicate how strongly you agree or disagree with all the following statements by shading the corresponding circle from ‘strongly disagree’ to ‘strongly agree’.</p>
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
      <Frame3 onBackToHome={onBackToHome} />
      <Container1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[1.6] left-0 not-italic text-[14px] text-black top-[-1.2px]">I got what I needed from the office.</p>
    </div>
  );
}

function Icon3({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill={isSelected ? "var(--fill-0, #149D20)" : "var(--fill-0, #49454F)"} fillOpacity={isSelected ? "1" : "0.1"} id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon3 isSelected={isSelected} />
    </div>
  );
}

function Container5({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer isSelected={isSelected} />
    </div>
  );
}

function RadioButtons({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Strongly Agree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-0 w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons isSelected={isSelected} />
      <PrimitiveLabel />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer1 />
    </div>
  );
}

function RadioButtons1() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container6 />
      </div>
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Agree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey1({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[41px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[47px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons isSelected={isSelected} />
      <PrimitiveLabel1 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer2() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer2 />
    </div>
  );
}

function RadioButtons2() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container7 />
      </div>
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Neither Agree nor Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey2({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[93px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons isSelected={isSelected} />
      <PrimitiveLabel2 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer3() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer3 />
    </div>
  );
}

function RadioButtons3() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container8 />
      </div>
    </div>
  );
}

function PrimitiveLabel3() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey3({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[41px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[140px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons isSelected={isSelected} />
      <PrimitiveLabel3 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer4() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer4 />
    </div>
  );
}

function RadioButtons4() {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container9 />
      </div>
    </div>
  );
}

function PrimitiveLabel4() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Strongly Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey4({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[186px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons isSelected={isSelected} />
      <PrimitiveLabel4 />
    </div>
  );
}

function PrimitiveDiv() {
  const [selected, setSelected] = useState<number | null>(null);
  
  return (
    <div className="h-[228px] relative shrink-0 w-full" data-name="Primitive.div">
      <SatisfactionSurvey isSelected={selected === 0} onClick={() => setSelected(0)} />
      <SatisfactionSurvey1 isSelected={selected === 1} onClick={() => setSelected(1)} />
      <SatisfactionSurvey2 isSelected={selected === 2} onClick={() => setSelected(2)} />
      <SatisfactionSurvey3 isSelected={selected === 3} onClick={() => setSelected(3)} />
      <SatisfactionSurvey4 isSelected={selected === 4} onClick={() => setSelected(4)} />
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
        <Paragraph2 />
        <PrimitiveDiv />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[1.6] left-0 not-italic text-[14px] text-black top-[-1.2px]">I am satisfied with the service that I availed.</p>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer5() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon8 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer5 />
    </div>
  );
}

function RadioButtons5({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel5() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Strongly Agree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey5({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-0 w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons5 isSelected={isSelected} />
      <PrimitiveLabel5 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer6() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon9 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer6 />
    </div>
  );
}

function RadioButtons6({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel6() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Agree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey6({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[41px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[47px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons6 isSelected={isSelected} />
      <PrimitiveLabel6 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer7() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon10 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer7 />
    </div>
  );
}

function RadioButtons7({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel7() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Neither Agree nor Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey7({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[93px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons7 isSelected={isSelected} />
      <PrimitiveLabel7 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer8() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon11 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer8 />
    </div>
  );
}

function RadioButtons8({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel8() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey8({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[41px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[140px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons8 isSelected={isSelected} />
      <PrimitiveLabel8 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon">
          <path d={svgPaths.p26f9ce00} fill="var(--fill-0, #49454F)" fillOpacity="0.1" id="icon_2" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer9() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
      <Icon12 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
      <StateLayer9 />
    </div>
  );
}

function RadioButtons9({ isSelected }: { isSelected?: boolean }) {
  return (
    <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container5 isSelected={isSelected} />
      </div>
    </div>
  );
}

function PrimitiveLabel9() {
  return (
    <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px]">Strongly Disagree</p>
      </div>
    </div>
  );
}

function SatisfactionSurvey9({ isSelected, onClick }: { isSelected?: boolean; onClick?: () => void }) {
  return (
    <div className="absolute bg-white content-stretch flex gap-[12px] h-[42px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[8px] top-[186px] w-[1411px] cursor-pointer" data-name="SatisfactionSurvey" onClick={onClick}>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <RadioButtons9 isSelected={isSelected} />
      <PrimitiveLabel9 />
    </div>
  );
}

function PrimitiveDiv1() {
  const [selected, setSelected] = useState<number | null>(null);
  
  return (
    <div className="h-[228px] relative shrink-0 w-full" data-name="Primitive.div">
      <SatisfactionSurvey5 isSelected={selected === 0} onClick={() => setSelected(0)} />
      <SatisfactionSurvey6 isSelected={selected === 1} onClick={() => setSelected(1)} />
      <SatisfactionSurvey7 isSelected={selected === 2} onClick={() => setSelected(2)} />
      <SatisfactionSurvey8 isSelected={selected === 3} onClick={() => setSelected(3)} />
      <SatisfactionSurvey9 isSelected={selected === 4} onClick={() => setSelected(4)} />
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#f9fafb] relative rounded-[10px] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[24px] relative w-full">
        <Paragraph3 />
        <PrimitiveDiv1 />
      </div>
    </div>
  );
}

function FeedbackForm1() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <p className="font-['Poppins:Bold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#149d20] text-[16px] uppercase">Outcome</p>
        <Container4 />
        <Container10 />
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
    <div className="bg-white flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)]" />
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%-0.25px)] not-italic text-[#149d20] text-[14px] text-center top-[8.8px]">Back</p>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#1fa250] flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer" data-name="Button" onClick={onClick}>
      <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[calc(50%+0.25px)] not-italic text-[14px] text-center text-white top-[8.8px]">Next</p>
    </div>
  );
}

function Frame4({ onBackClick, onNextClick }: { onBackClick?: () => void; onNextClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Button onClick={onBackClick} />
      <Button1 onClick={onNextClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onBackClick, onNextClick }: { onBackToHome?: () => void; onBackClick?: () => void; onNextClick?: () => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[40.25px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <Card />
      <Frame4 onBackClick={onBackClick} onNextClick={onNextClick} />
    </div>
  );
}

export default function SurveyCsmSurvey({ onBackToHome, onUpdateInformationClick, onFeedbackSurveyClick, onBackClick, onNextClick }: { onBackToHome?: () => void; onUpdateInformationClick?: () => void; onFeedbackSurveyClick?: () => void; onBackClick?: () => void; onNextClick?: () => void }) {
  return (
    <div className="bg-white relative size-full" data-name="Survey > CSM Survey_9">
      <div className="absolute bottom-0 h-[1180.75px] left-0 pointer-events-none top-[0.25px]">
        <NavSide onFeedbackSurveyClick={onFeedbackSurveyClick} onUpdateInformationClick={onUpdateInformationClick} />
      </div>
      <FeedbackForm onBackToHome={onBackToHome} onBackClick={onBackClick} onNextClick={onNextClick} />
    </div>
  );
}