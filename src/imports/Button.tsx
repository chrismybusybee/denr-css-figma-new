import svgPaths from "./svg-b2bpabd0v9";

export default function Button() {
  return (
    <div className="bg-[#009538] content-stretch cursor-pointer flex items-center justify-center overflow-clip relative rounded-[8px] size-full" data-name="Button">
      <div className="content-stretch flex gap-[8px] items-center justify-center pl-[16px] pr-[24px] py-[10px] relative shrink-0" data-name="state-layer">
        <div className="relative shrink-0 size-[18px]" data-name="icon">
          <div className="absolute inset-[20.83%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
              <path d={svgPaths.p1a0aca80} fill="var(--fill-0, white)" id="Vector" />
            </svg>
          </div>
        </div>
        <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[20px]">Add New</p>
        </div>
      </div>
    </div>
  );
}