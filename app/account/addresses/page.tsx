"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Plus, Pencil, Trash2, Star, X } from "lucide-react";
import { mockAddresses } from "@/constants/account";
import type { Address } from "@/types/account";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  label: z.string().min(2, "Give this address a label"),
  fullName: z.string().min(2, "Enter a full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  street: z.string().min(5, "Enter a street address"),
  city: z.string().min(2, "Enter a city"),
  state: z.string().min(2, "Enter a state"),
  zip: z.string().min(3, "Enter a postal code"),
});
type FormValues = z.infer<typeof schema>;

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [editing, setEditing] = useState<Address | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const openNew = () => {
    setEditing(null);
    reset({ label: "", fullName: "", phone: "", street: "", city: "", state: "", zip: "" });
    setFormOpen(true);
  };

  const openEdit = (addr: Address) => {
    setEditing(addr);
    reset(addr);
    setFormOpen(true);
  };

  const onSubmit = (values: FormValues) => {
    if (editing) {
      setAddresses((prev) => prev.map((a) => (a.id === editing.id ? { ...a, ...values } : a)));
    } else {
      setAddresses((prev) => [...prev, { ...values, id: `addr-${Date.now()}`, isDefault: prev.length === 0 }]);
    }
    setFormOpen(false);
  };

  const remove = (id: string) => setAddresses((prev) => prev.filter((a) => a.id !== id));
  const makeDefault = (id: string) =>
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-[var(--color-text)]">Saved Addresses</h1>
        <Button onClick={openNew} size="sm">
          <Plus className="h-4 w-4" /> Add Address
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="rounded-2xl border border-[var(--color-border)] bg-white p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-sm font-bold text-[var(--color-text)]">
                <MapPin className="h-4 w-4 text-[var(--color-primary)]" /> {addr.label}
              </span>
              {addr.isDefault && (
                <span className="flex items-center gap-1 rounded-full bg-[var(--color-gold)]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#8A6D00]">
                  <Star className="h-3 w-3 fill-current" /> Default
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--color-subtext)]">{addr.fullName}</p>
            <p className="text-sm text-[var(--color-subtext)]">
              {addr.street}, {addr.city}, {addr.state} {addr.zip}
            </p>
            <p className="text-sm text-[var(--color-subtext)]">{addr.phone}</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => openEdit(addr)}
                className="flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--color-primary)]"
              >
                <Pencil className="h-3 w-3" /> Edit
              </button>
              {!addr.isDefault && (
                <button
                  onClick={() => makeDefault(addr.id)}
                  className="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold hover:border-[var(--color-primary)]"
                >
                  Set as Default
                </button>
              )}
              <button
                onClick={() => remove(addr.id)}
                className="ml-auto flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold text-[var(--color-danger)] hover:border-[var(--color-danger)]"
              >
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-[var(--color-text)]">
                {editing ? "Edit Address" : "Add New Address"}
              </h2>
              <button onClick={() => setFormOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
              {[
                { name: "label" as const, label: "Label (e.g. Home)", span: 2 },
                { name: "fullName" as const, label: "Full Name", span: 2 },
                { name: "phone" as const, label: "Phone", span: 2 },
                { name: "street" as const, label: "Street Address", span: 2 },
                { name: "city" as const, label: "City", span: 1 },
                { name: "state" as const, label: "State", span: 1 },
                { name: "zip" as const, label: "Postal Code", span: 1 },
              ].map((field) => (
                <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : ""}>
                  <label className="block text-xs font-semibold text-[var(--color-subtext)] mb-1.5">
                    {field.label}
                  </label>
                  <input
                    {...register(field.name)}
                    className="w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
                  />
                  {errors[field.name] && (
                    <p className="mt-1 text-xs text-[var(--color-danger)]">{errors[field.name]?.message}</p>
                  )}
                </div>
              ))}
              <div className="sm:col-span-2 flex gap-3 mt-2">
                <Button type="submit" className="flex-1">
                  {editing ? "Save Changes" : "Add Address"}
                </Button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="flex-1 rounded-full border border-[var(--color-border)] text-sm font-semibold text-[var(--color-text)]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
