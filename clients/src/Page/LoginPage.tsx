
import { useState } from "react";
import {
  useForm,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Eye,
  EyeOff,
  Sun,
  Moon,
  LockKeyhole,
  Mail,
  UserRound,
  ShieldCheck,
  Smartphone,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router";

// Login validation
const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(3, "Enter your email address or username")
    .max(254, "Identifier is too long"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "Password is too long"),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export interface LoginInput {
  identifier: string;
  password: string;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#130D1D] dark:text-white dark:placeholder:text-slate-500";

export default function LoginPage() {
  const [dark, setDark] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: false,
    },
  });

  // UI only - no API/backend authentication.
  const onSubmit: SubmitHandler<LoginFormValues> = (values) => {
    const loginData: LoginInput = {
      identifier: values.identifier.trim().toLowerCase(),
      password: values.password,
    };

    console.log("Validated login data:", loginData);
    console.log("Remember me:", values.rememberMe);
  };

  return (
    <main
      className={`min-h-screen transition-colors duration-300 ${
        dark
          ? "dark bg-[#0B0712] text-white"
          : "bg-[#F5F8FF] text-slate-900"
      }`}
    >
      {/* Header */}
      <header className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <UserRound size={23} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Your Logo
          </span>
        </a>

        <button
          type="button"
          onClick={() => setDark((prev) => !prev)}
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#171020] dark:text-yellow-300 dark:hover:bg-[#24182F]"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </header>

      {/* Main content */}
      <section className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1600px] items-center px-5 pb-10 sm:px-8 lg:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Login form */}
          <div className="mx-auto w-full max-w-[500px] py-6 lg:py-12">
            <div className="mb-8">
              <span className="mb-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                WELCOME BACK
              </span>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Login
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Login to access your account and continue where you left off.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* Identifier */}
              <div className="space-y-2">
                <label
                  htmlFor="identifier"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Email or Username
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="identifier"
                    type="text"
                    placeholder="john.doe@gmail.com or john_doe"
                    autoComplete="username"
                    {...register("identifier")}
                    className={`${inputClass} pl-11 ${
                      errors.identifier
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                        : ""
                    }`}
                  />
                </div>

                {errors.identifier && (
                  <p className="text-xs font-medium text-red-500">
                    {errors.identifier.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    {...register("password")}
                    className={`${inputClass} px-11 ${
                      errors.password
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                        : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-500"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-xs font-medium text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember me and forgot password */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    {...register("rememberMe")}
                    className="h-4 w-4 cursor-pointer rounded accent-blue-600"
                  />

                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Remember me
                  </span>
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Please wait..." : "Login"}

                {!isSubmitting && (
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

              {/* Signup */}
              <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                Don't have an account?{" "}
                <Link to={"/signup"} className="font-semibold text-blue-600 hover:underline dark:text-blue-400" >
                SignUp
                </Link>
               
              </p>

              {/* Divider */}
              <div className="flex items-center gap-4 py-2">
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />

                <span className="text-xs text-slate-400">
                  Or login with
                </span>

                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              </div>

              {/* Google sign in */}
              <button
                type="button"
                onClick={() => console.log("Google sign-in clicked")}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 dark:border-white/10 dark:bg-[#130D1D] dark:text-white dark:hover:border-blue-500/50 dark:hover:bg-[#1D1429]"
              >
                <GoogleIcon />
                Continue with Google
              </button>

            </form>
          </div>

          {/* Illustration */}
          <aside className="hidden lg:block">
            <div className="relative flex min-h-[650px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-10 dark:from-[#21143A] dark:via-[#24123C] dark:to-[#111020]">

              <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

              {/* Security illustration */}
              <div className="relative z-10 flex flex-col items-center">
                {/* Phone */}
                <div className="relative flex h-[430px] w-[235px] rotate-[-5deg] flex-col items-center rounded-[38px] border-[9px] border-slate-700 bg-white p-5 shadow-2xl dark:border-[#65547A]">

                  <div className="absolute top-2 h-2 w-12 rounded-full bg-slate-700" />

                  <div className="mt-12 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <LockKeyhole size={48} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-800">
                    Secure Login
                  </h3>

                  <p className="mt-2 text-center text-xs text-slate-500">
                    Your account is protected with advanced security.
                  </p>

                  <div className="mt-8 flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <LockKeyhole size={17} className="text-blue-600" />
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5, 6].map((item) => (
                        <span
                          key={item}
                          className="h-2 w-2 rounded-full bg-slate-500"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 h-11 w-full rounded-xl bg-blue-600" />

                  <div className="mt-8 flex gap-2">
                    <span className="h-2 w-7 rounded-full bg-blue-600" />
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                    <span className="h-2 w-2 rounded-full bg-slate-300" />
                  </div>
                </div>

                {/* Floating shield */}
                <div className="absolute -left-20 top-12 flex h-24 w-24 items-center justify-center rounded-[28px] bg-lime-500 text-white shadow-xl shadow-lime-500/20">
                  <ShieldCheck size={58} strokeWidth={2.5} />
                </div>

                {/* Floating phone */}
                <div className="absolute -right-16 bottom-24 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-white shadow-xl">
                  <Smartphone size={38} />
                </div>
              </div>

              {/* Bottom text */}
              <div className="absolute bottom-9 left-0 right-0 text-center">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                  Your security matters
                </h2>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Login securely and access your personal account.
                </p>
              </div>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}

// Reusable Google icon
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
