import Message from "@/components/features/message";
import DashboardLayout from "@/components/layouts/dashboard";
import { Button } from "@/components/ui/button";
import { useFetch } from "@/hooks/use-fetch";
import { useSend } from "@/hooks/use-send";
import { useStore } from "@/stores";
import { Announcement } from "@/types/common";
import Link from "next/link";
import React from "react";
import { FaPlus } from "react-icons/fa6";

const Announcements = () => {
  const { auth } = useStore();
  const { data, refetch } = useFetch<{ data: Announcement[] }>(
    "/announcements"
  );

  const user = auth.details;

  const isAdmin = ["owner", "admin"].includes(user?.type ?? "");
  const isOwner = ["owner"].includes(user?.type ?? "");

  const { mutate: onDelete } = useSend("/announcements/delete", {
    onSuccess() {
      refetch();
    },
  });

  const { mutate: reactToAnnouncement } = useSend("/announcements/react", {
    onSuccess() {
      refetch();
    },
  });

  return (
    <DashboardLayout>
      <div className="p-4 border-b flex items-center justify-between">
        <h4 className="text-2xl font-semibold">Announcements</h4>
        {isAdmin && (
          <Button asChild>
            <Link href="/announcements/create">
              <FaPlus className="!w-3 !h-3" /> Post
            </Link>
          </Button>
        )}
      </div>
      <div>
        {data?.data?.map((a) => (
          <div key={a._id} className="border-b">
            <Message
              type="announcement"
              canEdit={isAdmin}
              canDelete={isOwner}
              isThread
              title={a.title}
              data={{
                _id: a._id,
                content: a.content,
                author: a.author,
                replies: [],
                reactions: a.reactions,
                updatedAt: a.updatedAt,
                createdAt: a.createdAt,
              }}
              onDelete={({ _id: id }) => onDelete({ id })}
              onReact={(content) =>
                reactToAnnouncement({ announcementId: a._id, content })
              }
            />
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Announcements;
