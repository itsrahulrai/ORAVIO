"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Camera, Check } from "lucide-react";
import { mockProfile } from "@/constants/account";
import { Button } from "@/components/ui/Button";

const profileSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
});
type ProfileValues = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Enter your current password"),
    newPassword: z.string().min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
type PasswordValues = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const [savedProfile, setSavedProfile] = useState(false);
  const [savedPassword, setSavedPassword] = useState(false);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: mockProfile.fullName,
      email: mockProfile.email,
      phone: mockProfile.phone,
    },
  });

  const passwordForm = useForm<PasswordValues>({ resolver: zodResolver(passwordSchema) });

  const onProfileSubmit = () => {
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 2500);
  };

  const onPasswordSubmit = () => {
    setSavedPassword(true);
    passwordForm.reset();
    setTimeout(() => setSavedPassword(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-xl font-extrabold text-[var(--color-text)]">Account Settings</h1>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
        <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Profile Photo</h2>
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 overflow-hidden rounded-full">
            <Image src={mockProfile.avatar} alt={mockProfile.fullName} fill sizes="80px" className="object-cover" />
          </div>
          <button className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-semibold hover:border-[var(--color-primary)]">
            <Camera className="h-4 w-4" /> Change Photo
          </button>
        </div>
      </div>

      <form
        onSubmit={profileForm.handleSubmit(onProfileSubmit)}
        className="rounded-2xl border border-[var(--color-border)] bg-white p-5"
        noValidate
      >
        <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">Full Name</label>
            <input
              {...profileForm.register("fullName")}
              className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
            />
            {profileForm.formState.errors.fullName && (
              <p className="mt-1 text-xs text-[var(--color-danger)]">
                {profileForm.formState.errors.fullName.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">Email</label>
            <input
              {...profileForm.register("email")}
              className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
            />
            {profileForm.formState.errors.email && (
              <p className="mt-1 text-xs text-[var(--color-danger)]">{profileForm.formState.errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">Phone</label>
            <input
              {...profileForm.register("phone")}
              className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
            />
            {profileForm.formState.errors.phone && (
              <p className="mt-1 text-xs text-[var(--color-danger)]">{profileForm.formState.errors.phone.message}</p>
            )}
          </div>
        </div>
        <Button type="submit" className="mt-4">
          {savedProfile ? (
            <>
              <Check className="h-4 w-4" /> Saved
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </form>

      <form
        onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
        className="rounded-2xl border border-[var(--color-border)] bg-white p-5"
        noValidate
      >
        <h2 className="text-sm font-bold text-[var(--color-text)] mb-4">Change Password</h2>
        <div className="space-y-4">
          {[
            { name: "currentPassword" as const, label: "Current Password" },
            { name: "newPassword" as const, label: "New Password" },
            { name: "confirmPassword" as const, label: "Confirm New Password" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">
                {field.label}
              </label>
              <input
                type="password"
                {...passwordForm.register(field.name)}
                className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
              />
              {passwordForm.formState.errors[field.name] && (
                <p className="mt-1 text-xs text-[var(--color-danger)]">
                  {passwordForm.formState.errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}
        </div>
        <Button type="submit" variant="secondary" className="mt-4">
          {savedPassword ? (
            <>
              <Check className="h-4 w-4" /> Updated
            </>
          ) : (
            "Update Password"
          )}
        </Button>
      </form>
    </div>
  );
}
