import svgPaths from "./svg-87jzeuvpsv";
import imgIdCardImage from "figma:asset/98fa5f29970bec5909b9fa6824395045382a0460.png";
import imgQrCodeImage from "figma:asset/4d7e66b278c4a93c587ffb25ff96e50bfb4a2a25.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import { imgG3388 } from "./svg-4g34m";
import Logo from "./Logo-139-1987";
import { useState } from "react";
import PrintModal from "./Modal-139-1338";
import DownloadModal from "./Modal-139-1407";
import SurveyContent from "./SurveyContent";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2b580770} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12.6673 8H3.33398" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="h-[24px] relative shrink-0 w-[135px]" data-name="Link">
      <Icon />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[24px] left-[24px] not-italic text-[#4a5565] text-[16px] top-[-2.2px]" onClick={onBackToHome}>Back to Home</p>
    </div>
  );
}

function Container({ onBackToHome }: { onBackToHome?: () => void }) {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <Link onBackToHome={onBackToHome} />
    </div>
  );
}

function Frame5({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#fafafa] content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0 cursor-pointer" onClick={onClick}>
      <div className="capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9e9e9e] text-[14px] whitespace-nowrap">
        <p className="leading-none">Client Information</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[20px] py-[15px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_15px_4px_0px_rgba(0,0,0,0),0px_10px_4px_0px_rgba(0,0,0,0.01),0px_6px_3px_0px_rgba(0,0,0,0.05),0px_2px_2px_0px_rgba(0,0,0,0.09),0px_1px_1px_0px_rgba(0,0,0,0.1)] shrink-0">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#149d20] text-[14px] whitespace-nowrap">
        <p className="leading-none">Generate Client ID</p>
      </div>
    </div>
  );
}

function Frame6({ onClientInformationClick }: { onClientInformationClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Frame5 onClick={onClientInformationClick} />
      <Frame4 />
    </div>
  );
}

function G3() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.527px_-5.063px] mask-size-[18px_18px] relative size-full" data-name="g3388" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-6.25%_-3.11%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 9.49219">
          <g id="g3388">
            <path d={svgPaths.p20ca2080} id="path3390" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G4() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.813px_-10.688px] mask-size-[18px_18px] relative size-full" data-name="g3392" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-0.53px_-4.26%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4297 1.05469">
          <g id="g3392">
            <path d="M12.9023 0.527344H0.527344" id="path3394" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G5() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.656px_-10.688px] mask-size-[18px_18px] relative size-full" data-name="g3396" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-7.77%_-4.93%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7422 7.83984">
          <g id="g3396">
            <path d={svgPaths.p2fac7e00} id="path3398" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G6() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7.594px_-12.938px] mask-size-[18px_18px] relative size-full" data-name="g3400" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-0.53px_-18.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.86719 1.05469">
          <g id="g3400">
            <path d="M3.33984 0.527344H0.527344" id="path3402" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G7() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-7.594px_-15.188px] mask-size-[18px_18px] relative size-full" data-name="g3404" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-0.53px_-18.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.86719 1.05469">
          <g id="g3404">
            <path d="M3.33984 0.527344H0.527344" id="path3406" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G8() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.813px_-7.313px] mask-size-[18px_18px] relative size-full" data-name="g3408" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-0.53px_-31.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.74219 1.05469">
          <g id="g3408">
            <path d="M2.21484 0.527344H0.527344" id="path3410" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G9() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.656px_-0.527px] mask-size-[18px_18px] relative size-full" data-name="g3412" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-11.63%_-4.93%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7422 5.58984">
          <g id="g3412">
            <path d={svgPaths.p2b640200} id="path3414" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G2() {
  return (
    <div className="absolute contents inset-[2.93%]" data-name="g3382">
      <div className="absolute bottom-1/4 flex items-center justify-center left-[2.93%] right-[2.93%] top-[28.13%]">
        <div className="-scale-y-100 flex-none h-[8.438px] w-[16.945px]">
          <G3 />
        </div>
      </div>
      <div className="absolute flex inset-[59.38%_15.63%_40.62%_15.63%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[12.375px]">
          <G4 />
        </div>
      </div>
      <div className="absolute flex inset-[59.38%_20.31%_2.93%_20.31%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[6.785px] w-[10.687px]">
          <G5 />
        </div>
      </div>
      <div className="absolute flex inset-[71.88%_42.19%_28.12%_42.19%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[2.812px]">
          <G6 />
        </div>
      </div>
      <div className="absolute flex inset-[84.38%_42.19%_15.62%_42.19%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[2.812px]">
          <G7 />
        </div>
      </div>
      <div className="absolute bottom-[59.37%] flex items-center justify-center left-[15.63%] right-3/4 top-[40.63%]">
        <div className="-scale-y-100 flex-none h-px w-[1.688px]">
          <G8 />
        </div>
      </div>
      <div className="absolute flex inset-[2.93%_20.31%_71.87%_20.31%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[4.535px] w-[10.687px]">
          <G9 />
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
    <div className="absolute contents inset-0" data-name="g3380">
      <ClipPathGroup />
    </div>
  );
}

