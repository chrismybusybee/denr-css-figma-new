import svgPaths from "./svg-wwcsidof7s";

function Paragraph() {
  return (
    <div className="h-[20px] relative shrink-0 w-[198.4px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#0a0a0a] text-[14px] top-[-1.2px] whitespace-nowrap">Juan Reyes Dela Cruz</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[15.988px] relative shrink-0 w-[198.4px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[12px]">Admin</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[39.987px] items-start left-[12px] top-[10px] w-[198.4px]" data-name="Container">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Container1() {
  return <div className="absolute bg-[rgba(0,0,0,0.1)] h-px left-0 top-[59.99px] w-[222.4px]" data-name="Container" />;
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p12257fa0} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2c1f680} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 8H6" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[47.75px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#0a0a0a] text-[14px] top-[-1.2px] whitespace-nowrap">Log out</p>
      </div>
    </div>
  );
}

function MenuItem({ onClick }: { onClick?: () => void }) {
  return (
    <div
      className="absolute content-stretch flex gap-[16px] h-[32px] items-center left-[4px] pl-[8px] rounded-[6px] top-[64.99px] w-[214.4px] cursor-pointer hover:bg-gray-100 transition-colors"
      data-name="Menu Item"
      onClick={onClick}
    >
      <Icon />
      <Text />
    </div>
  );
}

export default function PrimitiveDiv({ onLogoutClick }: { onLogoutClick?: () => void }) {
  return (
    <div className="bg-white border-[0.8px] border-[rgba(0,0,0,0.1)] border-solid overflow-clip relative rounded-[8px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] w-[222.4px] h-[100.99px]" data-name="Primitive.div">
      <Container />
      <Container1 />
      <MenuItem onClick={onLogoutClick} />
    </div>
  );
}