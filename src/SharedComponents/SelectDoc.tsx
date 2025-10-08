import { USER_DETAILS } from "../Constant/userDetails";

export default function SelectDoc({
  Icon,
  tabTitle,
}: {
  Icon: React.ElementType;
  tabTitle: string;
}) {
  return (
    <div className="flex gap-5 flex-col justify-center items-center border p-10 rounded-lg cursor-pointer hover:shadow-lg transition-shadow text-center">
      <Icon size={40} />
      <h3 className="font-semibold text-lg">
        Select {tabTitle} for {USER_DETAILS.name}
      </h3>
      <h4>Personalized for {USER_DETAILS.name}</h4>
    </div>
  );
}