function G() {
  return (
    <div className="absolute contents inset-0" data-name="g3378">
      <G1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
      <G />
    </div>
  );
}

function StateLayer({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0 cursor-pointer" data-name="state-layer" onClick={onClick}>
      <Icon1 />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\\'wdth\\' 100" }}>
        <p className="leading-[20px]">Print</p>
      </div>
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <StateLayer onClick={onClick} />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute inset-[10.16%_7.08%]" data-name="Layer 41">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4519 14.3438">
        <g id="Layer 41">
          <path d={svgPaths.p324e0300} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p9ec3c40} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
      <Layer1 />
    </div>
  );
}

function StateLayer1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0 cursor-pointer" data-name="state-layer" onClick={onClick}>
      <Icon2 />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Download</p>
      </div>
    </div>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <StateLayer1 onClick={onClick} />
    </div>
  );
}

function Frame1({ onPrintClick, onDownloadClick }: { onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Button onClick={onPrintClick} />
      <Button1 onClick={onDownloadClick} />
    </div>
  );
}

function Frame2({ onPrintClick, onDownloadClick }: { onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">CLIENT ID</p>
      <Frame1 onPrintClick={onPrintClick} onDownloadClick={onDownloadClick} />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start leading-[normal] left-[167px] text-black top-[114.06px] w-[230px] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Light_Italic',sans-serif] italic relative shrink-0 text-[8px] w-full">First Name, Middle Name, Surname, Suffix</p>
      <p className="font-['Poppins:SemiBold',sans-serif] not-italic relative shrink-0 text-[20px] w-full">JUAN REYES DELA CRUZ</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start leading-[normal] left-[167px] text-black top-[174.65px] w-[230px] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Light_Italic',sans-serif] italic relative shrink-0 text-[8px] w-full">Client Reference Number:</p>
      <p className="font-['Poppins:SemiBold',sans-serif] not-italic relative shrink-0 text-[20px] w-full">DENR-CNO-0420960</p>
    </div>
  );
}

