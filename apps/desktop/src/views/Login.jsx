import { useState } from "react";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import logo from "@/assets/aces.png";
import logoWhite from "@/assets/aces-white.png";

export function Login() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState("email");
  const [busy, setBusy] = useState(false);

  async function sendCode(e) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: true },
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    setStep("code");
    toast.success(`Code sent to ${email}`);
  }

  async function verify(e) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code.trim(),
      type: "email",
    });
    setBusy(false);
    if (error) toast.error(error.message);
  }

  return (
    <div className="relative grid h-full place-items-center overflow-hidden p-6">
      <div className="absolute top-[-12rem] left-1/2 -z-10 size-[32rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm">
        <img src={logo} alt="" className="mx-auto h-12 dark:hidden" />
        <img src={logoWhite} alt="" className="mx-auto hidden h-12 dark:block" />
        <h1 className="mt-5 text-center text-xl font-bold">ACES Manager</h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          {step === "email" ? "Sign in with your editor email." : `Enter the code sent to ${email}.`}
        </p>

        {step === "email" ? (
          <form onSubmit={sendCode} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@sahrdaya.ac.in"
              />
            </div>
            <Button type="submit" className="h-10 w-full" disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <Mail data-icon="inline-start" />} Send code
            </Button>
          </form>
        ) : (
          <form onSubmit={verify} className="mt-6 space-y-4">
            <Input
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              required
              maxLength={10}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className="h-12 text-center font-heading text-2xl tracking-[0.5em]"
              placeholder="••••••"
            />
            <Button type="submit" className="h-10 w-full" disabled={busy || code.length < 6}>
              {busy && <Loader2 className="animate-spin" />} Sign in
            </Button>
            <Button type="button" variant="ghost" className="w-full" onClick={() => setStep("email")}>
              <ArrowLeft data-icon="inline-start" /> Use a different email
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
