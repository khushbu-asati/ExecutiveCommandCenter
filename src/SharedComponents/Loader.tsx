export default function Loader({
  className = "w-4 h-4",
}: {
  className?: string;
}) {
  return (
    <div className={`border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin ${className}`} />
  );
}
