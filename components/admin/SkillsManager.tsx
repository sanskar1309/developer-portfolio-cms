"use client";

import { useActionState, useState } from "react";
import { Plus, Trash2, Loader2, Pencil } from "lucide-react";
import { createSkill, deleteSkill, updateSkill } from "@/actions/skills";
import type { Skill } from "@/app/generated/prisma/client";

const DEFAULT_CATEGORIES = ["Frontend", "UI & Styling", "State Management", "Backend", "Database", "Tools & Architecture", "AI Tools", "DevOps", "Other"];

interface SkillsManagerProps {
  skills: Skill[];
}

function AddSkillForm({ existingCategories }: { existingCategories: string[] }) {
  const [error, action, isPending] = useActionState(createSkill, null);
  const [open, setOpen] = useState(false);

  // Merge existing DB categories with defaults, preserving order
  const categories = [
    ...existingCategories,
    ...DEFAULT_CATEGORIES.filter((c) => !existingCategories.includes(c)),
  ];

  return (
    <div>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} />
          Add skill
        </button>
      ) : (
        <form
          action={async (fd) => {
            await action(fd);
            setOpen(false);
          }}
          className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 shadow-sm space-y-3"
        >
          {error && (
            <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              name="name"
              required
              placeholder="Skill name"
              className="input-field"
            />
            <select name="category" className="input-field">
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select name="level" className="input-field">
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>Level {n}/5</option>
              ))}
            </select>
            <input
              name="order"
              type="number"
              min={0}
              defaultValue={0}
              placeholder="Order"
              className="input-field"
            />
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
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-ghost"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function SkillRow({ skill, existingCategories }: { skill: Skill; existingCategories: string[] }) {
  const [editing, setEditing] = useState(false);
  const boundUpdate = updateSkill.bind(null, skill.id);
  const [error, editAction, isPending] = useActionState(boundUpdate, null);

  const categories = [
    ...existingCategories,
    ...DEFAULT_CATEGORIES.filter((c) => !existingCategories.includes(c)),
  ];

  async function handleDelete() {
    await deleteSkill(skill.id);
  }

  if (editing) {
    return (
      <tr>
        <td colSpan={5} className="px-5 py-4">
          <form
            action={async (fd) => {
              await editAction(fd);
              setEditing(false);
            }}
            className="space-y-3"
          >
            {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input name="name" required defaultValue={skill.name} placeholder="Skill name" className="input-field" />
              <select name="category" defaultValue={skill.category} className="input-field">
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select name="level" defaultValue={skill.level} className="input-field">
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>Level {n}/5</option>
                ))}
              </select>
              <input name="order" type="number" min={0} defaultValue={skill.order} placeholder="Order" className="input-field" />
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
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
      <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">{skill.name}</td>
      <td className="px-5 py-3 text-gray-500 dark:text-gray-400">{skill.category}</td>
      <td className="px-5 py-3">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className={`h-2 w-4 rounded-sm ${n <= skill.level ? "bg-slate-700 dark:bg-slate-300" : "bg-gray-200 dark:bg-gray-700"}`}
            />
          ))}
          <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{skill.level}/5</span>
        </div>
      </td>
      <td className="px-5 py-3 text-gray-400 dark:text-gray-500 text-sm">{skill.order}</td>
      <td className="px-5 py-3 text-right">
        <div className="flex items-center justify-end gap-2">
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
      </td>
    </tr>
  );
}

export function SkillsManager({ skills }: SkillsManagerProps) {
  const usedCategories = [...new Set(skills.map((s) => s.category))];
  const existingCategories = [
    ...DEFAULT_CATEGORIES.filter((c) => usedCategories.includes(c)),
    ...usedCategories.filter((c) => !DEFAULT_CATEGORIES.includes(c)),
  ];

  const grouped = existingCategories.reduce<Record<string, Skill[]>>((acc, cat) => {
    acc[cat] = skills.filter((s) => s.category === cat);
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      <AddSkillForm existingCategories={existingCategories} />

      {skills.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center text-sm text-gray-400 dark:text-gray-500">
          No skills yet. Add your first one above.
        </div>
      ) : (
        Object.entries(grouped)
          .filter(([, items]) => items.length > 0)
          .map(([category, items]) => (
            <div key={category} className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
              <div className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 px-5 py-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  {category}
                </span>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {items.map((skill) => (
                    <SkillRow key={skill.id} skill={skill} existingCategories={existingCategories} />
                  ))}
                </tbody>
              </table>
            </div>
          ))
      )}
    </div>
  );
}
