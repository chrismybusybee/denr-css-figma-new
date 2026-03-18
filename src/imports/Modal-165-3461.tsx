import svgPaths from "./svg-fz9s7m8pvk";

function IconCloseOverlay({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="block cursor-pointer relative shrink-0 size-[20px]" data-name="Icon > Close Overlay">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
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
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-full" data-name="Form > Heading">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[99.36000061035156%] not-italic relative shrink-0 text-[#165575] text-[28px] w-full">Do you want to save changes?</p>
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
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 600 1">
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
    <button onClick={onClick} className="cursor-pointer flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#149d20] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative size-full">
          <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[#149d20] text-[16px] text-left whitespace-nowrap">Cancel</p>
        </div>
      </div>
    </button>
  );
}

function Button1({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[#149d20] cursor-pointer flex-[1_0_0] h-[48px] min-h-px min-w-px relative rounded-[5px]" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative size-full">
          <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Save</p>
        </div>
      </div>
    </button>
  );
}

function Buttons({ onCancelClick, onSaveClick }: { onCancelClick?: () => void; onSaveClick?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-end px-[60px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Button onClick={onCancelClick} />
          </div>
          <Button1 onClick={onSaveClick} />
        </div>
      </div>
    </div>
  );
}

function ModalButtons({ onCancelClick, onSaveClick }: { onCancelClick?: () => void; onSaveClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-center justify-end pb-[40px] relative rounded-bl-[10px] rounded-br-[10px] shrink-0 w-full" data-name="Modal > Buttons">
      <Buttons onCancelClick={onCancelClick} onSaveClick={onSaveClick} />
    </div>
  );
}

function ForgotPassword({ onClose, onCancelClick, onSaveClick }: { onClose?: () => void; onCancelClick?: () => void; onSaveClick?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-start relative rounded-[10px] shrink-0 w-full" data-name="Forgot Password">
      <ModalHeader onClose={onClose} />
      <ModalButtons onCancelClick={onCancelClick} onSaveClick={onSaveClick} />
    </div>
  );
}

export default function Modal({ onClose, onOkClick }: { onClose?: () => void; onOkClick?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[10px] size-full" data-name="Modal">
      <ForgotPassword onClose={onClose} onCancelClick={onClose} onSaveClick={onOkClick} />
    </div>
  );
}
