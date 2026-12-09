"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Role } from "@/lib/session";

type AuthMode = "login" | "signup";

export function AuthScreen({ onContinue }: { onContinue: () => void }) {
  const router = useRouter();
  const [role, setRole] = useState<Role>("worker");
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (mode === "signup" && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/role", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ role })
      });

      if (!response.ok) {
        throw new Error("Unable to start the demo session.");
      }

      router.refresh();
      onContinue();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setPending(false);
    }
  }

  function changeMode(nextMode: AuthMode) {
    setMode(nextMode);
    setMessage("");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f7f8f6] px-4 py-8">
      <section className="w-full max-w-[424px] rounded-2xl border border-[#e1e5e9] bg-white p-5 shadow-[0_8px_22px_rgba(16,23,20,0.12)] sm:p-6">
        <div
          role="group"
          aria-label="Choose your account type"
          className="flex rounded-full border border-[#e0e3e8] bg-[#f8f9fa] p-1"
        >
          <RoleButton
            active={role === "worker"}
            onClick={() => setRole("worker")}
            icon={<WorkerIcon />}
          >
            I am a Worker
          </RoleButton>
          <RoleButton
            active={role === "customer"}
            onClick={() => setRole("customer")}
            icon={<PersonIcon />}
          >
            I am a Customer
          </RoleButton>
        </div>

        <div role="tablist" aria-label="Account access" className="mt-5 flex border-b border-[#e3e6e9]">
          <ModeTab active={mode === "login"} onClick={() => changeMode("login")}>
            Login
          </ModeTab>
          <ModeTab active={mode === "signup"} onClick={() => changeMode("signup")}>
            Sign Up
          </ModeTab>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" ? (
            <FormField label="Full Name" htmlFor="full-name">
              <InputWithIcon icon={<PersonIcon />}>
                <input
                  id="full-name"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                  className="auth-input"
                />
              </InputWithIcon>
            </FormField>
          ) : null}

          <FormField label="Phone Number or Email" htmlFor="identity">
            <InputWithIcon icon={<PhoneIcon />}>
              <input
                id="identity"
                autoComplete="username"
                required
                value={identity}
                onChange={(event) => setIdentity(event.target.value)}
                placeholder="Enter phone number or email"
                className="auth-input"
              />
            </InputWithIcon>
          </FormField>

          <FormField label="Password" htmlFor="password">
            <InputWithIcon icon={<LockIcon />}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="auth-input"
              />
              <VisibilityButton
                visible={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
              />
            </InputWithIcon>
          </FormField>

          {mode === "signup" ? (
            <FormField label="Confirm Password" htmlFor="confirm-password">
              <InputWithIcon icon={<LockIcon />}>
                <input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm your password"
                  className="auth-input"
                />
                <VisibilityButton
                  visible={showConfirmPassword}
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                />
              </InputWithIcon>
            </FormField>
          ) : (
            <div className="-mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setMessage("Password reset is not available in this demo.")}
                className="text-[13px] font-medium text-[#e84d2a] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {message ? (
            <p role="status" className="text-[12px] text-[#c33b2c]">
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-lg bg-[#00402d] py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#00543b] disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? "Please wait…" : mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 text-center text-[13px] text-[#5b6472]">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => changeMode(mode === "login" ? "signup" : "login")}
            className="font-semibold text-[#00402d] hover:underline"
          >
            {mode === "login" ? "Sign Up" : "Login"}
          </button>
        </p>
      </section>
    </main>
  );
}

function RoleButton({
  active,
  onClick,
  icon,
  children
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-2 py-2.5 text-[12px] font-semibold transition sm:text-[14px] ${
        active
          ? "bg-[#fff0e9] text-[#e84d2a] shadow-sm"
          : "text-[#687386] hover:text-[#263344]"
      }`}
    >
      {icon}
      <span className="truncate">{children}</span>
    </button>
  );
}

function ModeTab({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`-mb-px flex-1 border-b-2 py-2.5 text-[14px] font-semibold transition ${
        active
          ? "border-[#00402d] text-[#123f30]"
          : "border-transparent text-[#737b89] hover:text-[#263344]"
      }`}
    >
      {children}
    </button>
  );
}

function FormField({
  label,
  htmlFor,
  children
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-semibold text-[#263344]">
        {label}
      </label>
      {children}
    </div>
  );
}

function InputWithIcon({
  icon,
  children
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="flex h-10 items-center gap-2 rounded-lg border border-[#cbd1d9] px-3 shadow-[0_1px_2px_rgba(16,23,20,0.05)] focus-within:border-[#557e6e] focus-within:ring-2 focus-within:ring-[#00402d]/10">
      <span className="shrink-0 text-[#778293]" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
  );
}

function VisibilityButton({
  visible,
  onClick
}: {
  visible: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={visible ? "Hide password" : "Show password"}
      className="shrink-0 text-[#778293] hover:text-[#344253]"
    >
      <EyeIcon />
    </button>
  );
}

function WorkerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 8V5a4 4 0 0 1 8 0v3M5 10h14l2 10H3l2-10Z" />
      <path d="M9 10v3m6-3v3M8 16h8" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[19px] w-[19px]" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
