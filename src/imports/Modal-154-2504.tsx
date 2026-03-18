import svgPaths from "./svg-8bslb9opql";

function Close({ onClose }: { onClose?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Close">
      <div className="flex flex-col items-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end p-[20px] relative w-full">
          <button 
            className="block cursor-pointer h-[14px] opacity-30 relative shrink-0 w-[15px] hover:opacity-60 transition-opacity" 
            data-name="Icon - X Mark"
            onClick={onClose}
          >
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
              <path d={svgPaths.p6869680} fill="var(--fill-0, black)" id="X Mark" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function Bling() {
  return (
    <div className="absolute inset-[1.43%_20.37%_84.29%_70.37%]" data-name="bling">
      <div className="absolute inset-[-6.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5 22.5">
          <g id="bling">
            <path d="M11.25 1.25V7.25" id="Line" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M11.25 15.25V21.25" id="Line_2" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M1.25 11.25H7.25" id="Line_3" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M15.25 11.25H21.25" id="Line_4" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Bling1() {
  return (
    <div className="absolute bottom-[1.43%] left-[17.59%] right-3/4 top-[87.14%]" data-name="bling">
      <div className="absolute inset-[-7.81%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.5 18.5">
          <g id="bling">
            <path d="M9.25 1.25V5.25" id="Line" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M9.25 13.25V17.25" id="Line_2" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M1.25 9.25H5.25" id="Line_3" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M13.25 9.25H17.25" id="Line_4" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-1/2 top-1/2">
      <div className="absolute left-[58px] size-[100px] top-[20px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 100">
          <circle cx="50" cy="50" fill="var(--fill-0, #165575)" id="Ellipse 33" opacity="0.75" r="50" />
        </svg>
      </div>
      <div className="absolute left-[64.25px] size-[87.5px] top-[26.25px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87.5 87.5">
          <circle cx="43.75" cy="43.75" fill="var(--fill-0, #165575)" id="Ellipse 34" r="43.75" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[40px] top-1/2" data-name="Icon > Alert">
        <div className="absolute inset-[12.5%_6.25%_18.75%_6.25%]" data-name="Path (Stroke) (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 27.5">
            <path d={svgPaths.pc130f0} fill="var(--fill-0, white)" id="Path (Stroke) (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Illustration() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[10px] relative shrink-0 w-[250px]" data-name="Illustration">
      <div className="h-[140px] relative shrink-0 w-[216px]" data-name="Illustration">
        <div className="absolute inset-[20%_0_30%_0]" data-name="Background">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 216 70">
            <path d={svgPaths.p2e9f7400} fill="var(--fill-0, #F8F9FA)" id="Background" />
          </svg>
        </div>
        <Bling />
        <Bling1 />
        <Group />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center leading-[0] not-italic pb-[20px] relative shrink-0 text-center w-full" data-name="Text">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center relative shrink-0 text-[32px] text-black tracking-[-0.5px] whitespace-nowrap">
        <p className="leading-[normal]">Successful</p>
      </div>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center min-w-full relative shrink-0 text-[#6c757d] text-[14px] tracking-[-0.32px] w-[min-content]">
        <p className="leading-[1.25]">Added successfully</p>
      </div>
    </div>
  );
}

function Button({ onClick, onOkClick }: { onClick?: () => void; onOkClick?: () => void }) {
  const handleClick = () => {
    if (onOkClick) {
      onOkClick();
    }
    if (onClick) {
      onClick();
    }
  };
  
  return (
    <div 
      className="bg-[#149d20] h-[48px] relative rounded-[5px] shrink-0 w-full cursor-pointer hover:bg-[#128d1b] transition-colors" 
      data-name="Button"
      onClick={handleClick}
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
          <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">Ok</p>
        </div>
      </div>
    </div>
  );
}

function Contents({ onClose, onOkClick }: { onClose?: () => void; onOkClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center pb-[40px] px-[60px] relative shrink-0" data-name="Contents">
      <Illustration />
      <Text />
      <Button onClick={onClose} onOkClick={onOkClick} />
    </div>
  );
}

export default function Modal({ onClose, onOkClick }: { onClose?: () => void; onOkClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip relative rounded-[10px] size-full" data-name="Modal">
      <Close onClose={onClose} />
      <Contents onClose={onClose} onOkClick={onOkClick} />
    </div>
  );
}