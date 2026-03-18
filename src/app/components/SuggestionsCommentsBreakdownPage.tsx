import { FeedbackForm } from "../../imports/Dashboard2-200-1878";

// Import the NavSide component from DataSurveyBuilder
import { useState } from "react";

function SelectBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Survey Responses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase onClick={onClick} />
      </div>
    </div>
  );
}

function SelectBase1() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Survey Builder</p>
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
        <SelectBase1 />
      </div>
    </div>
  );
}

function SelectBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center pl-[65px] pr-[12px] py-[10px] relative size-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Language Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubNavBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Sub Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase2 onClick={onClick} />
      </div>
    </div>
  );
}

function NavOptions({ onSurveyResponsesClick, onLanguageSettingsClick }: { onSurveyResponsesClick?: () => void; onLanguageSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Nav > Options">
      <SubNavBase onClick={onSurveyResponsesClick} />
      <SubNavBase1 />
      <SubNavBase2 onClick={onLanguageSettingsClick} />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute inset-0" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d="M5.625 9.375L7.5 11.25L11.25 3.75M13.75 7.5C13.75 10.9518 10.9518 13.75 7.5 13.75C4.04822 13.75 1.25 10.9518 1.25 7.5C1.25 4.04822 4.04822 1.25 7.5 1.25C10.9518 1.25 13.75 4.04822 13.75 7.5Z" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function IconLayer() {
  return (
    <div className="h-[15px] relative shrink-0 w-[15px]" data-name="IconLayer">
      <Icon />
    </div>
  );
}

function SelectBase3() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative size-full">
          <IconLayer />
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase3 />
      </div>
    </div>
  );
}

function NavPamd({ onSurveyResponsesClick, onLanguageSettingsClick }: { onSurveyResponsesClick?: () => void; onLanguageSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase />
      <NavOptions onSurveyResponsesClick={onSurveyResponsesClick} onLanguageSettingsClick={onLanguageSettingsClick} />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute inset-0" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
        <g id="Icon">
          <path d="M7.5 9.375C8.53553 9.375 9.375 8.53553 9.375 7.5C9.375 6.46447 8.53553 5.625 7.5 5.625C6.46447 5.625 5.625 6.46447 5.625 7.5C5.625 8.53553 6.46447 9.375 7.5 9.375Z" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M12.125 9.375C12.0162 9.63216 11.9846 9.91677 12.0344 10.1924C12.0842 10.4681 12.2132 10.7221 12.405 10.92L12.4506 10.9656C12.6052 11.1201 12.7276 11.3039 12.8109 11.5066C12.8943 11.7092 12.9371 11.9266 12.9371 12.1462C12.9371 12.3659 12.8943 12.5833 12.8109 12.7859C12.7276 12.9886 12.6052 13.1724 12.4506 13.3269C12.2961 13.4815 12.1123 13.6039 11.9096 13.6872C11.707 13.7706 11.4896 13.8134 11.2699 13.8134C11.0503 13.8134 10.8329 13.7706 10.6303 13.6872C10.4276 13.6039 10.2438 13.4815 10.0893 13.3269L10.0437 13.2812C9.84582 13.0895 9.59182 12.9605 9.31617 12.9107C9.04051 12.8609 8.7559 12.8925 8.49874 13.0013C8.24669 13.1053 8.0327 13.284 7.88592 13.5142C7.73915 13.7444 7.66663 14.0154 7.67499 14.2906V14.375C7.67499 14.8223 7.49721 15.2512 7.17995 15.5685C6.86269 15.8857 6.43383 16.0625 5.98649 16.0625C5.53916 16.0625 5.1103 15.8857 4.79304 15.5685C4.47578 15.2512 4.29799 14.8223 4.29799 14.375V14.3069C4.28341 14.0233 4.19961 13.7487 4.05428 13.5078C3.90895 13.2669 3.70682 13.0674 3.46624 12.9275C3.20908 12.8187 2.92447 12.7871 2.64882 12.8369C2.37316 12.8866 2.11916 13.0157 1.92124 13.2075L1.87562 13.2531C1.7211 13.4077 1.53729 13.5301 1.33463 13.6134C1.13197 13.6968 0.914584 13.7396 0.694935 13.7396C0.475286 13.7396 0.257899 13.6968 0.0552404 13.6134C-0.147418 13.5301 -0.331227 13.4077 -0.485745 13.2531C-0.640263 13.0986 -0.762649 12.9148 -0.845976 12.7121C-0.929304 12.5095 -0.972078 12.2921 -0.972078 12.0724C-0.972078 11.8528 -0.929304 11.6354 -0.845976 11.4327C-0.762649 11.2301 -0.640263 11.0462 -0.485745 10.8917L-0.440121 10.8461C-0.248304 10.6482 -0.11924 10.3942 -0.0694584 10.1185C-0.0196769 9.84287 0.0119068 9.55826 0.120683 9.3011C0.224668 9.04905 0.403373 8.83506 0.633564 8.68829C0.863755 8.54151 1.1348 8.46899 1.40999 8.47735H1.49474C1.94207 8.47735 2.37094 8.29957 2.6882 7.98231C3.00546 7.66505 3.18324 7.23618 3.18324 6.78885C3.18324 6.34152 3.00546 5.91266 2.6882 5.5954C2.37094 5.27814 1.94207 5.10035 1.49474 5.10035H1.42662C1.15143 5.10871 0.880377 5.03619 0.650186 4.88942C0.419995 4.74264 0.241291 4.52866 0.137305 4.2766C0.0285286 4.01944 -0.00305521 3.73484 0.0467263 3.45918C0.0965078 3.18353 0.225569 2.92953 0.417386 2.7316L0.463011 2.68598C0.617529 2.53146 0.739914 2.34765 0.823242 2.14499C0.906569 1.94233 0.949344 1.72495 0.949344 1.5053C0.949344 1.28565 0.906569 1.06826 0.823242 0.865602C0.739914 0.662943 0.617529 0.479134 0.463011 0.324616C0.308493 0.170098 0.124684 0.0477126 -0.0779753 -0.035615C-0.280634 -0.118942 -0.498021 -0.161717 -0.71767 -0.161717C-0.937319 -0.161717 -1.15471 -0.118942 -1.35737 -0.035615C-1.56003 0.0477126 -1.74383 0.170098 -1.89835 0.324616L-1.94398 0.370241C-2.1419 0.562058 -2.3959 0.691119 -2.67156 0.740901C-2.94721 0.790682 -3.23182 0.759099 -3.48898 0.650322H-3.54148C-3.79353 0.546337 -4.00752 0.367633 -4.15429 0.137441C-4.30107 -0.0927496 -4.37359 -0.363803 -4.36523 -0.638992V-0.723742C-4.36523 -1.17107 -4.54301 -1.59994 -4.86027 -1.9172C-5.17753 -2.23446 -5.6064 -2.41225 -6.05373 -2.41225C-6.50106 -2.41225 -6.92992 -2.23446 -7.24719 -1.9172C-7.56445 -1.59994 -7.74223 -1.17107 -7.74223 -0.723742V-0.655617C-7.75059 -0.292794 -7.88965 0.0582825 -8.13607 0.332672C-8.38248 0.607062 -8.72073 0.771742 -9.08355 0.79499C-9.34071 0.903767 -9.62532 0.935351 -9.90098 0.885569C-10.1766 0.835788 -10.4306 0.706727 -10.6285 0.51491L-10.6741 0.469285C-10.8287 0.314767 -11.0125 0.192382 -11.2151 0.109054C-11.4178 0.0257266 -11.6352 -0.0170479 -11.8548 -0.0170479C-12.0745 -0.0170479 -12.2919 0.0257266 -12.4945 0.109054C-12.6972 0.192382 -12.881 0.314767 -13.0355 0.469285C-13.19 0.623803 -13.3124 0.807612 -13.3958 1.01027C-13.4791 1.21293 -13.5219 1.43032 -13.5219 1.64997C-13.5219 1.86962 -13.4791 2.08701 -13.3958 2.28967C-13.3124 2.49233 -13.19 2.67613 -13.0355 2.83065L-12.9899 2.87628C-12.7981 3.0742 -12.669 3.3282 -12.6193 3.60386C-12.5695 3.87951 -12.6011 4.16412 -12.7098 4.42128V4.47378C-12.8138 4.72583 -12.9925 4.93982 -13.2227 5.0866C-13.4529 5.23337 -13.7239 5.30589 -13.9991 5.29753H-14.0839C-14.5312 5.29753 -14.9601 5.47532 -15.2773 5.79258C-15.5946 6.10984 -15.7724 6.5387 -15.7724 6.98603C-15.7724 7.43336 -15.5946 7.86223 -15.2773 8.17949C-14.9601 8.49675 -14.5312 8.67453 -14.0839 8.67453H-14.0157C-13.6529 8.6829 -13.3047 8.82195 -13.0303 9.06837C-12.7559 9.31479 -12.5712 9.65304 -12.5079 10.0225" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function IconLayer1() {
  return (
    <div className="h-[15px] relative shrink-0 w-[15px]" data-name="IconLayer">
      <Icon1 />
    </div>
  );
}

function SelectBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative size-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <IconLayer1 />
          <div className="flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[14px] text-white tracking-[-0.3px]">
            <p className="leading-[1.2] whitespace-pre-wrap">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative rounded-[1px] shrink-0 w-full" data-name="Nav > Base">
      <div className="flex flex-row items-center self-stretch">
        <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      </div>
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <SelectBase4 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase1 onClick={onClick} />
    </div>
  );
}

