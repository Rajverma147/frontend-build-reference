interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <h2
      className={`text-[11px] font-medium tracking-[0.16em] text-ink uppercase ${className}`}
    >
      {children}
    </h2>
  );
}
