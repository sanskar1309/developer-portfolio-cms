"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2, Loader2, Pencil } from "lucide-react";
import { createExperience, deleteExperience, updateExperience } from "@/actions/experience";
import type { Experience } from "@/app/generated/prisma/client";

function AddExperienceForm() {
  const [error, action, isPending] = useActionState(createExperience, null);
  const [open, setOpen] = useState(false);

  return (
    <div>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} />
          Add experience
        </button>
      ) : (
        <form
          action={async (fd) => {
            await action(fd);
            setOpen(false);
          }}
          className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm space-y-4"
        >
          {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Company *</label>
              <input name="company" required className="input-field" placeholder="Acme Corp" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Role *</label>
              <input name="role" required className="input-field" placeholder="Full Stack Engineer" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Location</label>
              <input name="location" className="input-field" placeholder="Remote / Mumbai" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Order</label>
              <input name="order" type="number" min={0} defaultValue={0} className="input-field" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Start date *</label>
              <input name="startDate" type="date" required className="input-field" />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
                End date{" "}
                <span className="text-gray-400 dark:text-gray-500">(leave blank if current)</span>
              </label>
              <input name="endDate" type="date" className="input-field" />
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Description *</label>
              <textarea
                name="description"
                required
                rows={3}
                className="input-field resize-none"
                placeholder="What did you build / achieve?"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isPending}
              className="btn-primary flex items-center gap-1.5"
            >
              {isPending && <Loader2 size={12} className="animate-spin" />}
              Save
            </button>
            <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function toDateInputValue(date: Date) {
  return new Date(date).toISOString().split("T")[0];
}

function ExperienceRow({ exp }: { exp: Experience }) {
  const [editing, setEditing] = useState(false);
  const boundUpdate = updateExperience.bind(null, exp.id);
  const [error, editAction, isPending] = useActionState(boundUpdate, null);

  const start = new Date(exp.startDate).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const end = exp.endDate
    ? new Date(exp.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "Present";

  async function handleDelete() {
    await deleteExperience(exp.id);
  }

  if (editing) {
    return (
      <form
        action={async (fd) => {
          await editAction(fd);
          setEditing(false);
        }}
        className="px-5 py-4 space-y-4"
      >
        {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Company *</label>
            <input name="company" required defaultValue={exp.company} className="input-field" />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Role *</label>
            <input name="role" required defaultValue={exp.role} className="input-field" />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Location</label>
            <input name="location" defaultValue={exp.location ?? ""} className="input-field" />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Order</label>
            <input name="order" type="number" min={0} defaultValue={exp.order} className="input-field" />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Start date *</label>
            <input name="startDate" type="date" required defaultValue={toDateInputValue(exp.startDate)} className="input-field" />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">
              End date{" "}
              <span className="text-gray-400 dark:text-gray-500">(leave blank if current)</span>
            </label>
            <input name="endDate" type="date" defaultValue={exp.endDate ? toDateInputValue(exp.endDate) : ""} className="input-field" />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <label className="block text-xs font-medium text-gray-600 dark:text-gray-400">Description *</label>
            <textarea
              name="description"
              required
              rows={3}
              defaultValue={exp.description}
              className="input-field resize-none"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit" disabled={isPending} className="btn-primary flex items-center gap-1.5">
            {isPending && <Loader2 size={12} className="animate-spin" />}
            Update
          </button>
          <button type="button" onClick={() => setEditing(false)} className="btn-ghost">
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-start justify-between gap-4 px-5 py-4">
      <div className="min-w-0 space-y-0.5">
        <p className="font-semibold text-gray-900 dark:text-gray-100">
          {exp.role}{" "}
          <span className="font-normal text-gray-500 dark:text-gray-400">at {exp.company}</span>
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          {start} – {end}
          {exp.location && ` · ${exp.location}`}
        </p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{exp.description}</p>
      </div>
      <div className="shrink-0 flex gap-2">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="btn-ghost text-xs px-2.5 py-1.5 flex items-center gap-1"
        >
          <Pencil size={12} />
          Edit
        </button>
        <form action={handleDelete}>
          <button type="submit" className="btn-danger text-xs px-2.5 py-1.5 flex items-center gap-1">
            <Trash2 size={12} />
            Delete
          </button>
        </form>
      </div>
    </div>
  );
}

interface ExperienceManagerProps {
  experiences: Experience[];
}

export function ExperienceManager({ experiences }: ExperienceManagerProps) {
  return (
    <div className="space-y-5">
      <AddExperienceForm />

      {experiences.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center text-sm text-gray-400 dark:text-gray-500">
          No experience yet. Add your first role above.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm divide-y divide-gray-100 dark:divide-gray-800">
          {experiences.map((exp) => (
            <ExperienceRow key={exp.id} exp={exp} />
          ))}
        </div>
      )}
    </div>
  );
}
