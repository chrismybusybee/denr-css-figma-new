import svgPaths from "./svg-zxhjftcort";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";
import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";
import imgLogoBagongPilipinas1 from "figma:asset/3755da749d864548e848c9b08a4110b6c4b67f56.png";
import { imgG3388 } from "./svg-nhw4u";

function Icon() {
  return (
    <div className="absolute left-0 size-[16px] top-[4px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pc38d9c0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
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
          <path d={svgPaths.p2b29a80} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd51e500} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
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
    <div className="bg-[#f9fafb] content-stretch flex items-start relative shrink-0 w-full" data-name="FeedbackForm">
      <Container onBackClick={onBackClick} />
    </div>
  );
}

function G9() {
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

function G10() {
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

function G11() {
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

function G12() {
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

function G13() {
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

function G14() {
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

function G15() {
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

function G8() {
  return (
    <div className="absolute contents inset-[2.93%]" data-name="g3382">
      <div className="absolute bottom-1/4 flex items-center justify-center left-[2.93%] right-[2.93%] top-[28.13%]">
        <div className="-scale-y-100 flex-none h-[8.438px] w-[16.945px]">
          <G9 />
        </div>
      </div>
      <div className="absolute flex inset-[59.38%_15.63%_40.62%_15.63%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[12.375px]">
          <G10 />
        </div>
      </div>
      <div className="absolute flex inset-[59.38%_20.31%_2.93%_20.31%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[6.785px] w-[10.687px]">
          <G11 />
        </div>
      </div>
      <div className="absolute flex inset-[71.88%_42.19%_28.12%_42.19%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[2.812px]">
          <G12 />
        </div>
      </div>
      <div className="absolute flex inset-[84.38%_42.19%_15.62%_42.19%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-px w-[2.812px]">
          <G13 />
        </div>
      </div>
      <div className="absolute bottom-[59.37%] flex items-center justify-center left-[15.63%] right-3/4 top-[40.63%]">
        <div className="-scale-y-100 flex-none h-px w-[1.688px]">
          <G14 />
        </div>
      </div>
      <div className="absolute flex inset-[2.93%_20.31%_71.87%_20.31%] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[4.535px] w-[10.687px]">
          <G15 />
        </div>
      </div>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <G8 />
    </div>
  );
}

function G7() {
  return (
    <div className="absolute contents inset-0" data-name="g3380">
      <ClipPathGroup />
    </div>
  );
}

function G6() {
  return (
    <div className="absolute contents inset-0" data-name="g3378">
      <G7 />
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
        <G6 />
      </div>
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Print</p>
      </div>
    </div>
  );
}

function G3() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.527px_-3.41px] mask-size-[18px_18px] relative size-full" data-name="g3061" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-3.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1172 15.1172">
          <g id="g3061">
            <path d={svgPaths.p3114ce40} id="path3063" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G4() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-6.826px_-0.527px] mask-size-[18px_18px] relative size-full" data-name="g3065" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-4.95%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7015 11.7015">
          <g id="g3065">
            <path d={svgPaths.p36949fc0} id="path3067" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G5() {
  return (
    <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-14.284px_-1.728px] mask-size-[18px_18px] relative size-full" data-name="g3069" style={{ maskImage: `url('${imgG3388}')` }}>
      <div className="absolute inset-[-26.52%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.04341 3.04341">
          <g id="g3069">
            <path d={svgPaths.p13ef1800} id="path3071" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="1.05469" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function G2() {
  return (
    <div className="absolute contents inset-[2.93%]" data-name="g3055">
      <div className="absolute flex inset-[18.95%_18.95%_2.93%_2.93%] items-center justify-center">
        <div className="-scale-y-100 flex-none size-[14.062px]">
          <G3 />
        </div>
      </div>
      <div className="absolute flex inset-[2.93%_2.93%_37.92%_37.92%] items-center justify-center">
        <div className="-scale-y-100 flex-none size-[10.647px]">
          <G4 />
        </div>
      </div>
      <div className="absolute flex inset-[9.6%_9.6%_79.35%_79.35%] items-center justify-center">
        <div className="-scale-y-100 flex-none size-[1.989px]">
          <G5 />
        </div>
      </div>
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <G2 />
    </div>
  );
}

function G1() {
  return (
    <div className="absolute contents inset-0" data-name="g3053">
      <ClipPathGroup1 />
    </div>
  );
}

function G() {
  return (
    <div className="absolute contents inset-0" data-name="g3051">
      <G1 />
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="icon">
        <G />
      </div>
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">Edit</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch cursor-pointer flex gap-[24px] items-center relative shrink-0">
      <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer />
      </div>
      <div className="bg-[#009538] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
        <StateLayer1 />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#149d20] text-[28px] tracking-[1.12px] whitespace-nowrap">KNOWLEDGE BASE</p>
      <Frame3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[192.13px] top-[40.72px]">
      <div className="relative shrink-0 size-[40px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[#149d20] text-[12px] w-[162.754px]">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function A() {
  return (
    <div className="bg-white h-[842px] overflow-clip relative shadow-[0px_138px_39px_0px_rgba(0,0,0,0),0px_88px_35px_0px_rgba(0,0,0,0.01),0px_50px_30px_0px_rgba(0,0,0,0.05),0px_22px_22px_0px_rgba(0,0,0,0.09),0px_6px_12px_0px_rgba(0,0,0,0.1)] shrink-0 w-[595px]" data-name="A4 - 1">
      <Frame />
      <p className="absolute font-['Poppins:SemiBold',sans-serif] leading-none left-[259px] not-italic text-[#149d20] text-[10px] top-[120.94px] whitespace-nowrap">Document Title</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-none left-[51.3px] not-italic text-[#149d20] text-[8px] top-[140.83px] whitespace-nowrap">Name of Office: DENR Central Office</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-none left-[51.3px] not-italic text-[#149d20] text-[8px] top-[157.21px] whitespace-nowrap">Total Number of Respondents as of: January 26, 2026 : 254</p>
    </div>
  );
}

function FeedbackForm2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FeedbackForm">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-center relative w-full">
        <Frame2 />
        <A />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-[14px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Card">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <FeedbackForm2 />
      </div>
    </div>
  );
}

function FeedbackForm({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32px] items-start left-[357px] top-[39.78px] w-[1523px]" data-name="FeedbackForm">
      <FeedbackForm1 onBackClick={onBackClick} />
      <Card />
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-start justify-between py-[10px] relative shrink-0 w-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center relative shrink-0" data-name="Logo">
        <div className="h-[48px] relative shrink-0 w-[85.333px]" data-name="DENR CSS LOGO WHITE 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogoWhite1} />
        </div>
        <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[18px] text-center text-white tracking-[0.72px] whitespace-nowrap whitespace-pre">
          <p className="mb-0">DENR CLIENT</p>
          <p className="mb-0">SATISFACTION</p>
          <p className="mb-0">{`MEASUREMENT `}</p>
          <p>SURVEY</p>
        </div>
      </div>
    </div>
  );
}

function User() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="user (2) 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="user (2) 1">
          <path d={svgPaths.p3fd7c00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function InputPrefix() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <User />
        </div>
      </div>
    </div>
  );
}

function SelectBase() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">my Profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase />
    </div>
  );
}

function NavBase() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Group() {
  return (
    <div className="absolute inset-[13%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
        <g id="Group">
          <path d={svgPaths.p1848a100} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p12f37100} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p1f5fd680} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p2c5fd100} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="overflow-clip relative shrink-0 size-[25px]" data-name="dashboard (1) 1">
      <Group />
    </div>
  );
}

function InputPrefix1() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

function SelectBase1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix1 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Dashboard</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase1 />
    </div>
  );
}

