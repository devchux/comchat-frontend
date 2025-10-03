import React, { FC, ReactNode, useContext } from "react";
import { cn } from "@/lib/utils";
import Messages from "../features/messages";
import { SocketContext } from "@/contexts/socket";
import { useGetParams } from "@/hooks/use-get-params";
import { useRouter } from "next/router";

const ChatLayout: FC<{
  title: ReactNode;
  channelID?: string;
}> = ({ title }) => {
  const { chatId } = useGetParams<{ chatId: string[] }>();
  const showThread = Boolean(chatId?.[0]);
  const router = useRouter();
  const { messages, sendMessage, message } = useContext(SocketContext);

  return (
    <div className={cn("h-full", { flex: showThread })}>
      <div className={cn("h-full relative", { "md:w-2/3": showThread })}>
        <div className="h-[4em] border-b border-b-slate-600 flex flex-col justify-center p-3 font-semibold">
          {title}
        </div>
        <Messages messages={messages} sendMessage={sendMessage} />
      </div>
      {showThread && (
        <div className="h-full border-l border-l-slate-600 md:w-1/3 absolute left-0 top-0 md:static">
          <div className="h-[4em] border-b border-b-slate-600 flex items-center justify-between p-3 font-semibold">
            Thread
            <button onClick={() => router.push("/chat")}>&times;</button>
          </div>
          <Messages
            isThread={showThread}
            messages={message ? [message, ...message.replies] : []}
            sendMessage={(reply) => sendMessage(reply, true)}
          />
        </div>
      )}
    </div>
  );
};

export default ChatLayout;
