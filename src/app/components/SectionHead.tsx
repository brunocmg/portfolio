type Props = {
  path: string;
  title: string;
  subtitle?: string;
};

export function Method({ children = "GET" }: { children?: string }) {
  return (
    <span className="inline-block font-mono text-[11px] font-medium leading-none bg-get text-on-get rounded px-1.5 py-1 mr-2 align-[1px]">
      {children}
    </span>
  );
}

export function SectionHead({ path, title, subtitle }: Props) {
  return (
    <div className="mb-10">
      <p className="font-mono text-[13px] text-muted mb-2">
        <Method />
        {path}
      </p>
      <h2 className="text-[clamp(1.75rem,4vw,2.4rem)] font-semibold tracking-tight leading-tight">{title}</h2>
      {subtitle && <p className="text-muted mt-2">{subtitle}</p>}
    </div>
  );
}
