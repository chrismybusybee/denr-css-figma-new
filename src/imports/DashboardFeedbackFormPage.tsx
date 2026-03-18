import svgPaths from "./svg-oq0s7ho6ku";
import { useState } from "react";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { imgG4057 } from "./svg-k74lk";
import ProfileMenu from "../app/components/ProfileMenu";
import NewLogo from "./Logo";
import DashboardCard from "./Card-85-955";
import AgeBreakdownOverlay from "./Container-226-574";
import ClientSexBreakdownOverlay from "./Container-226-789";
import PurposeOfVisitBreakdownOverlay from "./Container-226-919";
import StatusOfComplaintBreakdownOverlay from "./Container-226-1038";
import NatureOfComplaintBreakdownOverlay from "./Container-226-1193";
import SuggestionsCommentsBreakdownOverlay from "./Container-227-1295";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p96c9680} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6667 8H3.33333" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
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

function Container({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Link onClick={onBackToHome} />
    </div>
  );
}

function Frame23({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">CSMS Form</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Feedback Form</p>
      </div>
    </div>
  );
}

function Frame24({ onCSMSFormClick }: { onCSMSFormClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame23 onClick={onCSMSFormClick} />
      <Frame22 />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[18.79%_6.25%_18.71%_6.25%]" data-name="layer1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.75 11.25">
        <g id="layer1">
          <path clipRule="evenodd" d={svgPaths.pdad4100} fill="var(--fill-0, white)" fillRule="evenodd" id="path6012" />
          <path clipRule="evenodd" d={svgPaths.p31c67e80} fill="var(--fill-0, white)" fillRule="evenodd" id="path6014" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
      <Layer />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <Icon1 />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Filter</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <StateLayer />
    </div>
  );
}

function G3() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.527px_-3.727px] mask-size-[18px_18px] relative size-full" data-name="g4057" style={{ maskImage: `url('${imgG4057}')` }}>
      <div className="absolute inset-[-4.17%_-3.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13.7109">
          <g id="g4057">
            <path d={svgPaths.p18ef7800} id="path4059" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G4() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.836px_-1.617px] mask-size-[18px_18px] relative size-full" data-name="g4061" style={{ maskImage: `url('${imgG4057}')` }}>
      <div className="absolute inset-[-25%_-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.38281 3.16406">
          <g id="g4061">
            <path d={svgPaths.p38944980} id="path4063" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G5() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-11.109px_-7.945px] mask-size-[18px_18px] relative size-full" data-name="g4065" style={{ maskImage: `url('${imgG4057}')` }}>
      <div className="absolute inset-[-25%_-8.29%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41797 3.16406">
          <g id="g4065">
            <path d={svgPaths.p1d624780} id="path4067" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G6() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.527px_-7.945px] mask-size-[18px_18px] relative size-full" data-name="g4069" style={{ maskImage: `url('${imgG4057}')` }}>
      <div className="absolute inset-[-25%_-8.29%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.41797 3.16406">
          <g id="g4069">
            <path d={svgPaths.p2d2e4c60} id="path4071" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G7() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6.891px_-9px] mask-size-[18px_18px] relative size-full" data-name="g4073" style={{ maskImage: `url('${imgG4057}')` }}>
      <div className="absolute inset-[-25%_-12.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.27344 3.16406">
          <g id="g4073">
            <path d={svgPaths.p27fc5e00} id="path4075" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G2() {
  return (
    <div className="absolute contents inset-[8.99%_2.93%_8.98%_2.93%]" data-name="g4051">
      <div className="absolute flex inset-[20.7%_2.93%_8.98%_2.93%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[12.656px] w-[16.945px]">
          <G3 />
        </div>
      </div>
      <div className="absolute flex inset-[8.99%_32.42%_79.3%_32.42%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[2.109px] w-[6.328px]">
          <G4 />
        </div>
      </div>
      <div className="absolute flex inset-[44.14%_2.93%_44.14%_61.72%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[2.109px] w-[6.363px]">
          <G5 />
        </div>
      </div>
      <div className="absolute flex inset-[44.14%_61.72%_44.14%_2.93%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[2.109px] w-[6.363px]">
          <G6 />
        </div>
      </div>
      <div className="absolute bottom-[38.28%] flex items-center justify-center left-[38.28%] right-[38.28%] top-1/2">
        <div className="-scale-y-100 flex-none h-[2.109px] w-[4.219px]">
          <G7 />
        </div>
      </div>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <G2 />
    </div>
  );
}

function G1() {
  return (
    <div className="absolute contents inset-0" data-name="g4049">
      <ClipPathGroup />
    </div>
  );
}

function G() {
  return (
    <div className="absolute contents inset-0" data-name="g4047">
      <G1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
      <G />
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <Icon2 />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Office</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <StateLayer1 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Button />
      <Button1 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">QUICK STAT</p>
      <Frame19 />
    </div>
  );
}

function User() {
  return (
    <div className="absolute left-[20px] size-[64px] top-[78.06px]" data-name="user (1) 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="user (1) 1">
          <path d={svgPaths.p3b09af00} fill="var(--fill-0, #009538)" id="Vector" />
          <path d={svgPaths.p64ff880} fill="var(--fill-0, #009538)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute content-stretch flex font-['Poppins:SemiBold',sans-serif] gap-[10px] items-center leading-none left-[104.66px] not-italic top-[86.47px]">
      <p className="relative shrink-0 text-[64px] text-black">2,067</p>
      <p className="relative shrink-0 text-[#149d20] text-[24px]">Respondents</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="bg-white h-[176px] overflow-clip relative rounded-[10px] shadow-[0px_52px_15px_0px_rgba(0,0,0,0),0px_33px_13px_0px_rgba(0,0,0,0.01),0px_19px_11px_0px_rgba(0,0,0,0.05),0px_8px_8px_0px_rgba(0,0,0,0.09),0px_2px_5px_0px_rgba(0,0,0,0.1)] shrink-0 w-[470px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[calc(50%-215px)] text-[14px] text-black top-[24.06px]">Total Respondents</p>
      <div className="absolute flex h-0 items-center justify-center left-[20px] top-[57.56px] w-[520px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[520px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 520 3">
                <line id="Line 158" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="520" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <User />
      <Frame20 />
      <p className="absolute bottom-[152.44px] decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic right-[110px] text-[#149d20] text-[12px] tracking-[-0.3px] translate-x-full translate-y-full underline">See breakdown</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[6.87%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 34.5073">
        <g id="Group">
          <path d={svgPaths.p2d25ba00} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p277fb600} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p358796f0} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.pd57a00} fill="var(--fill-0, #149D20)" id="Vector_4" />
          <path d={svgPaths.p3a8fbfc0} fill="var(--fill-0, #149D20)" id="Vector_5" />
          <path d={svgPaths.p228aed80} fill="var(--fill-0, #149D20)" id="Vector_6" />
          <path d={svgPaths.p1bfe9800} fill="var(--fill-0, #149D20)" id="Vector_7" />
        </g>
      </svg>
    </div>
  );
}

