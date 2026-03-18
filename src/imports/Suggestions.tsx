import svgPaths from "./svg-oq2gr523k6";

export default function Suggestions() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-end relative size-full" data-name="Suggestions">
      <button className="bg-white content-stretch cursor-pointer flex gap-[12px] h-[42px] items-center px-[12.8px] py-[0.8px] relative rounded-[8px] shrink-0 w-[979px]" data-name="SatisfactionSurvey">
        <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
        <div className="relative shrink-0 size-[48px]" data-name="Radio buttons">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
            <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="container">
              <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="state-layer">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-name="icon">
                  <div className="absolute inset-[8.33%]" data-name="icon">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <g id="icon">
                        <path d={svgPaths.p3a58b490} fill="#009538" />
                        <path d={svgPaths.p240d7000} fill="#009538" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-[14px] min-h-px min-w-px relative" data-name="Primitive.label">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
            <p className="font-['Arial:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] text-left">Suggestions</p>
          </div>
        </div>
      </button>
      <div className="bg-[#f3f3f5] h-[64px] relative rounded-[8px] shrink-0 w-[939px]" data-name="Textarea">
        <div className="content-stretch flex items-start overflow-clip px-[12px] py-[8px] rounded-[inherit] size-full" />
        <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      </div>
    </div>
  );
}