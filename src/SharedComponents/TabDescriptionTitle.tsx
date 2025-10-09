import { USER_DETAILS } from "../Constant/userDetails";

export default function TabDescriptionTitle({
  Icon,
  tabTitle,
  iconClass,
  iconBgClass,
  title,
  subtitle,
  details,
}: {
  Icon: React.ElementType;
  tabTitle: string;
  iconClass: string;
  iconBgClass?: string;
  title?: string;
  subtitle?: string;
  details?: string;
}) {
  return (
    <div className="flex gap-6 flex-col">
      <div className="flex items-center gap-2 text-lg font-semibold text-black">
        <Icon className={iconClass} size={20} />
        <h3 className="text-lg font-bold text-black text-left">
          {tabTitle} for {USER_DETAILS.name}
        </h3>
      </div>
      {title && (
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div
              className={`${iconBgClass} size-10 rounded-md flex items-center justify-center`}
            >
              <Icon className="text-white" size={20} />
            </div>
            <div className="flex flex-col items-start">
              <h4 className="text-lg font-bold text-black text-left">{title}</h4>
              <div className="text-sm text-zinc-500 text-left">
                AI-powered {subtitle} for {USER_DETAILS.name}
              </div>
            </div>
          </div>
          <span className="text-sm text-zinc-500 font-semibold">{details}</span>
        </div>
      )}
    </div>
  );
}