function Speedometer() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="speedometer 1">
      <Group />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Responsiveness</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">94.50</p>
      <Speedometer />
    </div>
  );
}

function Reliability() {
  return (
    <div className="absolute left-[16px] size-[40px] top-[20px]" data-name="reliability 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="reliability 1">
          <path clipRule="evenodd" d={svgPaths.p35182e00} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Reliability</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">99.70</p>
      <Reliability />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_20.55%_0_20.56%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.5536 40">
        <g id="Group">
          <path d={svgPaths.pa9fbf00} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p2fc5ab00} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p1c620a00} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.p30a9be00} fill="var(--fill-0, #149D20)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Click() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="click 1">
      <Group1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">{`Access & Facilities`}</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">99.60</p>
      <Click />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[5.66%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.9999 35.4688">
        <g id="Group">
          <path d={svgPaths.pc9e2000} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p18cb100} fill="var(--fill-0, #149D20)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Communication() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="communication 1">
      <Group2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Communication</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-none left-[74.43px] not-italic text-[36px] text-black top-[39px]">94.83</p>
      <Communication />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame2 />
      <Frame6 />
      <Frame8 />
      <Frame7 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[10%_0_56.67%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 13.3333">
        <g id="Group">
          <path d={svgPaths.p10f4ab00} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[10%_0_56.67%_0]" data-name="Group">
      <Group4 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[10%_0_56.67%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 13.3333">
        <g id="Group">
          <path d={svgPaths.p10f4ab00} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[10%_0_56.67%_0]" data-name="Group">
      <Group6 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[42.62%_0_33.67%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 9.48617">
        <g id="Group">
          <path d={svgPaths.p27cb1e00} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[42.62%_0_33.67%_0]" data-name="Group">
      <Group8 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[65.62%_0_10%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 9.75273">
        <g id="Group">
          <path d={svgPaths.p17b23f00} fill="var(--fill-0, #149D20)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[65.62%_0_10%_0]" data-name="Group">
      <Group10 />
    </div>
  );
}

function Coins() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="coins 1">
      <Group3 />
      <Group5 />
      <Group7 />
      <Group9 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Costs</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">95.84</p>
      <Coins />
    </div>
  );
}

function FilesAndFolder() {
  return (
    <div className="absolute inset-[0_13.04%_-0.01%_13.03%]" data-name="FILES AND FOLDER">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.5714 40.005">
        <g id="FILES AND FOLDER">
          <path d={svgPaths.p3fc7f8c0} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p14f4bd00} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p12dbb700} fill="var(--fill-0, #149D20)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Clipboard() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="clipboard 1">
      <FilesAndFolder />
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Assurance</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">97.84</p>
      <Clipboard />
    </div>
  );
}

function Check() {
  return (
    <div className="absolute left-[16px] size-[40px] top-[20.22px]" data-name="check 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g clipPath="url(#clip0_3_6852)" id="check 1">
          <path clipRule="evenodd" d={svgPaths.pa8f1600} fill="var(--fill-0, #149D20)" fillRule="evenodd" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_3_6852">
            <rect fill="white" height="40" width="40" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">Outcome</p>
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[74.43px] not-italic text-[32px] text-black top-[39px]">94.84</p>
      <Check />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[2.5%_10.16%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.8699 38">
        <g id="Group">
          <path d={svgPaths.pe899b00} fill="var(--fill-0, #149D20)" id="Vector" />
          <path d={svgPaths.p34408200} fill="var(--fill-0, #149D20)" id="Vector_2" />
          <path d={svgPaths.p3ec9a200} fill="var(--fill-0, #149D20)" id="Vector_3" />
          <path d={svgPaths.pdb85900} fill="var(--fill-0, #149D20)" id="Vector_4" />
          <path d={svgPaths.pd005b00} fill="var(--fill-0, #149D20)" id="Vector_5" />
          <path d={svgPaths.p26b46800} fill="var(--fill-0, #149D20)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Rating() {
  return (
    <div className="absolute left-[16px] overflow-clip size-[40px] top-[20px]" data-name="rating 1">
      <Group11 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="bg-white h-[80px] overflow-clip relative rounded-[10px] shadow-[0px_39px_11px_0px_rgba(0,0,0,0),0px_25px_10px_0px_rgba(0,0,0,0.01),0px_14px_9px_0px_rgba(0,0,0,0.05),0px_6px_6px_0px_rgba(0,0,0,0.09),0px_2px_3px_0px_rgba(0,0,0,0.1)] shrink-0 w-[237.25px]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[74.43px] text-[#b1b1b1] text-[14px] top-[16px]">CSS Score</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-none left-[74.43px] not-italic text-[36px] text-black top-[39px]">99.71</p>
      <Rating />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame4 />
      <Frame10 />
      <Frame11 />
      <Frame12 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      <Frame3 />
      <Frame9 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
      <Frame17 />
      <Frame5 />
    </div>
  );
}

function ColorMarker() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#20c997] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series A</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker />
      <Text />
    </div>
  );
}

function ChartLegendLabelNormal() {
  return (
    <div className="absolute bottom-[88.95%] content-stretch flex flex-col items-start right-0 top-0" data-name="Chart Legend Label / Normal">
      <BaseChartLegendLabel />
    </div>
  );
}

function ColorMarker1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#007bff] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series B</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker1 />
      <Text1 />
    </div>
  );
}

