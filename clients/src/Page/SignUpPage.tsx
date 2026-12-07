import { useState } from "react";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  Eye,
  EyeOff,
  Sun,
  Moon,
  UserRound,
  Mail,
  LockKeyhole,
  User,
  ArrowRight,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router";

const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(30),
    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters")
      .max(30),
    username: z
      .string()
      .trim()
      .toLowerCase()
      .min(3, "Username must contain at least 3 characters")
      .max(30)
      .regex(
        /^[a-z0-9_]+$/,
        "Only lowercase letters, numbers and underscores allowed",
      ),
    email: z.string().trim().email("Enter a valid email address").max(254),
    mobileNumber: z
      .string()
      .refine(
        (value) => !value || isValidPhoneNumber(value),
        "Enter a valid phone number",
      ),
    gender: z.enum(["MALE", "FEMALE", "OTHER", "PREFER_NOT_TO_SAY"]),
    bio: z.string().max(200, "Bio cannot exceed 200 characters"),
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .regex(/[A-Z]/, "At least one uppercase letter required")
      .regex(/[a-z]/, "At least one lowercase letter required")
      .regex(/[0-9]/, "At least one number required"),
    confirmPassword: z.string(),
    terms: z.boolean().refine((value) => value === true, {
      message: "Please accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const inputBase =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#130D1D] dark:text-white dark:placeholder:text-slate-500";

export default function SignUpPage() {
  const [dark, setDark] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    // watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      mobileNumber: "",
      gender: "PREFER_NOT_TO_SAY",
      bio: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  // const password = watch("password");

  // UI demo only: no API or backend request.
  const onSubmit: SubmitHandler<RegisterFormValues> = (data) => {
    console.log("Validated registration form:", data);
  };

  return (
   <main
  className={`min-h-screen w-full transition-colors duration-300 ${
    dark
      ? "dark bg-[#0B0712] text-white"
      : "bg-[#F5F8FF] text-slate-900"
  }`}
>
  <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col">
    {/* Header stays at the top */}
    <header className="sticky top-0 z-30 flex shrink-0 items-center justify-between border-b border-slate-200/70 bg-white/90 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B0712]/90 sm:px-8 lg:px-12">
      {/* Keep your existing logo and theme button here */}
      <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <UserRound size={23} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Your Logo
            </span>
          </a>

          <button
            type="button"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#171020] dark:text-yellow-300 dark:hover:bg-[#24182F]"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
    </header>

    <section className="flex flex-1 items-start justify-center px-4 py-8 sm:px-8 lg:px-12">
      <div className="grid w-full max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Illustration panel */}
         <aside className="hidden lg:block lg:sticky lg:top-24">
              <div className="relative flex min-h-[650px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 p-10 dark:from-[#21143A] dark:via-[#24123C] dark:to-[#111020]">
                <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
                <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-purple-500/30 blur-3xl" />

                {/* CSS phone illustration */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative flex h-102.5 w-57.5 rotate-[-5deg] flex-col items-center rounded-[36px] border-[8px] border-slate-800 bg-white p-4 shadow-2xl dark:border-[#65547A]">
                    <div className="absolute top-2 h-2 w-12 rounded-full bg-slate-800" />

                    <div className="mt-12 flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                      <UserRound size={44} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-slate-800">
                      Welcome!
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Create your account
                    </p>

                    <div className="mt-8 w-full space-y-4">
                      <div className="h-10 rounded-lg border border-slate-200 bg-slate-50" />
                      <div className="h-10 rounded-lg border border-slate-200 bg-slate-50" />
                      <div className="h-11 rounded-lg bg-blue-600" />
                    </div>
                  </div>

                  <div className="absolute -right-16 bottom-12 flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-600 text-white shadow-xl">
                    <LockKeyhole size={36} />
                  </div>

                  <div className="absolute -left-16 bottom-36 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl">
                    <Smartphone size={30} />
                  </div>
                </div>

                <div className="absolute bottom-9 left-0 right-0 text-center">
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    Your journey starts here
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Create an account and explore something amazing.
                  </p>
                </div>
              </div>
            </aside>

            {/* Registration form */}
        <div className="mx-auto w-full max-w-[560px] min-w-0">
              <div className="mb-7">
                <span className="mb-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                  GET STARTED
                </span>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Create your account
                </h1>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Let's get you all set up so you can access your personal
                  account.
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                {/* First and last name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="First Name" error={errors.firstName?.message}>
                    <input
                      {...register("firstName")}
                      placeholder="John"
                      autoComplete="given-name"
                      className={inputBase}
                    />
                  </Field>

                  <Field label="Last Name" error={errors.lastName?.message}>
                    <input
                      {...register("lastName")}
                      placeholder="Doe"
                      autoComplete="family-name"
                      className={inputBase}
                    />
                  </Field>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Username */}
                  <Field label="Username" error={errors.username?.message}>
                    <div className="relative">
                      <User
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        {...register("username")}
                        placeholder="john_doe"
                        autoComplete="username"
                        className={`${inputBase} pl-11`}
                      />
                    </div>
                  </Field>

                  {/* Email */}
                  <Field label="Email Address" error={errors.email?.message}>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="john@example.com"
                        autoComplete="email"
                        className={`${inputBase} pl-11`}
                      />
                    </div>
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Phone */}
                  <Field
                    label="Phone Number"
                    error={errors.mobileNumber?.message}
                  >
                    <Controller
                      name="mobileNumber"
                      control={control}
                      render={({ field }) => (
                        <PhoneInput
                          international
                          defaultCountry="IN"
                          countryCallingCodeEditable={false}
                          placeholder="Enter phone number"
                          value={field.value || undefined}
                          onChange={(value) => field.onChange(value || "")}
                          onBlur={field.onBlur}
                          className="phone-input-custom"
                        />
                      )}
                    />
                  </Field>

                  {/* Gender */}
                  <Field label="Gender" error={errors.gender?.message}>
                    <select {...register("gender")} className={inputBase}>
                      <option value="PREFER_NOT_TO_SAY">
                        Prefer not to say
                      </option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </Field>
                </div>

                {/* Bio */}
                <Field label="Bio (Optional)" error={errors.bio?.message}>
                  <textarea
                    {...register("bio")}
                    placeholder="Tell us a little about yourself..."
                    rows={2}
                    maxLength={200}
                    className={`${inputBase} resize-none`}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Password */}
                <Field label="Password" error={errors.password?.message}>
                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      autoComplete="new-password"
                      className={`${inputBase} px-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </Field>

                {/* Confirm password */}
                <Field
                  label="Confirm Password"
                  error={errors.confirmPassword?.message}
                >
                  <div className="relative">
                    <LockKeyhole
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      {...register("confirmPassword")}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      className={`${inputBase} px-11`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label="Toggle confirm password visibility"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </Field>

                </div>

              

                {/* Terms */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      {...register("terms")}
                      className="mt-1 h-4 w-4 accent-blue-600"
                    />
                    <span className="text-xs leading-6 text-slate-600 dark:text-slate-400">
                      I agree to the{" "}
                      <a
                        href="#"
                        className="font-semibold text-blue-600 dark:text-blue-400"
                      >
                        Terms & Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="#"
                        className="font-semibold text-blue-600 dark:text-blue-400"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.terms.message}
                    </p>
                  )}
                </div>

                {/* Create account */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99] disabled:opacity-60"
                >
                  Create Account
                  <ArrowRight size={17} />
                </button>

                {/* Login */}
                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Login
                  </Link>
                </p>

                {/* Divider */}
                <div className="flex items-center gap-4 py-1">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                  <span className="text-xs text-slate-400">
                    Or continue with
                  </span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                </div>

                {/* Google only */}
                <button
                  type="button"
                  onClick={() => console.log("Google button clicked")}
                  className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-[#130D1D] dark:text-white dark:hover:bg-[#1D1429]"
                >
                  <GoogleIcon />
                  Continue with Google
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>

      {/* Phone input styling */}
      <style>{`
        .phone-input-custom {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          min-height: 48px;
          border: 1px solid ${dark ? "rgba(255,255,255,0.1)" : "#e2e8f0"};
          border-radius: 12px;
          background: ${dark ? "#130D1D" : "#ffffff"};
          padding: 0 12px;
          transition: border-color 0.2s;
        }

        .phone-input-custom:focus-within {
          border-color: #3b82f6;
          box-shadow: 0 0 0 4px rgba(59,130,246,0.1);
        }

        .phone-input-custom .PhoneInputCountry {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .phone-input-custom .PhoneInputCountrySelect {
          background: transparent;
          color: ${dark ? "#fff" : "#0f172a"};
          max-width: 100px;
        }

        .phone-input-custom .PhoneInputCountrySelectArrow {
          color: ${dark ? "#fff" : "#64748b"};
        }

        .phone-input-custom .PhoneInputInput {
          min-width: 0;
          flex: 1;
          outline: none;
          border: none;
          background: transparent;
          color: ${dark ? "#fff" : "#0f172a"};
          font-size: 14px;
        }

        .phone-input-custom .PhoneInputInput::placeholder {
          color: #94a3b8;
        }
      `}</style>
    </main>
  );
}

// Reusable field wrapper
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
        {label}
      </label>
      {children}
      {error && <p className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}

// Google logo
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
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
