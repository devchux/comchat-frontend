import ChatLayout from "@/components/layouts/chat";
import DashboardLayout from "@/components/layouts/dashboard";
import SocketProvider from "@/contexts/socket";
import React from "react";
import { FaMessage } from "react-icons/fa6";

const Chat = () => {
  return (
    <DashboardLayout>
      <SocketProvider>
        <ChatLayout
          title={
            <span className="inline-flex items-center gap-2">
              <FaMessage /> Chat
            </span>
          }
        />
      </SocketProvider>
    </DashboardLayout>
  );
};

export default Chat;