function ChartLegendLabelNormal1() {
  return (
    <div className="absolute bottom-[71.51%] content-stretch flex flex-col items-start right-px top-[17.44%]" data-name="Chart Legend Label / Normal">
      <BaseChartLegendLabel1 />
    </div>
  );
}

function ColorMarker2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#005895] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series C</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px opacity-50 relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker2 />
      <Text2 />
    </div>
  );
}

function ChartLegendLabelDisabled() {
  return (
    <div className="absolute bottom-[54.65%] content-stretch flex flex-col items-start right-0 top-[34.3%]" data-name="Chart Legend Label / Disabled">
      <BaseChartLegendLabel2 />
    </div>
  );
}

function ColorMarker3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#dc3545] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series D</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker3 />
      <Text3 />
    </div>
  );
}

function ChartLegendLabelNormal2() {
  return (
    <div className="absolute bottom-[36.63%] content-stretch flex flex-col items-start right-0 top-[52.33%]" data-name="Chart Legend Label / Normal">
      <BaseChartLegendLabel3 />
    </div>
  );
}

function ColorMarker4() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#ffc107] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series E</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker4 />
      <Text4 />
    </div>
  );
}

function ChartLegendLabelNormal3() {
  return (
    <div className="absolute bottom-[19.19%] content-stretch flex flex-col items-start right-px top-[69.77%]" data-name="Chart Legend Label / Normal">
      <BaseChartLegendLabel4 />
    </div>
  );
}

function ColorMarker5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip py-[6px] relative shrink-0" data-name="Color Marker">
      <div className="bg-[#28a745] h-[3px] shrink-0 w-[15px]" data-name="Color Marker" />
    </div>
  );
}

function Text5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#005895] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[19px]">Series F</p>
      </div>
    </div>
  );
}

function BaseChartLegendLabel5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-h-px min-w-px relative w-full" data-name="_Base Chart Legend Label">
      <ColorMarker5 />
      <Text5 />
    </div>
  );
}

function ChartLegendLabelNormal4() {
  return (
    <div className="absolute bottom-[2.91%] content-stretch flex flex-col items-start right-[2px] top-[86.05%]" data-name="Chart Legend Label / Normal">
      <BaseChartLegendLabel5 />
    </div>
  );
}

function Legend() {
  return (
    <div className="absolute bottom-[21.03%] right-0 top-[15.5%] w-[80px]" data-name="Legend">
      <ChartLegendLabelNormal />
      <ChartLegendLabelNormal1 />
      <ChartLegendLabelDisabled />
      <ChartLegendLabelNormal2 />
      <ChartLegendLabelNormal3 />
      <ChartLegendLabelNormal4 />
    </div>
  );
}

function SeriesA() {
  return (
    <div className="absolute bottom-[51.7%] left-1/2 right-[6.7%] top-0" data-name="Series A">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110.015 127.034">
        <g id="Series A">
          <path d={svgPaths.p317a0072} fill="var(--fill-0, #20C997)" id="Series A_2" />
        </g>
      </svg>
    </div>
  );
}

function SeriesB() {
  return (
    <div className="absolute bottom-[27.55%] left-1/2 right-0 top-[24.15%]" data-name="Series B">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 127.034 127.034">
        <g id="Series B">
          <path d={svgPaths.pf1a1280} fill="var(--fill-0, #007BFF)" id="Series B_2" />
        </g>
      </svg>
    </div>
  );
}

function SeriesC() {
  return (
    <div className="absolute bottom-0 left-1/2 right-[3.52%] top-[48.3%]" data-name="Series C">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 118.102 135.966">
        <g id="Series C">
          <path d={svgPaths.p215b7100} fill="var(--fill-0, #6610F2)" id="Series C_2" />
          <path d={svgPaths.pba8d200} fill="var(--fill-0, #6610F2)" id="Series C - Hover Overlay" opacity="0.3" />
          <path d={svgPaths.pba8d200} fill="var(--fill-0, white)" fillOpacity="0.3" id="Series C - Hover Overlay_2" />
        </g>
      </svg>
    </div>
  );
}

function SeriesD() {
  return (
    <div className="absolute bottom-[3.4%] left-[6.7%] right-1/2 top-[48.3%]" data-name="Series D">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110.015 127.034">
        <g id="Series D">
          <path d={svgPaths.p2a609b00} fill="var(--fill-0, #DC3545)" id="Series D_2" />
        </g>
      </svg>
    </div>
  );
}

function SeriesE() {
  return (
    <div className="absolute bottom-[27.55%] left-0 right-1/2 top-[24.15%]" data-name="Series E">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 127.034 127.034">
        <g id="Series E">
          <path d={svgPaths.p26267a00} fill="var(--fill-0, #FFC107)" id="Series E_2" />
        </g>
      </svg>
    </div>
  );
}

function SeriesF() {
  return (
    <div className="absolute bottom-[51.7%] left-[6.7%] right-1/2 top-0" data-name="Series F">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110.015 127.034">
        <g id="Series F">
          <path d={svgPaths.p2d3adbf0} fill="var(--fill-0, #28A745)" id="Series F_2" />
        </g>
      </svg>
    </div>
  );
}

function Chart() {
  return (
    <div className="absolute inset-[0_30.39%_2.95%_0]" data-name="Chart">
      <SeriesA />
      <SeriesB />
      <SeriesC />
      <SeriesD />
      <SeriesE />
      <SeriesF />
    </div>
  );
}

