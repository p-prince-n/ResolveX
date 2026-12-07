
import { Loader2 } from "lucide-react";

interface GoogleButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  text?: string;
  className?: string;
}

export default function GoogleButton({
  onClick,
  loading = false,
  disabled = false,
  text = "Continue with Google",
  className = "",
}: GoogleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      className={`flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-[#130D1D] dark:text-white dark:hover:border-blue-500/50 dark:hover:bg-[#1D1429] ${className}`}
    >
      {loading ? (
        <>
          <Loader2 size={19} className="animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <GoogleIcon />
          {text}
        </>
      )}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
        transform="translate(2 5) scale(.92)"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.17l7.62 5.91c4.45-4.11 7.15-10.15 7.15-17.55z"
        transform="translate(-2 0) scale(.92)"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z"
        transform="translate(2 5) scale(.92)"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.62-5.91c-2.11 1.42-4.81 2.27-8.29 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z"
        transform="translate(2 0) scale(.92)"
      />
    </svg>
  );
}
