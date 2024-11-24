import ChatLayout from "@/components/layouts/chat";
import DashboardLayout from "@/components/layouts/dashboard";
import React from "react";
import { FaMessage } from "react-icons/fa6";

const Chat = () => {
  return (
    <DashboardLayout>
      <ChatLayout
        title={
          <span className="inline-flex items-center gap-2">
            <FaMessage /> Forum
          </span>
        }
      />
    </DashboardLayout>
  );
};

export default Chat;
