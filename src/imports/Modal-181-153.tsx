import svgPaths from "./svg-omunsjlcv3";

function IconCloseOverlay({ onClick }: { onClick?: () => void }) {
  return (
    <button className="block cursor-pointer relative shrink-0 size-[20px]" data-name="Icon > Close Overlay" onClick={onClick}>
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
    <div className="content-stretch flex flex-col gap-[5px] items-start not-italic relative shrink-0 w-full" data-name="Form > Heading">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[99.36000061035156%] relative shrink-0 text-[#165575] text-[28px] w-full">Generate Report</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.25] relative shrink-0 text-[#6c757d] text-[14px] tracking-[-0.32px] w-full">Please select a quarter and enter the start and end dates.</p>
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">Quarter</p>
    </div>
  );
}

function PrimitiveSpan() {
  return (
    <div className="h-[20px] relative shrink-0 w-[88.738px]" data-name="Primitive.span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Poppins:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#717182] text-[14px] text-center whitespace-nowrap">Select quarter</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveButton() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[12.8px] py-[0.8px] relative size-full">
          <PrimitiveSpan />
          <Icon />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel />
      <PrimitiveButton />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">Start Date</p>
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] whitespace-nowrap">MM/DD/YYYY</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel1 />
      <TextInput />
    </div>
  );
}

function PrimitiveLabel2() {
  return (
    <div className="content-stretch flex h-[14px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Poppins:Regular',sans-serif] leading-[14px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">End Date</p>
    </div>
  );
}

function TextInput1() {
  return (
    <div className="bg-[#f3f3f5] h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[4px] relative size-full">
          <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] whitespace-nowrap">MM/DD/YYYY</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel2 />
      <TextInput1 />
    </div>
  );
}

function Content() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col items-end size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-end pb-[20px] px-[60px] relative w-full">
          <FormHeading />
          <Container />
          <Container1 />
          <Container2 />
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
    <button className="cursor-pointer flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px]" data-name="Button" onClick={onClick}>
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
    <button className="bg-[#149d20] cursor-pointer flex-[1_0_0] h-[48px] min-h-px min-w-px relative rounded-[5px]" data-name="Button" onClick={onClick}>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[40px] relative size-full">
          <p className="capitalize font-['Poppins:Regular',sans-serif] leading-[1.25] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Generate</p>
        </div>
      </div>
    </button>
  );
}

function Buttons({ onCancel, onGenerate }: { onCancel?: () => void; onGenerate?: () => void }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-end px-[60px] relative w-full">
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Button onClick={onCancel} />
          </div>
          <Button1 onClick={onGenerate} />
        </div>
      </div>
    </div>
  );
}

function ModalButtons({ onCancel, onGenerate }: { onCancel?: () => void; onGenerate?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-center justify-end pb-[40px] relative rounded-bl-[10px] rounded-br-[10px] shrink-0 w-full" data-name="Modal > Buttons">
      <Buttons onCancel={onCancel} onGenerate={onGenerate} />
    </div>
  );
}

function ForgotPassword({ onClose, onGenerate }: { onClose?: () => void; onGenerate?: () => void }) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20px] items-start relative rounded-[10px] shrink-0 w-full" data-name="Forgot Password">
      <ModalHeader onClose={onClose} />
      <ModalButtons onCancel={onClose} onGenerate={onGenerate} />
    </div>
  );
}

export default function Modal({ onClose, onGenerate }: { onClose?: () => void; onGenerate?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[10px] size-full" data-name="Modal">
      <ForgotPassword onClose={onClose} onGenerate={onGenerate} />
    </div>
  );
}