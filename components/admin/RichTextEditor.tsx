"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import { useCallback, useState } from "react";
import {
  Bold, Italic, List, ListOrdered, Link2, Link2Off, Minus,
} from "lucide-react";

interface RichTextEditorProps {
  name: string;
  defaultValue?: string;
}

function ToolbarButton({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className={`rounded p-1.5 transition-colors ${
        active
          ? "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400"
          : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200"
      }`}
    >
      {children}
    </button>
  );
}

export function RichTextEditor({ name, defaultValue = "" }: RichTextEditorProps) {
  const [html, setHtml] = useState(defaultValue);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
      }),
    ],
    content: defaultValue,
    immediatelyRender: false,
    onUpdate({ editor }) {
      setHtml(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "min-h-48 px-4 py-3 text-sm text-gray-900 dark:text-gray-100 focus:outline-none prose prose-sm dark:prose-invert max-w-none prose-a:text-indigo-600 dark:prose-a:text-indigo-400",
      },
    },
  });

  const setLink = useCallback(() => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href ?? "";
    const url = window.prompt("URL", prev);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="space-y-1">
      <div className="rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 overflow-hidden focus-within:border-indigo-500 dark:focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-200 dark:focus-within:ring-indigo-900/50 transition-colors">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-0.5 border-b border-zinc-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/50 px-2 py-1.5">
          <ToolbarButton
            title="Bold"
            onClick={() => editor.chain().focus().toggleBold().run()}
            active={editor.isActive("bold")}
          >
            <Bold size={14} />
          </ToolbarButton>

          <ToolbarButton
            title="Italic"
            onClick={() => editor.chain().focus().toggleItalic().run()}
            active={editor.isActive("italic")}
          >
            <Italic size={14} />
          </ToolbarButton>

          <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />

          <ToolbarButton
            title="Bullet list"
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            active={editor.isActive("bulletList")}
          >
            <List size={14} />
          </ToolbarButton>

          <ToolbarButton
            title="Numbered list"
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            active={editor.isActive("orderedList")}
          >
            <ListOrdered size={14} />
          </ToolbarButton>

          <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />

          <ToolbarButton
            title="Add / edit link"
            onClick={setLink}
            active={editor.isActive("link")}
          >
            <Link2 size={14} />
          </ToolbarButton>

          {editor.isActive("link") && (
            <ToolbarButton
              title="Remove link"
              onClick={() => editor.chain().focus().unsetLink().run()}
            >
              <Link2Off size={14} />
            </ToolbarButton>
          )}

          <span className="mx-1 h-4 w-px bg-gray-300 dark:bg-gray-600" />

          <ToolbarButton
            title="Horizontal rule"
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            <Minus size={14} />
          </ToolbarButton>
        </div>

        {/* Editor area */}
        <EditorContent editor={editor} />
      </div>

      {/* Hidden input carries HTML to the form */}
      <input type="hidden" name={name} value={html === "<p></p>" ? "" : html} />

      <p className="text-xs text-gray-400 dark:text-gray-500">
        Supports bold, italic, links, and bullet/numbered lists.
      </p>
    </div>
  );
}
