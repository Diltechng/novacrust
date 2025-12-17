interface HeaderProps {
  title: string;
}
export const Header = ({ title }: HeaderProps) => {
  return (
    <div className="font-medium text-[#013941] text-center w-4/5">{title}</div>
  );
};
