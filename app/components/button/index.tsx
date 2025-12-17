interface BtnProps {
  title: string;
  onClick: () => void;
}

export const Button = ({ title, onClick }: BtnProps) => {
  return (
    <button
      className="bg-[#013941] py-5 px-10 gap-2 rounded-[30px] h-15 w-full font-bold text-[#E6FBF2] sm:py-3.5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#013941] focus:ring-offset-2 text-sm sm:text-base mt-8"
      style={{ fontFamily: "Instrument Sans" }}
      onClick={onClick}
    >
      {title}
    </button>
  );
};
