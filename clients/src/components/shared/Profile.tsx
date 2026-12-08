
import {
  Camera,
  Pencil,
  Mail,
  Phone,
  User,
  CalendarDays,
  ShieldCheck,
  X,
  Save,
  AtSign,
  Loader2,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import type { ProfileUser, Gender } from "../../types";

type ProfileFormValues = {
  name: string;
  username: string;
  mobileNumber: string;
  gender: Gender;
  avatarUrl: string;
  bio: string;
};

interface ProfilePageProps {
  user: ProfileUser;
  onUpdate: (data: ProfileFormValues) => Promise<void>;
}

const ProfilePage = ({ user, onUpdate }: ProfilePageProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [saveError, setSaveError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      name: user.name,
      username: user.username,
      mobileNumber: user.mobileNumber || "",
      gender: user.gender,
      avatarUrl: user.avatarUrl,
      bio: user.bio || "",
    },
  });

  const avatarPreview = watch("avatarUrl");

  useEffect(() => {
    reset({
      name: user.name,
      username: user.username,
      mobileNumber: user.mobileNumber || "",
      gender: user.gender,
      avatarUrl: user.avatarUrl,
      bio: user.bio || "",
    });
  }, [user, reset]);

  const handleCancel = () => {
    reset({
      name: user.name,
      username: user.username,
      mobileNumber: user.mobileNumber || "",
      gender: user.gender,
      avatarUrl: user.avatarUrl,
      bio: user.bio || "",
    });

    setSaveError("");
    setIsEditing(false);
  };

  const handleProfileUpdate = async (data: ProfileFormValues) => {
    try {
      setSaveError("");

      await onUpdate(data);

      setIsEditing(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Unable to update profile. Please try again.",
      );
    }
  };

  const formattedDate = new Date(user.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-[#0B0712] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200";

  return (
    <div className="min-h-screen bg-slate-50 p-4 dark:bg-[#0B0712] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Manage your personal information and account settings.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#110B1B]">
          <div className="relative h-36 bg-linear-to-r from-blue-700 via-blue-600 to-indigo-500 sm:h-44">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-30 border-white" />
              <div className="absolute right-40 top-10 h-32 w-32 rounded-full border-15 border-white" />
            </div>
          </div>

          <div className="relative px-5 pb-6 sm:px-8">
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
                <img
                  src={
                    isEditing ? avatarPreview || user.avatarUrl : user.avatarUrl
                  }
                  alt={user.name}
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=DBEAFE&color=1D4ED8`;
                  }}
                  className="h-full w-full rounded-2xl border-4 border-white bg-blue-50 object-cover shadow-md dark:border-[#110B1B] dark:bg-[#181020]"
                />

                {isEditing && (
                  <div className="absolute -bottom-2 -right-2 rounded-full bg-blue-600 p-2 text-white shadow-lg">
                    <Camera size={17} />
                  </div>
                )}
              </div>

              <div className="flex-1 sm:pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 sm:text-2xl">
                    {user.name}
                  </h2>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                    {user.role}
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  @{user.username}
                </p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-95"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>
              )}
            </div>

            <div className="mt-7 border-t border-slate-100 dark:border-white/10" />

            <AnimatePresence mode="wait">
              {!isEditing ? (
                <motion.div
                  key="view"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="pt-7"
                >
                  <div className="mb-7">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                      Personal Information
                    </h3>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Your personal account details.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <ProfileInfo
                      icon={<User size={19} />}
                      label="Full Name"
                      value={user.name}
                    />

                    <ProfileInfo
                      icon={<AtSign size={19} />}
                      label="Username"
                      value={`@${user.username}`}
                    />

                    <ProfileInfo
                      icon={<Mail size={19} />}
                      label="Email Address"
                      value={user.email}
                    />

                    <ProfileInfo
                      icon={<Phone size={19} />}
                      label="Mobile Number"
                      value={user.mobileNumber || "Not provided"}
                    />

                    <ProfileInfo
                      icon={<User size={19} />}
                      label="Gender"
                      value={user.gender.replaceAll("_", " ")}
                    />

                    <ProfileInfo
                      icon={<CalendarDays size={19} />}
                      label="Joined On"
                      value={formattedDate}
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      About Me
                    </h3>

                    <p className="rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-600 dark:bg-[#0B0712] dark:text-slate-300">
                      {user.bio || "No bio added yet."}
                    </p>
                  </div>

                  <div className="mt-8 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#0B0712]">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-100 p-2 text-green-700 dark:bg-green-500/10 dark:text-green-400">
                          <ShieldCheck size={21} />
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            Account Status
                          </h4>

                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Your account availability.
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.isActive
                            ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full bg-current" />
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="edit"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit(handleProfileUpdate)}
                  className="pt-7"
                >
                  <div className="mb-7">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                      Edit Personal Information
                    </h3>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Update your profile details below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>Full Name</label>

                      <input
                        disabled={isSubmitting}
                        {...register("name", {
                          required: "Name is required",
                          minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters",
                          },
                          maxLength: {
                            value: 60,
                            message: "Name cannot exceed 60 characters",
                          },
                        })}
                        placeholder="Enter your full name"
                        className={inputClass}
                      />

                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Username</label>

                      <input
                        disabled={isSubmitting}
                        {...register("username", {
                          required: "Username is required",
                          minLength: {
                            value: 3,
                            message: "Minimum 3 characters required",
                          },
                          maxLength: {
                            value: 30,
                            message: "Maximum 30 characters allowed",
                          },
                          pattern: {
                            value: /^[a-zA-Z0-9_]+$/,
                            message:
                              "Only letters, numbers and underscores allowed",
                          },
                        })}
                        placeholder="Enter username"
                        className={inputClass}
                      />

                      {errors.username && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                          {errors.username.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Email Address</label>

                      <input
                        value={user.email}
                        readOnly
                        className={`${inputClass} cursor-not-allowed bg-slate-100 text-slate-500 dark:bg-[#181020] dark:text-slate-400`}
                      />

                      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                        Email cannot be changed here.
                      </p>
                    </div>

                    <div>
                      <label className={labelClass}>Mobile Number</label>

                      <input
                        disabled={isSubmitting}
                        {...register("mobileNumber", {
                          pattern: {
                            value: /^\+?[0-9]{7,15}$/,
                            message: "Enter a valid mobile number",
                          },
                        })}
                        placeholder="Enter mobile number"
                        className={inputClass}
                      />

                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                          {errors.mobileNumber.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>Gender</label>

                      <select
                        {...register("gender")}
                        disabled={isSubmitting}
                        className={inputClass}
                      >
                        <option value="PREFER_NOT_TO_SAY">
                          Prefer not to say
                        </option>
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>Avatar URL</label>

                      <input
                        disabled={isSubmitting}
                        type="url"
                        {...register("avatarUrl", {
                          validate: (value) =>
                            !value ||
                            /^https?:\/\/.+/i.test(value) ||
                            "Enter a valid HTTP or HTTPS URL",
                        })}
                        placeholder="https://example.com/avatar.png"
                        className={inputClass}
                      />

                      {errors.avatarUrl && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                          {errors.avatarUrl.message}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelClass}>About Me</label>

                      <textarea
                        disabled={isSubmitting}
                        {...register("bio", {
                          maxLength: {
                            value: 200,
                            message: "Bio cannot exceed 200 characters",
                          },
                        })}
                        rows={4}
                        placeholder="Tell us something about yourself..."
                        className={`${inputClass} resize-none`}
                      />

                      {errors.bio && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
                          {errors.bio.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {saveError && (
                    <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                      {saveError}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 dark:border-white/10 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                    >
                      <X size={17} />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center gap-3">
                          <Loader2 className="size-6 animate-spin" />
                          Saving...
                        </div>
                      ) : (
                        <>
                          <Save size={17} />
                          Save Changes
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProfileInfoProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ProfileInfo = ({ icon, label, value }: ProfileInfoProps) => {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
          {label}
        </p>

        <p className="mt-1 wrap-break-word text-sm font-semibold text-slate-700 dark:text-slate-200">
          {value}
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
