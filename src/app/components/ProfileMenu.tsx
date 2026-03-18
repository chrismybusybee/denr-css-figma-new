import { useState } from "react";
import LogoutOverlay from "../../imports/PrimitiveDiv-239-742";

// Profile menu SVG paths
const profileMenuSvgPaths = {
  p2026e800: "M15.8333 17.5V15.8333C15.8333 14.9493 15.4821 14.1014 14.857 13.4763C14.2319 12.8512 13.3841 12.5 12.5 12.5H7.5C6.61595 12.5 5.7681 12.8512 5.14298 13.4763C4.51786 14.1014 4.16667 14.9493 4.16667 15.8333V17.5",
  p32ab0300: "M10 9.16667C11.8409 9.16667 13.3333 7.67428 13.3333 5.83333C13.3333 3.99238 11.8409 2.5 10 2.5C8.15905 2.5 6.66667 3.99238 6.66667 5.83333C6.66667 7.67428 8.15905 9.16667 10 9.16667Z"
};

function ProfileText() {
  return (
    <div className="h-[20px] relative shrink-0 w-[134.012px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[67.5px] not-italic text-[#101828] text-[14px] text-center top-[-1.2px] whitespace-nowrap">Juan Reyes Dela Cruz</p>
      </div>
    </div>
  );
}

function ProfileText1() {
  return (
    <div className="h-[15.988px] relative shrink-0 w-[36.063px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] text-center">Admin</p>
      </div>
    </div>
  );
}

function ProfileContainer2() {
  return (
    <div className="h-[35.987px] relative shrink-0 w-[134.012px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end relative size-full">
        <ProfileText />
        <ProfileText1 />
      </div>
    </div>
  );
}

function ProfileIcon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={profileMenuSvgPaths.p2026e800} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={profileMenuSvgPaths.p32ab0300} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function ProfileContainer3() {
  return (
    <div className="bg-[#d1d5dc] relative rounded-[26843500px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <ProfileIcon1 />
      </div>
    </div>
  );
}

function ProfileContainer1() {
  return (
    <div className="h-[40px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] h-full items-center relative">
        <ProfileContainer2 />
        <ProfileContainer3 />
      </div>
    </div>
  );
}

function ProfileButton({ onClick }: { onClick?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div 
        className="content-stretch flex items-center relative rounded-[10px] shrink-0 w-[186px] cursor-pointer" 
        data-name="Button" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <ProfileContainer1 />
      </div>
      
      {isOpen && (
        <>
          {/* Click outside to close overlay */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Logout overlay */}
          <div className="absolute right-0 top-[calc(100%+8px)] w-[222.4px] h-[100.99px] z-50">
            <LogoutOverlay onLogout={() => {
              setIsOpen(false);
              onClick?.();
            }} />
          </div>
        </>
      )}
    </div>
  );
}

export default function ProfileMenu({ onLogout }: { onLogout?: () => void }) {
  return (
    <div className="absolute right-[40px] top-[40px] z-50">
      <ProfileButton onClick={onLogout} />
    </div>
  );
}