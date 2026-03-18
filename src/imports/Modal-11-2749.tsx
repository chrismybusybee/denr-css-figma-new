import svgPaths from "./svg-8gfda3nyx5";

function IconXMark({ onClick }: { onClick?: () => void }) {
  return (
    <button className="block cursor-pointer h-[14px] relative shrink-0 w-[15px]" data-name="Icon - X Mark" onClick={onClick}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 14">
        <g id="Icon - X Mark" opacity="0.3">
          <path d={svgPaths.p6869680} fill="var(--fill-0, black)" id="X Mark" />
        </g>
      </svg>
    </button>
  );
}

function Close({ onClose }: { onClose?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Close">
      <div className="flex flex-col items-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-end p-[20px] relative w-full">
          <IconXMark onClick={onClose} />
        </div>
      </div>
    </div>
  );
}

function Illustration1() {
  return (
    <div className="h-[140px] relative shrink-0 w-[216px]" data-name="Illustration">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 216 140">
        <g id="Illustration">
          <path d={svgPaths.p3ada5c00} fill="var(--fill-0, #F8F9FA)" id="Background" />
          <g id="bling">
            <path d="M162 2V8" id="Line" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M162 16V22" id="Line_2" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M152 12H158" id="Line_3" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M166 12H172" id="Line_4" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
          <g id="bling_2">
            <path d="M46 122V126" id="Line_5" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M46 134V138" id="Line_6" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M38 130H42" id="Line_7" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
            <path d="M50 130H54" id="Line_8" stroke="var(--stroke-0, #165575)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
          </g>
          <g id="Group 2267">
            <circle cx="108" cy="70" fill="var(--fill-0, #165575)" id="Ellipse 33" opacity="0.75" r="50" />
            <circle cx="108" cy="70" fill="var(--fill-0, #165575)" id="Ellipse 34" r="43.75" />
            <g id="Icon > Alert">
              <path d={svgPaths.p2ad68780} fill="var(--fill-0, white)" id="Path (Stroke) (Stroke)" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

function Illustration() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip py-[10px] relative shrink-0 w-[250px]" data-name="Illustration">
      <Illustration1 />
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center leading-[0] not-italic pb-[20px] relative shrink-0 text-center w-full" data-name="Text">
      <div className="capitalize flex flex-col font-['Poppins:SemiBold',sans-serif] justify-center relative shrink-0 text-[32px] text-black tracking-[-0.5px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Survey Submitted</p>
      </div>
      <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center relative shrink-0 text-[#6c757d] text-[14px] tracking-[-0.32px] w-full">
        <p className="leading-[1.25] whitespace-pre-wrap">Thank you. Your survey response has been saved successfully.</p>
      </div>
    </div>
  );
}

function Button({ onClick, onOk }: { onClick?: () => void; onOk?: () => void }) {
  const handleClick = () => {
    if (onClick) onClick();
    if (onOk) onOk();
  };

  return (
    <div className="bg-[#149d20] h-[48px] relative rounded-[5px] shrink-0 w-full cursor-pointer" data-name="Button" onClick={handleClick}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] relative size-full">
          <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[18px] text-white">Ok</p>
        </div>
      </div>
    </div>
  );
}

function Contents({ onClose, onOk }: { onClose?: () => void; onOk?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center pb-[40px] px-[60px] relative shrink-0 w-[408px]" data-name="Contents">
      <Illustration />
      <Text />
      <Button onClick={onClose} onOk={onOk} />
    </div>
  );
}

export default function Modal({ isOpen, onClose, onOk }: { isOpen: boolean; onClose: () => void; onOk?: () => void }) {
  if (!isOpen) return null;

  return (
    <>
      {/* 30% black background overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-30 z-40"
        onClick={onClose}
      />
      {/* Modal content */}
      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div className="bg-white content-stretch flex flex-col items-center overflow-clip relative rounded-[10px] w-[408px] pointer-events-auto" data-name="Modal">
          <Close onClose={onClose} />
          <Contents onClose={onClose} onOk={onOk} />
        </div>
      </div>
    </>
  );
}