function AxisLabel() {
  return (
    <div className="absolute content-stretch flex inset-[0_23.7%_89.31%_67.05%] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabel1() {
  return (
    <div className="absolute content-stretch flex inset-[0_69.36%_89.31%_21.39%] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabel2() {
  return (
    <div className="absolute content-stretch flex inset-[42.77%_90.75%_46.54%_0] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[#005895] text-[14px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabel3() {
  return (
    <div className="absolute content-stretch flex inset-[42.77%_1.16%_46.54%_89.6%] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabel4() {
  return (
    <div className="absolute content-stretch flex inset-[84.91%_23.7%_4.4%_67.05%] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabel5() {
  return (
    <div className="absolute content-stretch flex inset-[84.91%_69.36%_4.4%_21.39%] items-start" data-name="Axis Label">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[16.5px] relative shrink-0 text-[14px] text-center text-white" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        60
      </p>
    </div>
  );
}

function AxisLabels() {
  return (
    <div className="absolute inset-[18.08%_41.1%_23.25%_11.51%]" data-name="Axis Labels">
      <AxisLabel />
      <AxisLabel1 />
      <AxisLabel2 />
      <AxisLabel3 />
      <AxisLabel4 />
      <AxisLabel5 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Content">
      <p className="font-['Poppins:Light',sans-serif] leading-[21px] not-italic relative shrink-0 text-[14px] text-white">Series C - 60</p>
    </div>
  );
}

function Tooltip() {
  return (
    <div className="bg-[#6610f2] content-stretch flex gap-[8px] items-center px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Tooltip">
      <Content />
    </div>
  );
}

function CalloutHorizontal() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Callout - Horizontal">
      <Tooltip />
    </div>
  );
}

function BaseTooltip() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[4px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.03),0px_4px_5px_0px_rgba(0,0,0,0.04)] shrink-0" data-name="_Base Tooltip">
      <CalloutHorizontal />
    </div>
  );
}

function TooltipNoCalloutNonClosable() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col items-start left-[calc(50%+74.5px)] top-[calc(50%+121px)]" data-name="Tooltip / No Callout / Non-Closable">
      <BaseTooltip />
    </div>
  );
}

function Page() {
  return (
    <div className="absolute contents inset-0" data-name="Page 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        <g id="pointer">
          <g id="bg" opacity="0.01">
            <path d="M35 0H0V35H35V0Z" fill="var(--fill-0, white)" id="Vector" opacity="0.01" />
          </g>
          <path clipRule="evenodd" d={svgPaths.p2e2b6a00} fill="var(--fill-0, white)" fillRule="evenodd" id="point border" />
          <path clipRule="evenodd" d={svgPaths.p10d54700} fill="var(--fill-0, white)" fillRule="evenodd" id="stem border" />
          <path clipRule="evenodd" d={svgPaths.p39537400} fill="var(--fill-0, black)" fillRule="evenodd" id="stem" />
          <path clipRule="evenodd" d={svgPaths.p2e956e00} fill="var(--fill-0, black)" fillRule="evenodd" id="point" />
        </g>
      </svg>
    </div>
  );
}

function BaseMacCursors() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+27px)] overflow-clip size-[35px] top-[calc(50%+74px)]" data-name="_Base Mac Cursors">
      <Page />
    </div>
  );
}