function NavBase2() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function Layer() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0581 24.9995">
        <g id="data">
          <path d={svgPaths.p2a0a3200} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p15ce0e80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p28d7a20} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p26598a00} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p1c45e100} fill="var(--fill-0, white)" id="Vector_5" />
          <path d={svgPaths.p311b51f0} fill="var(--fill-0, white)" id="Vector_6" />
          <path d={svgPaths.p31551700} fill="var(--fill-0, white)" id="Vector_7" />
          <path d={svgPaths.p81cfa00} fill="var(--fill-0, white)" id="Vector_8" />
          <path d={svgPaths.pa843500} fill="var(--fill-0, white)" id="Vector_9" />
          <path d={svgPaths.p24089a60} fill="var(--fill-0, white)" id="Vector_10" />
          <path d={svgPaths.p2c632280} fill="var(--fill-0, white)" id="Vector_11" />
          <path d={svgPaths.p37509500} fill="var(--fill-0, white)" id="Vector_12" />
          <path d={svgPaths.p2930c280} fill="var(--fill-0, white)" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Database() {
  return (
    <div className="h-[25px] overflow-clip relative shrink-0 w-[22.058px]" data-name="database 1">
      <Layer />
    </div>
  );
}

function InputPrefix2() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Database />
        </div>
      </div>
    </div>
  );
}

function SelectBase2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix2 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Data</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase2 />
    </div>
  );
}

function NavBase4() {
  return (
    <div className="content-stretch flex h-[43px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase5 />
      </div>
    </div>
  );
}

function NavPamd() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative shrink-0" data-name="Nav > PAMD">
      <NavBase4 />
    </div>
  );
}

