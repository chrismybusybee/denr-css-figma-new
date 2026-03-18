import svgPaths from "./svg-xvcxud2w70";

function IconCloseOverlay({ onClick }: { onClick?: () => void }) {
  return (
    <button className="block cursor-pointer relative shrink-0 size-[20px]" data-name="Icon > Close Overlay" onClick={onClick}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon > Close Overlay">
          <path d={svgPaths.p36fd5af1} fill="var(--fill-0, #6C757D)" id="X Mark" />
        </g>
      </svg>
    </button>
  );
}

function Close({ onClose }: { onClose?: () => void }) {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Close">
      <div className="flex flex-row justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-end pt-[40px] px-[40px] relative w-full">
          <IconCloseOverlay onClick={onClose} />
        </div>
      </div>
    </div>
  );
}

function FormHeading() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start not-italic relative shrink-0 w-full whitespace-pre-wrap" data-name="Form > Heading">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[99.36000061035156%] relative shrink-0 text-[#165575] text-[28px] w-full">Do you want to edit your information?</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] relative shrink-0 text-[#6c757d] text-[14px] tracking-[-0.32px] w-full">An OTP will be sent to the user’s email and contact number.</p>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col items-end pb-[20px] px-[60px] relative w-full">
          <FormHeading />
        </div>
      </div>
    </div>
  );
}

function Header({ onClose }: { onClose?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Header">
      <Close onClose={onClose} />
      <Content />
      <div className="h-px relative shrink-0 w-full" data-name="Divider">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 600 1">
          <path clipRule="evenodd" d="M600 1H0V0H600V1Z" fill="var(--fill-0, #C3C4C6)" fillRule="evenodd" id="Divider" />
        </svg>
      </div>
    </div>
  );
}

function ModalHeader({ onClose }: { onClose?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip relative rounded-tl-[10px] rounded-tr-[10px] shrink-0 w-full" data-name="Modal > Header">
      <Header onClose={onClose} />
    </div>
  );
}

function Button({ onClick }: { onClick?: () => void }) {
  return (
    <button className="cursor-pointer flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px]" data-name="Button" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative size-full">
          <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] text-left">Cancel</p>
        </div>
      </div>
    </button>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#149d20] flex-[1_0_0] h-[48px] min-h-px min-w-px relative rounded-[5px] cursor-pointer" data-name="Button" onClick={onClick}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative size-full">
          <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[16px] text-white">Generate OTP</p>
        </div>
      </div>
    </div>
  );
}

function Buttons({ onCancel, onGenerateOTP }: { onCancel?: () => void; onGenerateOTP?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-end px-[60px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Button onClick={onCancel} />
          </div>
          <Button1 onClick={onGenerateOTP} />
        </div>
      </div>
    </div>
  );
}

function ModalButtons({ onCancel, onGenerateOTP }: { onCancel?: () => void; onGenerateOTP?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-center justify-end pb-[40px] relative rounded-bl-[10px] rounded-br-[10px] shrink-0 w-full" data-name="Modal > Buttons">
      <Buttons onCancel={onCancel} onGenerateOTP={onGenerateOTP} />
    </div>
  );
}

function ForgotPassword({ onClose, onCancel, onGenerateOTP }: { onClose?: () => void; onCancel?: () => void; onGenerateOTP?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-start relative rounded-[10px] shrink-0 w-full" data-name="Forgot Password">
      <ModalHeader onClose={onClose} />
      <ModalButtons onCancel={onCancel} onGenerateOTP={onGenerateOTP} />
    </div>
  );
}

export default function Modal({ isOpen, onClose, onGenerateOTP }: { isOpen?: boolean; onClose?: () => void; onGenerateOTP?: () => void }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Dark overlay with 30% opacity */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-30 z-50"
        onClick={onClose}
      />
      {/* Modal centered on screen */}
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[291px] pointer-events-auto" onClick={(e) => e.stopPropagation()}>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[10px] size-full" data-name="Modal">
            <ForgotPassword onClose={onClose} onCancel={onClose} onGenerateOTP={onGenerateOTP} />
          </div>
        </div>
      </div>
    </>
  );
}