function PieChartDefault() {
  return (
    <div className="absolute inset-[82.5px_20.67px_22.5px_20.33px]" data-name="Pie Chart / Default">
      <Legend />
      <Chart />
      <AxisLabels />
      <TooltipNoCalloutNonClosable />
      <BaseMacCursors />
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-white h-[376px] overflow-clip relative rounded-[10px] shadow-[0px_67px_19px_0px_rgba(0,0,0,0),0px_43px_17px_0px_rgba(0,0,0,0.01),0px_24px_14px_0px_rgba(0,0,0,0.05),0px_11px_11px_0px_rgba(0,0,0,0.09),0px_3px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[406px]">
      <PieChartDefault />
      <p className="-translate-x-1/2 absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[calc(50%-132.15px)] text-[14px] text-black text-center top-[24.5px]">Type of Client</p>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-1/2 top-[58px] w-[366px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[366px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 366 3">
                <line id="Line 158" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="366" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="absolute bottom-[352.44px] decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic right-[110.67px] text-[#149d20] text-[12px] tracking-[-0.3px] translate-x-full translate-y-full underline">See breakdown</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Poppins:Medium',sans-serif] gap-[20px] items-end left-[20px] not-italic text-[10px] text-black top-[100.22px] tracking-[-0.3px] whitespace-nowrap">
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[1.2]">Accounting Division</p>
      </div>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[1.2]">Internal Affairs Division</p>
      </div>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[1.2]">Personnel Division</p>
      </div>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[1.2]">Records Management Division</p>
      </div>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0">
        <p className="leading-[1.2]">Public Information Division</p>
      </div>
      <div className="flex flex-col justify-center leading-[1.2] relative shrink-0">
        <p className="mb-0">Network Infrastructure</p>
        <p>Management Division</p>
      </div>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents left-[171.61px] top-[82.22px]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Lexend_Deca:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[176.61px] text-[14px] text-black text-center top-[334.72px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[1.2]">0</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Lexend_Deca:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[274.92px] text-[14px] text-black text-center top-[334.72px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[1.2]">50</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Lexend_Deca:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[374.93px] text-[14px] text-black text-center top-[334.72px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[1.2]">100</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Lexend_Deca:SemiBold',sans-serif] font-semibold justify-center leading-[0] left-[475.28px] text-[14px] text-black text-center top-[334.72px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[1.2]">150</p>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[100.72px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[132.72px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[164.72px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[196.72px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[228.22px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[260.22px] w-[362.084px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#f2f7ff] h-[362.084px] rounded-[20px] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[240px] items-center justify-center left-[274.92px] top-[82.22px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[240px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 240 3">
                <line id="Line 155" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="240" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[240px] items-center justify-center left-[174.92px] top-[82.22px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[240px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 240 3">
                <line id="Line 155" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="240" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[240px] items-center justify-center left-[374.93px] top-[82.22px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[240px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 240 3">
                <line id="Line 156" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="240" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[240px] items-center justify-center left-[475.28px] top-[82.22px] w-0" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[240px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 240 3">
                <line id="Line 155" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="240" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[100.72px] w-[128.375px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[128.375px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[132.72px] w-[278.344px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[278.344px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[164.72px] w-[322.601px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[322.601px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[196.72px] w-[282.537px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[282.537px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[228.72px] w-[247.211px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[247.211px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
      <div className="absolute flex h-[12px] items-center justify-center left-[174.92px] top-[260.72px] w-[128.375px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-gradient-to-b from-[#009538] h-[128.375px] rounded-[20px] to-[#2b532e] w-[12px]" />
        </div>
      </div>
    </div>
  );
}

function Group19() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%-15.5px)] top-[57.6px]">
      <Frame1 />
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-[calc(50%-0.5px)] top-[57.6px] w-[517px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[517px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 517 3">
                <line id="Line 158" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="517" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Group20 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-white flex-[1_0_0] h-[376px] min-h-px min-w-px overflow-clip relative rounded-[10px] shadow-[0px_91px_26px_0px_rgba(0,0,0,0),0px_58px_23px_0px_rgba(0,0,0,0.01),0px_33px_20px_0px_rgba(0,0,0,0.05),0px_15px_15px_0px_rgba(0,0,0,0.09),0px_4px_8px_0px_rgba(0,0,0,0.1)]">
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[20px] text-[14px] text-black top-[23.84px]">Office</p>
      <Group19 />
      <p className="absolute bottom-[352.44px] decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic right-[109.14px] text-[#149d20] text-[12px] tracking-[-0.3px] translate-x-full translate-y-full underline">See breakdown</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute inset-[6.79%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 160.001 138.27">
        <g id="Group">
          <path d={svgPaths.p18b62700} fill="var(--fill-0, #009538)" id="Vector" />
          <path d={svgPaths.p27bf7670} fill="var(--fill-0, #009538)" id="Vector_2" />
          <path d={svgPaths.pa6efd00} fill="var(--fill-0, #009538)" id="Vector_3" />
          <path d={svgPaths.p3610e800} fill="var(--fill-0, #009538)" id="Vector_4" />
          <path d={svgPaths.p27cbc100} fill="var(--fill-0, #009538)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function WomanAndManSilhouettesWithAVerticalLine() {
  return (
    <div className="-translate-x-1/2 absolute left-[calc(50%-0.14px)] overflow-clip size-[160px] top-[135.34px]" data-name="woman-and-man-silhouettes-with-a-vertical-line 1">
      <Group12 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-white h-[376px] overflow-clip relative rounded-[10px] shadow-[0px_52px_15px_0px_rgba(0,0,0,0),0px_33px_13px_0px_rgba(0,0,0,0.01),0px_19px_11px_0px_rgba(0,0,0,0.05),0px_8px_8px_0px_rgba(0,0,0,0.09),0px_2px_5px_0px_rgba(0,0,0,0.1)] shrink-0 w-[403px]">
      <WomanAndManSilhouettesWithAVerticalLine />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[40.36px] not-italic text-[0px] text-[32px] text-black top-[122.12px]">
        <span className="font-['Poppins:SemiBold',sans-serif] leading-none">46</span>
        <span className="font-['Poppins:Regular',sans-serif] leading-none">%</span>
      </p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[0] left-[293.17px] not-italic text-[0px] text-[32px] text-black top-[293.84px]">
        <span className="font-['Poppins:SemiBold',sans-serif] leading-none">54</span>
        <span className="font-['Poppins:Regular',sans-serif] leading-none">%</span>
      </p>
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[calc(50%-181.15px)] text-[14px] text-black top-[24.5px]">Sex</p>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-[calc(50%+1.5px)] top-[58px] w-[366px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[366px]">
            <div className="absolute inset-[-3px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 366 3">
                <line id="Line 158" stroke="var(--stroke-0, #ECECEC)" strokeOpacity="0.5" strokeWidth="3" x2="366" y1="1.5" y2="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="absolute bottom-[352.44px] decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.2] not-italic right-[107.67px] text-[#149d20] text-[12px] tracking-[-0.3px] translate-x-full translate-y-full underline">See breakdown</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame13 />
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function FeedbackForm1({ onSeeBreakdownClick }: { onSeeBreakdownClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative w-full">
        <Frame18 />
        <Frame21 />
        <p className="decoration-solid font-['Poppins:Regular',sans-serif] leading-[1.2] min-w-full not-italic relative shrink-0 text-[#149d20] text-[12px] text-right tracking-[-0.3px] underline w-[min-content] whitespace-pre-wrap cursor-pointer" onClick={onSeeBreakdownClick}>See score breakdown</p>
        <Frame16 />
      </div>
    </div>
  );
}

function Card({ onSeeBreakdownClick, onSeeAgeBreakdownClick, onClientSexBreakdownClick, onPurposeOfVisitBreakdownClick, onStatusOfComplaintBreakdownClick, onNatureOfComplaintBreakdownClick, onSuggestionsCommentsBreakdownClick, onRespondentsBreakdownClick }: { onSeeBreakdownClick?: () => void; onSeeAgeBreakdownClick?: () => void; onClientSexBreakdownClick?: () => void; onPurposeOfVisitBreakdownClick?: () => void; onStatusOfComplaintBreakdownClick?: () => void; onNatureOfComplaintBreakdownClick?: () => void; onSuggestionsCommentsBreakdownClick?: () => void; onRespondentsBreakdownClick?: () => void }) {
  return (
    <DashboardCard onSeeAgeBreakdownClick={onSeeAgeBreakdownClick} onClientSexBreakdownClick={onClientSexBreakdownClick} onPurposeOfVisitBreakdownClick={onPurposeOfVisitBreakdownClick} onStatusOfComplaintBreakdownClick={onStatusOfComplaintBreakdownClick} onNatureOfComplaintBreakdownClick={onNatureOfComplaintBreakdownClick} onSuggestionsCommentsBreakdownClick={onSuggestionsCommentsBreakdownClick} onRespondentsBreakdownClick={onRespondentsBreakdownClick} />
  );
}

function Frame25({ onCSMSFormClick, onSeeBreakdownClick, onSeeAgeBreakdownClick, onClientSexBreakdownClick, onPurposeOfVisitBreakdownClick, onStatusOfComplaintBreakdownClick, onNatureOfComplaintBreakdownClick, onSuggestionsCommentsBreakdownClick, onRespondentsBreakdownClick }: { onCSMSFormClick?: () => void; onSeeBreakdownClick?: () => void; onSeeAgeBreakdownClick?: () => void; onClientSexBreakdownClick?: () => void; onPurposeOfVisitBreakdownClick?: () => void; onStatusOfComplaintBreakdownClick?: () => void; onNatureOfComplaintBreakdownClick?: () => void; onSuggestionsCommentsBreakdownClick?: () => void; onRespondentsBreakdownClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame24 onCSMSFormClick={onCSMSFormClick} />
      <Card onSeeBreakdownClick={onSeeBreakdownClick} onSeeAgeBreakdownClick={onSeeAgeBreakdownClick} onClientSexBreakdownClick={onClientSexBreakdownClick} onPurposeOfVisitBreakdownClick={onPurposeOfVisitBreakdownClick} onStatusOfComplaintBreakdownClick={onStatusOfComplaintBreakdownClick} onNatureOfComplaintBreakdownClick={onNatureOfComplaintBreakdownClick} onSuggestionsCommentsBreakdownClick={onSuggestionsCommentsBreakdownClick} onRespondentsBreakdownClick={onRespondentsBreakdownClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onCSMSFormClick, onSeeBreakdownClick, onSeeAgeBreakdownClick, onClientSexBreakdownClick, onPurposeOfVisitBreakdownClick, onStatusOfComplaintBreakdownClick, onNatureOfComplaintBreakdownClick, onSuggestionsCommentsBreakdownClick, onRespondentsBreakdownClick }: { onBackToHome?: () => void; onCSMSFormClick?: () => void; onSeeBreakdownClick?: () => void; onSeeAgeBreakdownClick?: () => void; onClientSexBreakdownClick?: () => void; onPurposeOfVisitBreakdownClick?: () => void; onStatusOfComplaintBreakdownClick?: () => void; onNatureOfComplaintBreakdownClick?: () => void; onSuggestionsCommentsBreakdownClick?: () => void; onRespondentsBreakdownClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <Frame25 onCSMSFormClick={onCSMSFormClick} onSeeBreakdownClick={onSeeBreakdownClick} onSeeAgeBreakdownClick={onSeeAgeBreakdownClick} onClientSexBreakdownClick={onClientSexBreakdownClick} onPurposeOfVisitBreakdownClick={onPurposeOfVisitBreakdownClick} onStatusOfComplaintBreakdownClick={onStatusOfComplaintBreakdownClick} onNatureOfComplaintBreakdownClick={onNatureOfComplaintBreakdownClick} onSuggestionsCommentsBreakdownClick={onSuggestionsCommentsBreakdownClick} onRespondentsBreakdownClick={onRespondentsBreakdownClick} />
    </div>
  );}


function Icon3() {
  return (
    <div className="h-[40.393px] relative shrink-0 w-[62.67px]" data-name="Icon">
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
          <g clipPath="url(#clip0_3_6870)" id="cursor 1">
            <path d={svgPaths.p3e53d600} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.p1ab6e80} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_3_6870">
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
      <Icon3 />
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

function User1() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="user (2) 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="user (2) 1">
          <path d={svgPaths.p348514b0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <User1 />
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
            <p className="leading-none whitespace-pre-wrap">my Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1({ onMyProfileClick }: { onMyProfileClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase onClick={onMyProfileClick} />
    </div>
  );
}

function NavBase({ onMyProfileClick }: { onMyProfileClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 onMyProfileClick={onMyProfileClick} />
      </div>
    </div>
  );
}

function NavPpd({ onMyProfileClick }: { onMyProfileClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase onMyProfileClick={onMyProfileClick} />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[13%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
        <g id="Group">
          <path d={svgPaths.p1848a100} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p12f37100} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p1f5fd680} fill="var(--fill-0, #165575)" id="Vector_3" />
          <path d={svgPaths.p2c5fd100} fill="var(--fill-0, #165575)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="dashboard (1) 1">
      <Group13 />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Dashboard />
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
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Dashboard</p>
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

function NavPpd1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase2 />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 25">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p1d3aba20} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p23827080} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p3f3b9500} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p34ca22f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p1e335280} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p1ac08e00} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.p3125c900} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p13397f00} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p8078970} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p33aa700} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p18305400} fill="var(--fill-0, white)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database() {
  return (
    <div className="h-[25px] overflow-clip relative shrink-0 w-[22.058px]" data-name="database 1">
      <Layer1 />
    </div>
  );
}

function InputPrefix2() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Database />
    </div>
  );
}

function SelectBase2({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer hover:opacity-80 transition-opacity" onClick={onClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Data</p>
          </div>
          <div className="h-[5px] relative shrink-0 w-[10px]" data-name="Vector">
            <div className="absolute inset-[-20%_-10%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase2 onClick={onClick} />
    </div>
  );
}

function NavBase4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPamd({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 onClick={onClick} />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_4445)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179d3980} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p278ce800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p161c6f80} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_2_4445">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix3() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <File />
    </div>
  );
}

function SelectBase3({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Reports</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase7({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase3 onClick={onReportsClick} />
    </div>
  );
}

function NavBase6({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase7 onReportsClick={onReportsClick} />
      </div>
    </div>
  );
}

function NavPpd2({ onReportsClick }: { onReportsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 onReportsClick={onReportsClick} />
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute inset-[6.29%_6.25%_6.21%_6.25%]" data-name="layer1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.5 17.5">
        <g id="layer1">
          <path clipRule="evenodd" d={svgPaths.pc5ba880} fill="var(--fill-0, white)" fillRule="evenodd" id="path453585" />
          <path clipRule="evenodd" d={svgPaths.p181c5100} fill="var(--fill-0, white)" fillRule="evenodd" id="path453573" />
          <path clipRule="evenodd" d={svgPaths.p2b6f9500} fill="var(--fill-0, white)" fillRule="evenodd" id="path453567" />
          <path clipRule="evenodd" d={svgPaths.p1a802e60} fill="var(--fill-0, white)" fillRule="evenodd" id="path453555" />
        </g>
      </svg>
    </div>
  );
}

function Complain() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="complain 1">
      <Layer2 />
    </div>
  );
}

function InputPrefix4() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Complain />
    </div>
  );
}

function SelectBase4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix4 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Complaint Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase4 />
    </div>
  );
}

function NavBase8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase9 />
      </div>
    </div>
  );
}

function NavPpd3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase8 />
    </div>
  );
}

function Xmlid8() {
  return (
    <div className="absolute inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_60_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, white)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid19() {
  return (
    <div className="absolute contents inset-[26.58%_25.09%_6.71%_25.15%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[6.78%_47.07%_77.61%_47.07%]" data-name="XMLID_54_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
        <g id="XMLID_54_">
          <path d={svgPaths.p39e6d500} fill="var(--fill-0, white)" id="XMLID_58_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid17() {
  return (
    <div className="absolute contents inset-[6.78%_47.07%_77.61%_47.07%]" data-name="XMLID_609_">
      <Xmlid7 />
    </div>
  );
}

function Xmlid6() {
  return (
    <div className="absolute inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_48_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, white)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid15() {
  return (
    <div className="absolute contents inset-[48.52%_79.05%_45.63%_5.34%]" data-name="XMLID_607_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_42_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, white)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid14() {
  return (
    <div className="absolute contents inset-[48.52%_5.34%_45.63%_79.05%]" data-name="XMLID_606_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_36_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, white)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute contents inset-[71.45%_69.99%_16.13%_17.59%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_30_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, white)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid12() {
  return (
    <div className="absolute contents inset-[19.03%_17.58%_68.55%_70%]" data-name="XMLID_604_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_24_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, white)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid11() {
  return (
    <div className="absolute contents inset-[19.03%_69.99%_68.54%_17.59%]" data-name="XMLID_602_">
      <Xmlid2 />
    </div>
  );
}

function Xmlid1() {
  return (
    <div className="absolute inset-[71.44%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, white)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid16() {
  return (
    <div className="absolute contents inset-[71.44%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid1 />
    </div>
  );
}

function Xmlid10() {
  return (
    <div className="absolute contents inset-[6.78%_5.34%_6.71%_5.34%]" data-name="XMLID_600_">
      <Xmlid19 />
      <Xmlid17 />
      <Xmlid15 />
      <Xmlid14 />
      <Xmlid13 />
      <Xmlid12 />
      <Xmlid11 />
      <Xmlid16 />
    </div>
  );
}

function Xmlid() {
  return (
    <div className="absolute inset-[76.34%_38.66%_17.8%_38.67%]" data-name="XMLID_12_">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, white)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid18() {
  return (
    <div className="absolute contents inset-[76.34%_38.66%_17.8%_38.67%]" data-name="XMLID_610_">
      <Xmlid />
    </div>
  );
}

function Xmlid9() {
  return (
    <div className="absolute contents inset-[6.78%_5.34%_6.71%_5.34%]" data-name="XMLID_599_">
      <Xmlid10 />
      <Xmlid18 />
    </div>
  );
}

function LightBulb() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="light-bulb 1">
      <Xmlid9 />
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <LightBulb />
    </div>
  );
}

function SelectBase5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div 
          className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" 
          onClick={onClick}
        >
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Knowledge Base</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase11({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase5 onClick={onClick} />
    </div>
  );
}

function NavBase10({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase11 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd4({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 onClick={onClick} />
    </div>
  );
}

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_2194)" id="audit-report 1">
          <path d={svgPaths.p3bcdc600} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_2194">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix6() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <AuditReport />
    </div>
  );
}

function SelectBase6({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div 
          className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" 
          onClick={onClick}
        >
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Audit Trail</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase13({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 onClick={onClick} />
    </div>
  );
}

function NavBase12({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase13 onClick={onClick} />
      </div>
    </div>
  );
}

function NavPpd5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 onClick={onClick} />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.67%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
        <g id="Group">
          <path d={svgPaths.p17f0580} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute bottom-[12.5%] left-0 right-[54.17%] top-1/2" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 7.5">
        <g id="Group">
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute inset-[62.5%_18.75%_16.67%_60.42%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.16667 4.16667">
        <g id="Group">
          <path d={svgPaths.pf3d6500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2689 10.8325">
        <g id="Group">
          <path d={svgPaths.p3bf0acf0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <Group17 />
      <Group18 />
    </div>
  );
}

function Profile() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="profile 1">
      <Group14 />
      <Group15 />
      <Group16 />
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <Profile />
    </div>
  );
}

function SelectBase7({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onUserManagementClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 onUserManagementClick={onUserManagementClick} />
    </div>
  );
}

function NavBase14({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase15 onUserManagementClick={onUserManagementClick} />
      </div>
    </div>
  );
}

function NavPpd6({ onUserManagementClick }: { onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 onUserManagementClick={onUserManagementClick} />
    </div>
  );
}

function Layer3() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
        <g id="Layer 2">
          <path d={svgPaths.p1fb61e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p5d8bb00} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative size-[20px]" data-name="settings 1">
      <Layer3 />
    </div>
  );
}

function InputPrefix8() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[10px] py-[6px] relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "154" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Settings />
        </div>
      </div>
    </div>
  );
}

function SelectBase8({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full cursor-pointer" onClick={onSettingsClick}>
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix8 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase17({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase8 onSettingsClick={onSettingsClick} />
    </div>
  );
}

function NavBase16({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase17 onSettingsClick={onSettingsClick} />
      </div>
    </div>
  );
}

function NavPpd7({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase16 onSettingsClick={onSettingsClick} />
    </div>
  );
}

function Navigation({ onMyProfileClick, onReportsClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onSettingsClick, onUserManagementClick }: { onMyProfileClick?: () => void; onReportsClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onSettingsClick?: () => void; onUserManagementClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd onMyProfileClick={onMyProfileClick} />
      <NavPpd1 />
      <NavPamd onClick={onDataClick} />
      <NavPpd2 onReportsClick={onReportsClick} />
      <NavPpd4 onClick={onKnowledgeBaseClick} />
      <NavPpd5 onClick={onAuditTrailClick} />
      <NavPpd6 onUserManagementClick={onUserManagementClick} />
      <NavPpd7 onSettingsClick={onSettingsClick} />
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

function NavSide({ onMyProfileClick, onReportsClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onSettingsClick, onUserManagementClick }: { onMyProfileClick?: () => void; onReportsClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onSettingsClick?: () => void; onUserManagementClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="flex justify-center w-full">
        <div style={{ width: '162px', height: '117.11px' }}>
          <NewLogo />
        </div>
      </div>
      <Navigation onMyProfileClick={onMyProfileClick} onReportsClick={onReportsClick} onDataClick={onDataClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onSettingsClick={onSettingsClick} onUserManagementClick={onUserManagementClick} />
      <Frame />
    </div>
  );
}

export default function DashboardFeedbackFormPage({ onBackToHome, onMyProfileClick, onCSMSFormClick, onSeeBreakdownClick, onSeeAgeBreakdownClick, onClientSexBreakdownClick, onPurposeOfVisitBreakdownClick, onStatusOfComplaintBreakdownClick, onNatureOfComplaintBreakdownClick, onSuggestionsCommentsBreakdownClick, onReportsClick, onLogout, onRespondentsBreakdownClick, onDataClick, onKnowledgeBaseClick, onAuditTrailClick, onSettingsClick, onUserManagementClick }: { onBackToHome?: () => void; onMyProfileClick?: () => void; onCSMSFormClick?: () => void; onSeeBreakdownClick?: () => void; onSeeAgeBreakdownClick?: () => void; onClientSexBreakdownClick?: () => void; onPurposeOfVisitBreakdownClick?: () => void; onStatusOfComplaintBreakdownClick?: () => void; onNatureOfComplaintBreakdownClick?: () => void; onSuggestionsCommentsBreakdownClick?: () => void; onReportsClick?: () => void; onLogout?: () => void; onRespondentsBreakdownClick?: () => void; onDataClick?: () => void; onKnowledgeBaseClick?: () => void; onAuditTrailClick?: () => void; onSettingsClick?: () => void; onUserManagementClick?: () => void }) {
  const [isAgeBreakdownOverlayOpen, setIsAgeBreakdownOverlayOpen] = useState(false);
  const [isClientSexBreakdownOverlayOpen, setIsClientSexBreakdownOverlayOpen] = useState(false);
  const [isPurposeOfVisitBreakdownOverlayOpen, setIsPurposeOfVisitBreakdownOverlayOpen] = useState(false);
  const [isStatusOfComplaintBreakdownOverlayOpen, setIsStatusOfComplaintBreakdownOverlayOpen] = useState(false);
  const [isNatureOfComplaintBreakdownOverlayOpen, setIsNatureOfComplaintBreakdownOverlayOpen] = useState(false);
  const [isSuggestionsCommentsBreakdownOverlayOpen, setIsSuggestionsCommentsBreakdownOverlayOpen] = useState(false);

  const handleSeeAgeBreakdownClick = () => {
    setIsAgeBreakdownOverlayOpen(true);
  };

  const handleCloseAgeBreakdown = () => {
    setIsAgeBreakdownOverlayOpen(false);
  };

  const handleSeeClientSexBreakdownClick = () => {
    setIsClientSexBreakdownOverlayOpen(true);
  };

  const handleCloseClientSexBreakdown = () => {
    setIsClientSexBreakdownOverlayOpen(false);
  };

  const handleSeePurposeOfVisitBreakdownClick = () => {
    setIsPurposeOfVisitBreakdownOverlayOpen(true);
  };

  const handleClosePurposeOfVisitBreakdown = () => {
    setIsPurposeOfVisitBreakdownOverlayOpen(false);
  };

  const handleSeeStatusOfComplaintBreakdownClick = () => {
    setIsStatusOfComplaintBreakdownOverlayOpen(true);
  };

  const handleCloseStatusOfComplaintBreakdown = () => {
    setIsStatusOfComplaintBreakdownOverlayOpen(false);
  };

  const handleSeeNatureOfComplaintBreakdownClick = () => {
    setIsNatureOfComplaintBreakdownOverlayOpen(true);
  };

  const handleCloseNatureOfComplaintBreakdown = () => {
    setIsNatureOfComplaintBreakdownOverlayOpen(false);
  };

  const handleSeeSuggestionsCommentsBreakdownClick = () => {
    setIsSuggestionsCommentsBreakdownOverlayOpen(true);
  };

  const handleCloseSuggestionsCommentsBreakdown = () => {
    setIsSuggestionsCommentsBreakdownOverlayOpen(false);
  };

  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Dashboard Feedback Form Page">
      <ProfileMenu onLogout={onLogout} />
      <FeedbackForm onBackToHome={onBackToHome} onCSMSFormClick={onCSMSFormClick} onSeeBreakdownClick={onSeeBreakdownClick} onSeeAgeBreakdownClick={handleSeeAgeBreakdownClick} onClientSexBreakdownClick={handleSeeClientSexBreakdownClick} onPurposeOfVisitBreakdownClick={handleSeePurposeOfVisitBreakdownClick} onStatusOfComplaintBreakdownClick={handleSeeStatusOfComplaintBreakdownClick} onNatureOfComplaintBreakdownClick={handleSeeNatureOfComplaintBreakdownClick} onSuggestionsCommentsBreakdownClick={handleSeeSuggestionsCommentsBreakdownClick} onRespondentsBreakdownClick={onRespondentsBreakdownClick} />
      <div className="absolute bottom-0 h-[1080px] left-0 pointer-events-none top-0">
        <NavSide onMyProfileClick={onMyProfileClick} onReportsClick={onReportsClick} onDataClick={onDataClick} onKnowledgeBaseClick={onKnowledgeBaseClick} onAuditTrailClick={onAuditTrailClick} onSettingsClick={onSettingsClick} onUserManagementClick={onUserManagementClick} />
      </div>
      {isAgeBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleCloseAgeBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <AgeBreakdownOverlay onClose={handleCloseAgeBreakdown} />
          </div>
        </div>
      )}
      {isClientSexBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleCloseClientSexBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <ClientSexBreakdownOverlay onClose={handleCloseClientSexBreakdown} />
          </div>
        </div>
      )}
      {isPurposeOfVisitBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleClosePurposeOfVisitBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <PurposeOfVisitBreakdownOverlay onClose={handleClosePurposeOfVisitBreakdown} />
          </div>
        </div>
      )}
      {isStatusOfComplaintBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleCloseStatusOfComplaintBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <StatusOfComplaintBreakdownOverlay onClose={handleCloseStatusOfComplaintBreakdown} />
          </div>
        </div>
      )}
      {isNatureOfComplaintBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleCloseNatureOfComplaintBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <NatureOfComplaintBreakdownOverlay onClose={handleCloseNatureOfComplaintBreakdown} />
          </div>
        </div>
      )}
      {isSuggestionsCommentsBreakdownOverlayOpen && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 pointer-events-auto" onClick={handleCloseSuggestionsCommentsBreakdown}>
          <div className="w-[900px] max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <SuggestionsCommentsBreakdownOverlay onClose={handleCloseSuggestionsCommentsBreakdown} />
          </div>
        </div>
      )}
    </div>
  );
}