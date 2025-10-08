export default function SubHeader() {
  return (
    <div className="flex justify-between items-center text-zinc-500 font-semibold rounded py-5 px-2.5">
      <div className="flex flex-col gap-1 text-left">
        <h2
          className="text-2xl font-bold bg-clip-text text-transparent"
          style={{
            background: "linear-gradient(83.2deg,#3e5ae2 10.8%, #803be2 94.3%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Executive Dashboard
        </h2>
        <span className="text-sm">
          Complete organizational overview and strategic insights
        </span>
      </div>
      <div className="text-right">
        <span className="text-xs">
          Date Range:
          <span className="font-normal"> 01/01/24 - 31/12/25</span>
        </span>
      </div>
    </div>
  );
}
