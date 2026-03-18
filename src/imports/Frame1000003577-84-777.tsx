import svgPaths from "./svg-mwr4z8ro68";

function Group() {
  return (
    <div className="absolute inset-[6.79%_0]" data-name="Group">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 160.001 138.27">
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
    <div className="-translate-x-1/2 absolute left-[calc(50%-0.14px)] overflow-clip size-[160px] top-[175.72px]" data-name="woman-and-man-silhouettes-with-a-vertical-line 1">
      <Group />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-[66px] whitespace-pre-wrap">
      <p className="font-['Poppins:Medium',sans-serif] leading-none relative shrink-0 text-[#149d20] text-[16px] text-center w-full">Male</p>
      <p className="font-['Poppins:Bold',sans-serif] leading-[0] relative shrink-0 text-[0px] text-[32px] text-black w-full">
        <span className="font-['Poppins:SemiBold',sans-serif] leading-none">46</span>
        <span className="font-['Poppins:Regular',sans-serif] leading-none">%</span>
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 text-center">
      <p className="font-['Poppins:Medium',sans-serif] leading-none relative shrink-0 text-[#149d20] text-[16px]">Female</p>
      <p className="font-['Poppins:Bold',sans-serif] leading-[0] relative shrink-0 text-[0px] text-[32px] text-black">
        <span className="font-['Poppins:SemiBold',sans-serif] leading-none">50</span>
        <span className="font-['Poppins:Regular',sans-serif] leading-none">%</span>
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 text-center w-[66px]">
      <p className="font-['Poppins:Medium',sans-serif] leading-none relative shrink-0 text-[#149d20] text-[16px]">Did not specify</p>
      <p className="font-['Poppins:Bold',sans-serif] leading-[0] min-w-full relative shrink-0 text-[0px] text-[32px] text-black w-[min-content] whitespace-pre-wrap">
        <span className="font-['Poppins:SemiBold',sans-serif] leading-none">4</span>
        <span className="font-['Poppins:Regular',sans-serif] leading-none">%</span>
      </p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex items-end justify-between left-[45.36px] not-italic top-[98.07px] w-[312px]">
      <Frame1 />
      <Frame2 />
      <Frame3 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-white overflow-clip relative rounded-[10px] shadow-[0px_52px_15px_0px_rgba(0,0,0,0),0px_33px_13px_0px_rgba(0,0,0,0.01),0px_19px_11px_0px_rgba(0,0,0,0.05),0px_8px_8px_0px_rgba(0,0,0,0.09),0px_2px_5px_0px_rgba(0,0,0,0.1)] size-full">
      <WomanAndManSilhouettesWithAVerticalLine />
      <Frame4 />
      <p className="absolute font-['Montserrat:Bold',sans-serif] font-bold leading-none left-[calc(50%-181.15px)] text-[18px] text-black top-[24.5px]">Sex</p>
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