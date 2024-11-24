import React, { FC } from "react";
import { useEditor, EditorContent, Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const extensions = [StarterKit];

const TipTap: FC<{ editor?: Editor | null }> = ({ editor: editorProps }) => {
  const editor = useEditor({ extensions, immediatelyRender: false });

  return (
    <EditorContent
      className="w-full [&>div]:outline-none [&>div]:border-none"
      placeholder="Type a message"
      editor={editorProps || editor}
    />
  );
};

export default TipTap;
