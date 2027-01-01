export function Setup() {
  return (
    <div className="grid h-full place-items-center p-8">
      <div className="max-w-md space-y-3 text-center">
        <h1 className="text-2xl font-bold">ACES Manager isn’t configured</h1>
        <p className="text-sm text-muted-foreground">
          Add <code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> and{" "}
          <code>VITE_SITE_URL</code> to the repo’s <code>.env.local</code>, then restart the app.
        </p>
      </div>
    </div>
  );
}
