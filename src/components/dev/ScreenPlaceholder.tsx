// Temporary: marks a route that exists but isn't built yet.
// Screen IDs come from docs/design-map.md (M = mobile, D = desktop, A = admin).
type ScreenPlaceholderProps = {
  title: string;
  route: string;
  mobile?: string;
  desktop?: string;
  admin?: string;
  notes?: string;
};

export function ScreenPlaceholder({ title, route, mobile, desktop, admin, notes }: ScreenPlaceholderProps) {
  return (
    <section className="mx-auto w-full max-w-3xl space-y-3 p-6">
      <p className="font-mono text-xs text-muted">{route}</p>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
        {mobile && (
          <>
            <dt className="text-muted">Mobile</dt>
            <dd>{mobile}</dd>
          </>
        )}
        {desktop && (
          <>
            <dt className="text-muted">Desktop</dt>
            <dd>{desktop}</dd>
          </>
        )}
        {admin && (
          <>
            <dt className="text-muted">Admin</dt>
            <dd>{admin}</dd>
          </>
        )}
      </dl>
      {notes && <p className="text-sm text-muted">{notes}</p>}
      <p className="text-xs text-muted">Placeholder · not built yet</p>
    </section>
  );
}
