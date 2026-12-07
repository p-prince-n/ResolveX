
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  CheckCircle2,
  CircleAlert,
  FileText,
  Loader2,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";

// -----------------------------
// ZOD VALIDATION
// -----------------------------

const ticketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .min(10, "Description must contain at least 10 characters")
    .max(2000, "Description cannot exceed 2000 characters"),

  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

interface CreateTicketFormProps {
  onCreated?: (ticket: unknown) => void;
  onCancel?: () => void;
}

const priorities = [
  {
    value: "LOW",
    label: "Low",
    description: "General questions or minor issues",
    color: "text-emerald-600 dark:text-emerald-400",
    active:
      "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10",
    icon: "↓",
  },
  {
    value: "MEDIUM",
    label: "Medium",
    description: "Issues affecting normal usage",
    color: "text-amber-600 dark:text-amber-400",
    active:
      "border-amber-500 bg-amber-50 dark:bg-amber-500/10",
    icon: "→",
  },
  {
    value: "HIGH",
    label: "High",
    description: "Urgent issues requiring attention",
    color: "text-rose-600 dark:text-rose-400",
    active:
      "border-rose-500 bg-rose-50 dark:bg-rose-500/10",
    icon: "↑",
  },
] as const;

// -----------------------------
// MAIN COMPONENT
// -----------------------------

export default function CreateTicketForm({
  onCreated,
}: CreateTicketFormProps) {
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
    },
    mode: "onBlur",
  });

  const selectedPriority = watch("priority");
  const description = watch("description") || "";

  const onSubmit = async (data: TicketFormValues) => {
    try {
      setApiError("");
      setSuccess("");

      const response = await fetch(
        "/api/v1/tickets",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(data),
        }
      );
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to create ticket"
        );
      }

      setSuccess("Your support ticket has been created successfully!");

      reset();

      onCreated?.(result.data);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-3 py-6 transition-colors duration-300 sm:px-6 sm:py-10 dark:bg-[#0B0712]">

      <div className="mx-auto max-w-5xl">

        {/* PAGE HEADER */}

        <div className="mb-8">

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Create Support Ticket
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
            Describe your issue and our support team
            will help you resolve it as soon as possible.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}

        {success && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
          >
            <CheckCircle2 size={21} className="mt-0.5 shrink-0" />

            <div className="flex-1">
              <p className="text-sm font-semibold">
                Success!
              </p>
              <p className="mt-1 text-sm">{success}</p>
            </div>

            <button
              type="button"
              onClick={() => setSuccess("")}
              aria-label="Dismiss success message"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* API ERROR */}

        {apiError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400"
          >
            <CircleAlert size={21} className="mt-0.5 shrink-0" />

            <p className="flex-1 text-sm">{apiError}</p>

            <button
              type="button"
              onClick={() => setApiError("")}
              aria-label="Dismiss error"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_290px]">

          {/* FORM CARD */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7 dark:border-[#30213E] dark:bg-[#130D1C]"
          >

            {/* FORM HEADING */}

            <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-[#30213E]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                <FileText size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900 dark:text-white">
                  Ticket Information
                </h2>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter the details of your issue
                </p>
              </div>
            </div>

            {/* TITLE */}

            <div className="mb-6">
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                Ticket Title
                <span className="ml-1 text-rose-500">*</span>
              </label>

              <input
                id="title"
                type="text"
                maxLength={100}
                placeholder="e.g. Unable to login to my account"
                {...register("title")}
                aria-invalid={!!errors.title}
                className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-[#0B0712] dark:text-white dark:placeholder:text-slate-600 ${
                  errors.title
                    ? "border-rose-500"
                    : "border-slate-200 dark:border-[#352542]"
                }`}
              />

              {errors.title && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-500">
                  <CircleAlert size={14} />
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* DESCRIPTION */}

            <div className="mb-7">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="description"
                  className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Description
                  <span className="ml-1 text-rose-500">*</span>
                </label>

                <span className="text-xs text-slate-400">
                  {description.length}/2000
                </span>
              </div>

              <textarea
                id="description"
                rows={7}
                maxLength={2000}
                placeholder="Please explain your issue in detail. Include what happened, what you expected, and any error messages..."
                {...register("description")}
                aria-invalid={!!errors.description}
                className={`w-full resize-y rounded-xl border bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:bg-[#0B0712] dark:text-white dark:placeholder:text-slate-600 ${
                  errors.description
                    ? "border-rose-500"
                    : "border-slate-200 dark:border-[#352542]"
                }`}
              />

              {errors.description && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-500">
                  <CircleAlert size={14} />
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* PRIORITY */}

            <div className="mb-8">
              <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Priority Level
                <span className="ml-1 text-rose-500">*</span>
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {priorities.map((priority) => {
                  const isSelected =
                    selectedPriority === priority.value;

                  return (
                    <label
                      key={priority.value}
                      className={`relative flex cursor-pointer flex-col rounded-xl border p-4 transition-all ${
                        isSelected
                          ? `${priority.active} ring-2 ring-violet-500/20`
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-[#352542] dark:bg-[#0B0712] dark:hover:border-[#604474]"
                      }`}
                    >
                      <input
                        type="radio"
                        value={priority.value}
                        {...register("priority")}
                        className="sr-only"
                      />

                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-bold ${priority.color}`}>
                          {priority.label}
                        </span>

                        <span className={`text-lg font-bold ${priority.color}`}>
                          {priority.icon}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                        {priority.description}
                      </p>

                      {isSelected && (
                        <CheckCircle2
                          size={17}
                          className={`absolute right-3 top-3 ${priority.color}`}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* SUBMIT BUTTONS */}

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end dark:border-[#30213E]">

              <button
                type="button"
                onClick={() => {
                  reset();
                  setApiError("");
                  setSuccess("");
                }}
                disabled={isSubmitting}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50 dark:border-[#352542] dark:text-slate-300 dark:hover:bg-[#24182F]"
              >
                Reset Form
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Creating Ticket...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Submit Ticket
                  </>
                )}
              </button>
            </div>
          </form>

          {/* RIGHT SIDEBAR */}

         
        </div>

        {/* FOOTER */}

        <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-400 dark:text-slate-500">
          <ShieldCheck size={15} />
          Your support request is securely handled.
        </div>
      </div>
    </div>
  );
}
