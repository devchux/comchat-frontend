import AnnouncementForm from "@/components/features/announcement-form";
import DashboardLayout from "@/components/layouts/dashboard";
import { useGetParams } from "@/hooks/use-get-params";
import { useSend } from "@/hooks/use-send";
import { PostAnnouncement } from "@/types/common";
import { useRouter } from "next/router";
import React from "react";

const Edit = () => {
  const router = useRouter();
  const { id } = useGetParams<{ id: string }>()

  const { mutate } = useSend<PostAnnouncement>(`/announcements/${id}`, {
    method: "patch",
    onSuccess() {
      router.push("/announcements");
    },
  });

  const onSubmit = (values: PostAnnouncement) => {
    mutate(values);
  };

  return (
    <DashboardLayout>
      <AnnouncementForm onSubmit={onSubmit} />
    </DashboardLayout>
  );
};

export default Edit;
