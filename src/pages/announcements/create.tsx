import AnnouncementForm from "@/components/features/announcement-form";
import DashboardLayout from "@/components/layouts/dashboard";
import { useSend } from "@/hooks/use-send";
import { PostAnnouncement } from "@/types/common";
import { useRouter } from "next/router";
import React from "react";

const Create = () => {
  const router = useRouter();
  const { mutate } = useSend<PostAnnouncement>("/announcements", {
    onSuccess() {
      router.push("/announcements");
    },
  });

  const onSubmit = (values: PostAnnouncement) => {
    mutate(values)
  }

  return (
    <DashboardLayout>
      <AnnouncementForm onSubmit={onSubmit} />
    </DashboardLayout>
  );
};

export default Create;