function Navigation({ onSurveyResponsesClick, onLanguageSettingsClick, onSettingsClick }: { onSurveyResponsesClick?: () => void; onLanguageSettingsClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPamd onSurveyResponsesClick={onSurveyResponsesClick} onLanguageSettingsClick={onLanguageSettingsClick} />
      <NavPpd onClick={onSettingsClick} />
    </div>
  );
}

function Frame() {
  return <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Frame" />;
}

import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";

function Logo() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[162.754px]" data-name="Logo">
      <div className="h-[117.111px] relative shrink-0 w-[162.754px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[12px] text-white w-[162.754px] whitespace-pre-wrap">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function NavSide({ onSurveyResponsesClick, onLanguageSettingsClick, onSettingsClick }: { onSurveyResponsesClick?: () => void; onLanguageSettingsClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation onSurveyResponsesClick={onSurveyResponsesClick} onLanguageSettingsClick={onLanguageSettingsClick} onSettingsClick={onSettingsClick} />
      <Frame />
    </div>
  );
}

export default function SuggestionsCommentsBreakdownPage({ onBackClick, onMyProfileClick, onDashboardClick, onDataClick, onReportsClick, onKnowledgeBaseClick, onAuditTrailClick, onUserManagementClick, onSettingsClick }: { onBackClick?: () => void; onMyProfileClick?: () => void; onDashboardClick?: () => void; onDataClick?: () => void; onReportsClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onUserManagementClick?: () => void; onSettingsClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Suggestions Comments Breakdown">
      <style>{`
        [data-name="Suggestions Comments Breakdown"] > div > div[data-name="Nav > Side"] {
          display: none !important;
        }
      `}</style>
      <FeedbackForm />
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0 z-50">
        <NavSide onSurveyResponsesClick={onDataClick} onLanguageSettingsClick={() => {}} onSettingsClick={onSettingsClick} />
      </div>
    </div>
  );
}