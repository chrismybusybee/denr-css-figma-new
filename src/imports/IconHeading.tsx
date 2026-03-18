import imgDenrCssLogo1 from "figma:asset/0e3b551485f79c9979fff3fa8e96662c9c0793e6.png";

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0">
      <div className="h-[80px] relative shrink-0 w-[142.222px]" data-name="DENR CSS LOGO 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDenrCssLogo1} />
      </div>
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[#165575] text-[0px] text-[32px] text-center tracking-[1.28px] whitespace-nowrap">
        <p className="mb-0">
          <span className="leading-none text-[#149d20]">DENR</span>
          <span className="leading-none">{` `}</span>
          <span className="leading-none">CLIENT</span>
          <span className="leading-none">{`  `}</span>
          <span className="leading-none">SATISFACTION</span>
        </p>
        <p>
          <span className="leading-none">{`MEASUREMENT `}</span>
          <span className="leading-none">SURVEY</span>
        </p>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Logo">
      <Frame />
    </div>
  );
}

export default function IconHeading() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative size-full" data-name="Icon + Heading">
      <Logo />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[24px] text-black">Forgot Client ID?</p>
    </div>
  );
}