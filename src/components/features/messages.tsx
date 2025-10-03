import React, { FC, useEffect, useRef, useState } from "react";
import Message from "./message";
import ChatInput from "./chat-input";
import { Message as MessageType } from "@/types/common";
import ScrollableFeed from "../ui/scrollable-feed";

const Messages: FC<{
  isThread?: boolean;
  messages: MessageType[];
  sendMessage: (message: string) => void;
}> = ({ isThread, messages, sendMessage }) => {
  const inputRef = useRef<HTMLDivElement | null>(null);

  const inputHeight = inputRef.current?.getBoundingClientRect?.()?.height ?? 62

  return (
    <div className="h-full flex flex-col">
      <div className="py-4" style={{ height: `calc(100% - ${inputHeight / 16}rem - 4em)` }}>
        <ScrollableFeed style={{ height: "100%" }}>
          {messages.map((message, key) => (
            <Message
              isThread={isThread}
              key={message?._id || key}
              data={message}
            />
          ))}
        </ScrollableFeed>
      </div>
      <ChatInput ref={inputRef} onSend={sendMessage} />
    </div>
  );
};

export default Messages;