function Qr() {
  return (
    <div className="absolute contents left-[392.35px] top-[167.84px]" data-name="QR">
      <div className="absolute bg-white left-[392.35px] rounded-[5px] size-[112px] top-[167.84px]" data-name="QR Code Background" />
      <div className="absolute h-[100px] left-[398.03px] top-[173.84px] w-[100.641px]" data-name="QR Code Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgQrCodeImage} />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="bg-white h-[300px] overflow-clip relative rounded-[32px] shadow-[0px_86px_24px_0px_rgba(0,0,0,0),0px_55px_22px_0px_rgba(0,0,0,0.01),0px_31px_19px_0px_rgba(0,0,0,0.05),0px_14px_14px_0px_rgba(0,0,0,0.09),0px_3px_8px_0px_rgba(0,0,0,0.1)] shrink-0 w-[525px]" data-name="Container">
      <div className="absolute h-[350.043px] left-[0.44px] opacity-10 top-[-47.96px] w-[525px]" data-name="ID Card Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIdCardImage} />
      </div>
      <div className="absolute bg-[#009538] h-[300px] left-[0.44px] opacity-20 top-0 w-[524.558px]" data-name="ID Card Background" />
      <div className="absolute h-[125.385px] left-0 top-[-11.33px] w-[525.442px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 525.442 125.385">
          <path d={svgPaths.p1b678880} fill="url(#paint0_linear_11_3612)" id="Vector 2" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_11_3612" x1="109.079" x2="525.442" y1="62.6927" y2="62.6927">
              <stop stopColor="#A4D66B" />
              <stop offset="0.75" stopColor="white" />
              <stop offset="1" stopColor="#A4D66B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute h-[94.169px] left-0 top-[-3.19px] w-[525px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 525 94.1693">
          <path d={svgPaths.pb5cb8f0} fill="var(--fill-0, #009538)" id="Vector 1" />
        </svg>
      </div>
      <div className="absolute bg-white h-[153.63px] left-[32.62px] rounded-[5px] top-[113.6px] w-[114.218px]" data-name="ID Card Background" />
      <Container2 />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-[normal] left-[calc(50%-104.5px)] not-italic text-[28px] text-white top-[20.55px]">DENR CLIENT ID</p>
      <Container3 />
      <Qr />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <div className="font-['Poppins:Light_Italic',sans-serif] italic leading-[14px] relative shrink-0 text-[#364153] text-[14px] w-full whitespace-pre-wrap">
        <p className="font-['Poppins:Medium_Italic',sans-serif] mb-0">Important Notice:</p>
        <p className="mb-0">The Client ID is not an official DENR ID and not a valid government ID. It is only used as a reference number to store your basic information and contact details in the system. This helps avoid the need to register again every time you answer the DENR survey form.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="font-['Poppins:Medium_Italic',sans-serif] mb-0">Mahalagang Paalala:</p>
        <p>Ang Client ID ay hindi opisyal na DENR ID at hindi rin balidong government ID. Ginagamit lamang ito bilang reference number para sa iyong personal na impormasyon at contact details sa sistema. Layunin nito na maiwasan ang paulit-ulit na pagpaparehistro tuwing sasagot ka ng mga DENR survey form.</p>
      </div>
    </div>
  );
}

function FeedbackForm1({ onPrintClick, onDownloadClick }: { onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-center relative w-full">
        <Frame2 onPrintClick={onPrintClick} onDownloadClick={onDownloadClick} />
        <Container1 />
        <Frame3 />
      </div>
    </div>
  );
}

function Card({ onPrintClick, onDownloadClick }: { onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="bg-white relative rounded-bl-[14px] rounded-br-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm1 onPrintClick={onPrintClick} onDownloadClick={onDownloadClick} />
      </div>
    </div>
  );
}

function Frame7({ onClientInformationClick, onPrintClick, onDownloadClick }: { onClientInformationClick?: () => void; onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
      <Frame6 onClientInformationClick={onClientInformationClick} />
      <Card onPrintClick={onPrintClick} onDownloadClick={onDownloadClick} />
    </div>
  );
}

function FeedbackForm({ onBackToHome, onClientInformationClick, onPrintClick, onDownloadClick }: { onBackToHome?: () => void; onClientInformationClick?: () => void; onPrintClick?: () => void; onDownloadClick?: () => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.5px] w-[1523px]" data-name="FeedbackForm">
      <Container onBackToHome={onBackToHome} />
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px]">CLIENT PROFILE</p>
      <Frame7 onClientInformationClick={onClientInformationClick} onPrintClick={onPrintClick} onDownloadClick={onDownloadClick} />
    </div>
  );
}

function Update() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="update 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g clipPath="url(#clip0_11_3031)" id="update 1">
          <path d={svgPaths.pd528c80} fill="var(--fill-0, #165575)" id="Vector" />
          <path d={svgPaths.p37c55300} fill="var(--fill-0, #165575)" id="Vector_2" />
          <path d={svgPaths.p162f9a80} fill="var(--fill-0, #165575)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_11_3031">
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

function SelectBase() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none whitespace-pre-wrap">Update Information</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-white h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase />
    </div>
  );
}

