import imgDenrCssLogoWhite1 from "figma:asset/151c2c6e31525430adac416f44b022cf0d0cb8ec.png";

export default function Logo() {
  return (
    <div className="content-stretch flex items-center justify-center py-[10px] relative size-full" data-name="Logo">
      <div className="content-stretch flex flex-col gap-[2.107px] items-center justify-center relative shrink-0 w-[162px] h-[117.11px]" data-name="Logo">
        <div className="h-[48px] relative shrink-0 w-[85.333px]" data-name="DENR CSS LOGO WHITE 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogoWhite1} />
        </div>
        <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[18px] text-center text-white tracking-[0.72px] whitespace-nowrap">
          <p className="mb-0">DENR CLIENT</p>
          <p className="mb-0">SATISFACTION</p>
          <p className="mb-0">{`MEASUREMENT `}</p>
          <p>SURVEY</p>
        </div>
      </div>
    </div>
  );
}