function File() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="file 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_174_1394)" id="file 1">
          <path d={svgPaths.p31589a00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p72c1b00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3c18b800} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p28190580} fill="var(--fill-0, white)" id="Vector_4" />
        </g>
        <defs>
          <clipPath id="clip0_174_1394">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix3() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <File />
        </div>
      </div>
    </div>
  );
}

function SelectBase3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix3 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Reports</p>
          </div>
          <div className="flex h-[10px] items-center justify-center relative shrink-0 w-[5px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <div className="h-[5px] relative w-[10px]" data-name="Vector">
                <div className="absolute inset-[-20%_-10%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7">
                    <path d="M1 1L6 6L11 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase3 />
    </div>
  );
}

function NavBase6() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase7 />
      </div>
    </div>
  );
}

function NavPpd2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase6 />
    </div>
  );
}

function Xmlid8() {
  return (
    <div className="absolute inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_60_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9531 13.3422">
        <g id="XMLID_60_">
          <path d={svgPaths.p9ca0c40} fill="var(--fill-0, #165575)" id="XMLID_64_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid19() {
  return (
    <div className="absolute contents inset-[26.59%_25.1%_6.7%_25.14%]" data-name="XMLID_620_">
      <Xmlid8 />
    </div>
  );
}

function Xmlid7() {
  return (
    <div className="absolute inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_54_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.17188 3.12201">
        <g id="XMLID_54_">
          <path d={svgPaths.p39e6d500} fill="var(--fill-0, #165575)" id="XMLID_58_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid17() {
  return (
    <div className="absolute contents inset-[6.79%_47.07%_77.6%_47.07%]" data-name="XMLID_609_">
      <Xmlid7 />
    </div>
  );
}

function Xmlid6() {
  return (
    <div className="absolute inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_48_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_48_">
          <path d={svgPaths.p2ced7f00} fill="var(--fill-0, #165575)" id="XMLID_52_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid15() {
  return (
    <div className="absolute contents inset-[48.52%_79.06%_45.63%_5.33%]" data-name="XMLID_607_">
      <Xmlid6 />
    </div>
  );
}

function Xmlid5() {
  return (
    <div className="absolute inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_42_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.12201 1.17188">
        <g id="XMLID_42_">
          <path d={svgPaths.p2f8ffe00} fill="var(--fill-0, #165575)" id="XMLID_46_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid14() {
  return (
    <div className="absolute contents inset-[48.52%_5.35%_45.63%_79.04%]" data-name="XMLID_606_">
      <Xmlid5 />
    </div>
  );
}

function Xmlid4() {
  return (
    <div className="absolute inset-[71.45%_69.99%_16.13%_17.58%]" data-name="XMLID_36_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_36_">
          <path d={svgPaths.p162bb200} fill="var(--fill-0, #165575)" id="XMLID_40_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid13() {
  return (
    <div className="absolute contents inset-[71.45%_69.99%_16.13%_17.58%]" data-name="XMLID_605_">
      <Xmlid4 />
    </div>
  );
}

function Xmlid3() {
  return (
    <div className="absolute inset-[19.04%_17.59%_68.54%_69.98%]" data-name="XMLID_30_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48545 2.48402">
        <g id="XMLID_30_">
          <path d={svgPaths.pbbc9780} fill="var(--fill-0, #165575)" id="XMLID_34_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid12() {
  return (
    <div className="absolute contents inset-[19.04%_17.59%_68.54%_69.98%]" data-name="XMLID_604_">
      <Xmlid3 />
    </div>
  );
}

function Xmlid2() {
  return (
    <div className="absolute inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_24_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_24_">
          <path d={svgPaths.pf399a80} fill="var(--fill-0, #165575)" id="XMLID_28_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid11() {
  return (
    <div className="absolute contents inset-[19.03%_70.01%_68.54%_17.58%]" data-name="XMLID_602_">
      <Xmlid2 />
    </div>
  );
}

function Xmlid1() {
  return (
    <div className="absolute inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_18_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.48327 2.48545">
        <g id="XMLID_18_">
          <path d={svgPaths.p3096c300} fill="var(--fill-0, #165575)" id="XMLID_22_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid16() {
  return (
    <div className="absolute contents inset-[71.45%_17.58%_16.13%_70%]" data-name="XMLID_608_">
      <Xmlid1 />
    </div>
  );
}

function Xmlid10() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_600_">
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
    <div className="absolute inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_12_">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.53412 1.17188">
        <g id="XMLID_12_">
          <path d={svgPaths.p118d6cb0} fill="var(--fill-0, #165575)" id="XMLID_16_" />
        </g>
      </svg>
    </div>
  );
}

function Xmlid18() {
  return (
    <div className="absolute contents inset-[76.34%_38.68%_17.8%_38.65%]" data-name="XMLID_610_">
      <Xmlid />
    </div>
  );
}

function Xmlid9() {
  return (
    <div className="absolute contents inset-[6.79%_5.35%_6.7%_5.33%]" data-name="XMLID_599_">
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

function InputPrefix4() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <LightBulb />
        </div>
      </div>
    </div>
  );
}

function SelectBase4() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix4 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#149d20] text-[15px]">
            <p className="leading-none">Knowledge Base</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="bg-[#d9d9d9] h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase4 />
    </div>
  );
}

function NavBase8() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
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

function AuditReport() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="audit-report 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_174_1356)" id="audit-report 1">
          <path d={svgPaths.p30b2b6f0} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_174_1356">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function InputPrefix5() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <AuditReport />
        </div>
      </div>
    </div>
  );
}

function SelectBase5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix5 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Audit Trail</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase5 />
    </div>
  );
}

