export default function DashHeader({ title, description, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-5xl">{title}</h1>{description && <p className="mt-2 text-xs text-muted-foreground">{description}</p>}</div>
      {children}
    </div>
  );
}
