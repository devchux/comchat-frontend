import React, {
  FC,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Message from "../features/message";
import ChatInput from "../features/chat-input";
import { SocketContext } from "@/contexts/socket";

const ChatLayout: FC<{ title: ReactNode; channelID?: string }> = ({
  title,
}) => {
  const inputRef = useRef<HTMLDivElement | null>(null);
  const [inputHeight, setInputHeight] = useState<number>(1);
  const { messages, sendMessage } = useContext(SocketContext);

  useEffect(() => {
    setInputHeight(inputRef.current?.getBoundingClientRect?.()?.height ?? 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputRef.current]);
  return (
    <div className="h-full">
      <div className="h-[4em] border-b border-b-slate-600 flex flex-col justify-center p-3 font-semibold">
        {title}
      </div>
      <div className="h-full flex flex-col">
        <div
          style={{ height: `calc(100% - ${inputHeight / 16}rem - 4em)` }}
          className="flex flex-col overflow-auto py-4"
        >
          {messages.map((message, key) => (
            <Message key={message?._id || key} data={message} />
          ))}
        </div>
        <ChatInput ref={inputRef} onSend={sendMessage} />
      </div>
    </div>
  );
};

export default ChatLayout;
