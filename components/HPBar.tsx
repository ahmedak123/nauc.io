type HPBarProps = {
  label: string;
  value: number;
};

export function HPBar({ label, value }: HPBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between text-xs font-black text-slate-200">
        <span>❤️ {label}</span>
        <span>{safeValue}/100</span>
      </div>
      <div className="h-5 overflow-hidden border-4 border-black bg-slate-900">
        <div
          className="h-full bg-lime-500 transition-all duration-500"
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
