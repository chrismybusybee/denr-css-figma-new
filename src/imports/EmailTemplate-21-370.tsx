import svgPaths from "./svg-byu76ou9fv";
import imgImage4 from "figma:asset/5ea98aeb50a5ecaf0e63b05ea4d346db681a8bf8.png";
import imgImage2 from "figma:asset/bec1fc070b6e4813acb6f43c5281a7037016d83d.png";

function Group() {
  return (
    <div className="absolute contents left-[calc(41.67%+17px)] text-[rgba(0,30,60,0.74)] top-[874px]">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal left-[calc(41.67%+159.5px)] not-italic top-[874px] w-[285px]">DENR</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Light_Italic',sans-serif] font-light italic left-[calc(41.67%+159.5px)] top-[889px] w-[285px]">All rights reserved</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute contents leading-[normal] left-[calc(41.67%+12px)] text-[12.8px] text-center top-[750px] whitespace-pre-wrap" data-name="Footer">
      <div className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal left-[calc(41.67%+160px)] not-italic text-[#001e3c] top-[750px] w-[296px]">
        <p className="mb-0">Problems or questions? Call us on 22222222222</p>
        <p>{`or email  support@denr.com`}</p>
      </div>
      <Group />
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[53.86px] relative shrink-0 w-[83.56px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83.5593 53.8592">
        <g id="Icon">
          <g id="Icon_2">
            <circle cx="40.9269" cy="21.8758" id="Ellipse 11" r="19.5117" stroke="var(--stroke-0, #165575)" strokeWidth="2.80958" />
            <path d={svgPaths.p20fed640} id="Vector 1" stroke="var(--stroke-0, #165575)" strokeWidth="1.40479" />
            <path d={svgPaths.p1bbcbc00} id="Vector 2" stroke="var(--stroke-0, #165575)" strokeWidth="1.40479" />
            <path d={svgPaths.p301c8547} id="Vector 3" stroke="var(--stroke-0, #165575)" strokeWidth="1.40479" />
          </g>
          <path d={svgPaths.pbcf2640} fill="var(--fill-0, #165575)" id="Subtract" />
          <path d={svgPaths.p2938c100} fill="var(--fill-0, #165575)" id="Subtract_2" />
          <g clipPath="url(#clip0_21_374)" id="cursor 1">
            <path d={svgPaths.p7f52000} fill="var(--fill-0, #149D20)" id="Vector" />
            <path d={svgPaths.p9b7d300} fill="var(--fill-0, #165575)" id="Vector_2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_21_374">
            <rect fill="white" height="30.7943" transform="translate(42.9782 25.7943) rotate(-24.3048)" width="30.6203" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex flex-col gap-[2.81px] items-end relative shrink-0" data-name="Logo">
      <Icon />
      <div className="font-['Montserrat:Bold',sans-serif] font-bold leading-none relative shrink-0 text-[#165575] text-[33.715px] text-center tracking-[1.3486px] whitespace-nowrap">
        <p className="mb-0">DENR CLIENT</p>
        <p>SATISFACTIOSURVEY</p>
      </div>
    </div>
  );
}

function IconHeading() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-full" data-name="Icon + Heading">
      <Logo />
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[24px] text-black">Forgot Client ID?</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-name="Text">
      <p className="font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#333] text-[18px] w-[584px] whitespace-pre-wrap">Dear Juan,</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#333] text-[16px] tracking-[-0.32px] w-[584px] whitespace-pre-wrap">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.</p>
      <div className="flex flex-col font-['Poppins:Medium_Italic',sans-serif] h-[40px] italic justify-center leading-[0] relative shrink-0 text-[#149d20] text-[20px] text-center w-[584px]">
        <p className="decoration-solid leading-[72px] underline whitespace-pre-wrap">https://www.denr.ph</p>
      </div>
    </div>
  );
}

function TextButton() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0" data-name="Text + Button">
      <Text />
    </div>
  );
}

function EmailContents() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[30px] items-start left-[calc(25%+148px)] p-[50px] rounded-[20px] top-[113px]" data-name="Email > Contents">
      <div aria-hidden="true" className="absolute border border-[#c3c4c6] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <IconHeading />
      <TextButton />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[calc(8.33%+95px)] top-0">
      <div className="absolute h-[62px] left-[calc(8.33%+95px)] top-0 w-[1665px]" data-name="image 5">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[1554.84%] left-[-14.19%] max-w-none top-[-17.74%] w-[114.19%]" src={imgImage4} />
        </div>
      </div>
      <div className="absolute left-[calc(100%-38.39px)] size-[33.477px] top-[13.25px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.4766 33.4766">
          <circle cx="16.7383" cy="16.7383" fill="var(--fill-0, #5F6368)" id="Ellipse 2340" r="16.7383" />
        </svg>
      </div>
    </div>
  );
}

export default function EmailTemplate() {
  return (
    <div className="bg-[#fafafa] relative size-full" data-name="Email Template">
      <Footer />
      <div className="-translate-y-1/2 absolute h-[1080px] left-0 top-1/2 w-[290.194px]" data-name="image 4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[101.58%] left-0 max-w-none top-[-1.16%] w-[747.84%]" src={imgImage4} />
        </div>
      </div>
      <EmailContents />
      <Group1 />
      <div className="absolute left-[calc(41.67%+132px)] size-[56px] top-[809.5px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
    </div>
  );
}