function NavBase() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase1 />
      </div>
    </div>
  );
}

function NavPpd() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[6.56%_7.38%]" data-name="Layer_13">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3093 21.7188">
        <g id="Layer_13">
          <path d={svgPaths.p3603c6f0} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p31a0a9a0} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1ff03980} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p311f9d00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p52dce80} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p343b6700} fill="var(--fill-0, white)" id="Vector_6" />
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

function SelectBase1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc] cursor-pointer" data-name="Select Base" onClick={onClick}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none whitespace-pre-wrap">Proceed to Survey</p>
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

function NavBase3({ onProceedToSurveyClick }: { onProceedToSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 onClick={onProceedToSurveyClick} />
    </div>
  );
}

function NavBase2({ onProceedToSurveyClick }: { onProceedToSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase3 onProceedToSurveyClick={onProceedToSurveyClick} />
      </div>
    </div>
  );
}

function NavPamd({ onProceedToSurveyClick }: { onProceedToSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase2 onProceedToSurveyClick={onProceedToSurveyClick} />
    </div>
  );
}

function Navigation({ onProceedToSurveyClick }: { onProceedToSurveyClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPamd onProceedToSurveyClick={onProceedToSurveyClick} />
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

function NavSide({ onProceedToSurveyClick }: { onProceedToSurveyClick?: () => void }) {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <div className="w-[162px] h-[117.11px] flex items-center justify-center">
        <Logo />
      </div>
      <Navigation onProceedToSurveyClick={onProceedToSurveyClick} />
      <Frame />
    </div>
  );
}

export default function GenerateId({ onBackToHome, onClientInformationClick, onProceedToSurveyClick }: { onBackToHome?: () => void; onClientInformationClick?: () => void; onProceedToSurveyClick?: () => void }) {
  const [isPrintModalOpen, setPrintModalOpen] = useState(false);
  const [isDownloadModalOpen, setDownloadModalOpen] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);

  const handlePrintClick = () => {
    setPrintModalOpen(true);
  };

  const handlePrintModalClose = () => {
    setPrintModalOpen(false);
  };

  const handleDownloadClick = () => {
    setDownloadModalOpen(true);
  };

  const handleDownloadModalClose = () => {
    setDownloadModalOpen(false);
  };

  const handleProceedToSurvey = () => {
    setShowSurvey(true);
    if (onProceedToSurveyClick) {
      onProceedToSurveyClick();
    }
  };

  const handleBackFromSurvey = () => {
    setShowSurvey(false);
  };

  return (
    <>
      <div className="bg-white relative size-full" data-name="Generate ID">
        {!showSurvey ? (
          <FeedbackForm onBackToHome={onBackToHome} onClientInformationClick={onClientInformationClick} onPrintClick={handlePrintClick} onDownloadClick={handleDownloadClick} />
        ) : (
          <SurveyContent onBackToHome={onBackToHome} onBackClick={handleBackFromSurvey} />
        )}
        <div className="absolute bottom-0 h-[1079.5px] left-0 pointer-events-none top-[-0.5px]">
          <NavSide onProceedToSurveyClick={handleProceedToSurvey} />
        </div>
      </div>
      {isPrintModalOpen && (
        <>
          {/* Dark overlay background with 40% opacity */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-40 z-50"
            onClick={handlePrintModalClose}
          />
          {/* Modal centered on screen */}
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[264px] pointer-events-auto">
              <PrintModal onClose={handlePrintModalClose} />
            </div>
          </div>
        </>
      )}
      {isDownloadModalOpen && (
        <>
          {/* Dark overlay background with 40% opacity */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-40 z-50"
            onClick={handleDownloadModalClose}
          />
          {/* Modal centered on screen */}
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[264px] pointer-events-auto">
              <DownloadModal onClose={handleDownloadModalClose} />
            </div>
          </div>
        </>
      )}
    </>
  );
}