import React, { forwardRef } from "react";
import TipTap from "../ui/tiptap";
import EmojiPicker from "../ui/emoji-picker";
import { IoMdSend } from "react-icons/io";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const extensions = [StarterKit];

const ChatInput = forwardRef<
  HTMLDivElement | null,
  { onSend: (text: string) => void }
>(({ onSend }, ref) => {
  const editor = useEditor({ extensions, immediatelyRender: false });

  if (!editor) return;

  const onSubmit = () => {
    onSend(editor.getHTML());
    editor.commands.clearContent();
  };

  return (
    <div ref={ref} className="pt-2 px-5 pb-3 sticky bottom-0 bg-background">
      <div className="flex gap-2.5 items-end py-2.5 px-3.5 border border-slate-700">
        <TipTap editor={editor} />
        <div className="flex gap-3.5 items-center">
          <EmojiPicker
            onSelect={(value) => editor.commands.insertContent(value.native)}
          />
          <div className="h-4 w-0.5 bg-slate-700" />
          <button onClick={onSubmit}>
            <IoMdSend className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
});

ChatInput.displayName = "ChatInput";

export default ChatInput;
