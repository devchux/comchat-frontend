import React, { FC } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { cn } from "@/lib/utils";

const extensions = [StarterKit];

const TipTap: FC<{ editor?: Editor | null; className?: string }> = ({ editor: editorProps, className }) => {
  const editor = useEditor({ extensions, immediatelyRender: false });

  return (
    <EditorContent
      className={cn("w-full [&>div]:outline-none [&>div]:border-none max-w-[94%]", className)}
      placeholder="Type a message"
      editor={editorProps || editor}
    />
  );
};

export default TipTap;
