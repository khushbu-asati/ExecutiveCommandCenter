export default function Header() {
  return (
    <header className="flex justify-between items-center gradientBg text-white rounded py-5 px-4">
      <div className="flex flex-col gap-1 text-left">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <img src="/images/Logo.webp" alt="" className="size-8" />
          Executive Command Center
        </h1>
        <span className="text-sm">
          Strategic insights and company-wide analytics
        </span>
      </div>
      <div className="text-right">
        <h2 className="font-bold mb-[-4px] flex items-center gap-1">
          <img src="/images/Star.webp" alt="" className="size-5" />
          AI-Powered
        </h2>
        <span className="text-xs">Real-time intelligence</span>
      </div>
    </header>
  );
}
