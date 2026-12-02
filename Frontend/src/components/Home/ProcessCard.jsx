import GradientCard from "./GradientCard";

const ProcessCard = ({
  number,
  title,
  description,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      <GradientCard className="process-card flex flex-col items-center text-center">

        <span className="font-['Manrope'] font-bold text-[25.6px] leading-none text-[#0b4f4a] mb-4">
          {number}
        </span>

        <h3 className="font-['Poppins'] font-semibold text-[12px] text-black leading-tight mb-3">
          {title}
        </h3>

        <p className="font-['Inter'] text-[12px] text-[#475569] leading-[1.5] max-w-[168px]">
          {description}
        </p>

      </GradientCard>
    </div>
  );
};

export default ProcessCard;
