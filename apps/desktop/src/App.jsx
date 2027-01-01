import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { configured, supabase } from "@/lib/supabase";
import { Login } from "@/views/Login";
import { Shell } from "@/views/Shell";
import { Setup } from "@/views/Setup";

export default function App() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    if (!configured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  let view;
  if (!configured) view = <Setup />;
  else if (session === undefined) view = null;
  else if (!session) view = <Login />;
  else view = <Shell session={session} />;

  return (
    <>
      {view}
      <Toaster position="bottom-right" richColors />
    </>
  );
}