function NavBase10() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase11 />
      </div>
    </div>
  );
}

function NavPpd4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase10 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0_41.67%_58.33%_16.66%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 8.33333">
        <g id="Group">
          <path d={svgPaths.p17f0580} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-[12.5%] left-0 right-[54.17%] top-1/2" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 7.5">
        <g id="Group">
          <path d={svgPaths.p19fdaa78} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[62.5%_18.76%_16.67%_60.41%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.16667 4.16667">
        <g id="Group">
          <path d={svgPaths.pf3d6500} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.2689 10.8325">
        <g id="Group">
          <path d={svgPaths.p3bf0acf0} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[45.84%_3.5%_0_45.16%]" data-name="Group">
      <Group4 />
      <Group5 />
    </div>
  );
}

function Profile() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="profile 1">
      <Group1 />
      <Group2 />
      <Group3 />
    </div>
  );
}

function InputPrefix6() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <Profile />
        </div>
      </div>
    </div>
  );
}

function SelectBase6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix6 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">User Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase6 />
    </div>
  );
}

function NavBase12() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase13 />
      </div>
    </div>
  );
}

function NavPpd5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase12 />
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute inset-[5.64%_3.12%_5.59%_3.12%]" data-name="Layer 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.75 17.7536">
        <g id="Layer 2">
          <path d={svgPaths.p1fb61e00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p20a7c800} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative size-[20px]" data-name="settings 1">
      <Layer1 />
    </div>
  );
}

function InputPrefix7() {
  return (
    <div className="h-full relative rounded-bl-[10px] rounded-tl-[10px] shrink-0 w-[42px]" data-name="Input Prefix">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[10px] items-center justify-center px-[10px] py-[6px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "21" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <Settings />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectBase7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_0px_0px_0px_#cbdafc]" data-name="Select Base">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[3px] relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InputPrefix7 />
          </div>
          <div className="capitalize flex flex-[1_0_0] flex-col font-['Poppins:Regular',sans-serif] h-[28px] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[15px] text-white">
            <p className="leading-none">Settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavBase15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[5px] h-full items-center justify-center min-h-px min-w-px relative" data-name="Nav > Base">
      <div className="h-full rounded-br-[8px] rounded-tr-[8px] shrink-0 w-[7px]" data-name="Hide Bg Copy" />
      <SelectBase7 />
    </div>
  );
}

function NavBase14() {
  return (
    <div className="content-stretch flex h-[38px] items-center justify-center relative shrink-0 w-[304px]" data-name="Nav > Base">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <NavBase15 />
      </div>
    </div>
  );
}

function NavPpd6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Nav > PPD">
      <NavBase14 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[5px] items-start min-h-px min-w-px overflow-clip relative w-[317px]" data-name="Navigation">
      <NavPpd />
      <NavPpd1 />
      <NavPamd />
      <NavPpd2 />
      <NavPpd3 />
      <NavPpd4 />
      <NavPpd5 />
      <NavPpd6 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="h-[37.609px] relative shrink-0 w-[40px]" data-name="Logo-Bagong-Pilipinas 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLogoBagongPilipinas1} />
      </div>
      <div className="relative shrink-0 size-[40px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="font-['Inter:Medium',sans-serif] font-medium leading-none not-italic relative shrink-0 text-[12px] text-white w-[162.754px]">
        <p className="mb-0">Department of Environment</p>
        <p>and Natural Resources</p>
      </div>
    </div>
  );
}

function NavSide() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#13af77] gap-[40px] h-[1080px] items-center overflow-clip pointer-events-auto py-[40px] sticky to-[#a4d66b] top-0" data-name="Nav > Side">
      <Logo />
      <Navigation />
      <Frame1 />
    </div>
  );
}

export default function KnowledgeBase({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="bg-[#f9fafb] relative size-full" data-name="Knowledge Base_2">
      <FeedbackForm onBackClick={onBackClick} />
      <div className="absolute bottom-0 h-[1121.5px] left-0 pointer-events-none top-[0.5px]">
        <NavSide />
      </div>
    </div>
  );
}