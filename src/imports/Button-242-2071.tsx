import { useState, useRef, useEffect } from "react";
import svgPaths from "./svg-rbgo18coh6";
import PrimitiveDiv from "./PrimitiveDiv-243-21";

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

function Container1() {
  return (
    <div className="h-[35.987px] relative shrink-0 w-[134.012px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p2026e800} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p32ab0300} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container({ onClick }: { onClick?: () => void }) {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative cursor-pointer hover:opacity-90 transition-opacity" onClick={onClick}>
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

export default function Button({ onClick }: { onClick?: () => void }) {
  const [showLogoutOverlay, setShowLogoutOverlay] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        setShowLogoutOverlay(false);
      }
    };

    if (showLogoutOverlay) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showLogoutOverlay]);

  const handleButtonClick = () => {
    setShowLogoutOverlay(!showLogoutOverlay);
  };

  const handleLogoutClick = () => {
    setShowLogoutOverlay(false);
    if (onClick) {
      onClick();
    }
  };

  return (
    <div className="relative size-full">
      <div className="content-stretch flex items-center relative rounded-[10px] size-full" data-name="Button">
        <Container onClick={handleButtonClick} />
      </div>
      {showLogoutOverlay && (
        <div 
          ref={overlayRef}
          className="absolute top-[50px] right-0 w-[222.4px] h-[100.98px] z-[9999]"
          onClick={handleLogoutClick}
        >
          <PrimitiveDiv />
        </div>
      )}
    </div>
  );
}