import React, { FC, useState } from "react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Input } from "../ui/input";
import TipTap from "../ui/tiptap";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Announcement, PostAnnouncement } from "@/types/common";
import { useGetParams } from "@/hooks/use-get-params";
import { useFetch } from "@/hooks/use-fetch";

const extensions = [StarterKit];

const AnnouncementForm: FC<{
  onSubmit: (values: PostAnnouncement) => void;
}> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const { id } = useGetParams<{ id: string }>();
  const editor = useEditor({ extensions, immediatelyRender: false });

  const isEdit = !!id

  useFetch<{ data: Announcement }>(`/announcements/${id}`, {
    enabled: isEdit,
    onSuccess(data) {
      setTitle(data?.data?.title);
      editor?.commands?.setContent(data?.data?.content)
    },
  });

  if (!editor) return;

  const onSave = (toDraft?: boolean) => {
    onSubmit({
      title,
      content: editor.getHTML(),
      published: Boolean(toDraft),
    });
  };

  return (
    <div>
      <div className="p-4 border-b flex items-center justify-between">
        <h4 className="text-2xl font-semibold">{isEdit ? 'Edit' : 'Create'} Announcement</h4>
        <div className="flex gap-3">
          <Button
            disabled={!title}
            onClick={() => onSave(true)}
            variant="outline"
          >
            Save to draft
          </Button>
          <Button disabled={!title} onClick={() => onSave()}>
            Publish
          </Button>
        </div>
      </div>
      <div className="max-w-screen-md mx-auto p-4 flex flex-col gap-5">
        <div>
          <Label className="mb-2 inline-block">Title</Label>
          <Input
            name="title"
            value={title}
            onChange={({ target: { value } }) => setTitle(value)}
          />
        </div>
        <div>
          <Label className="mb-2 inline-block">Body</Label>
          <div className="border rounded-md overflow-auto h-96 p-3">
            <TipTap editor={editor} className="h-full [&>div]:h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementForm;
