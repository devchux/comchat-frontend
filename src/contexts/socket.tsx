import { Message } from "@/types/common";
import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
import { nanoid } from "nanoid";
import { useStore } from "@/stores";
import { useFetch } from "@/hooks/use-fetch";
import { useSend } from "@/hooks/use-send";
import { useGetParams } from "@/hooks/use-get-params";

type SocketValue = {
  socket: Socket | null;
  messages: Message[];
  sendMessage: (message: string, isReply?: boolean) => void;
  reactToMessage: (
    content: string,
    messageId: string,
    isThread?: boolean
  ) => void;
  message: Message | null;
};

export const SocketContext = createContext<SocketValue>({} as SocketValue);

const SocketProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Array<Message>>([]);
  const [singleMessage, setMessage] = useState<Message | null>(null);
  const { auth } = useStore();
  const { chatId } = useGetParams<{ chatId: string[] }>();

  useFetch<{ data: Message }>(`/chats/${chatId}`, {
    enabled: chatId?.length > 0,
    onSuccess(data) {
      setMessage(data?.data);
    },
  });

  useFetch<{ data: Message[] }>("/chats", {
    onSuccess(data) {
      setMessages(data?.data ?? []);
    },
  });

  const { mutate: reactToChat } = useSend("/chats/react");

  const sendMessage = (message: string, isReply?: boolean) => {
    if (!socket || !message || !auth.details) return;
    const data: Message = {
      _id: nanoid(),
      content: message,
      author: auth.details,
      replies: [],
      ...(isReply && { parentChat: singleMessage?._id }),
    };
    if (isReply && singleMessage) {
      const addReply = {
        ...singleMessage,
        replies: [...singleMessage.replies, data],
      };
      setMessage(addReply);
      const fornatMessages = messages.map((m) =>
        m._id === singleMessage._id ? addReply : m
      );
      setMessages(fornatMessages);
    } else {
      setMessages((prev) => [...prev, data]);
    }
    socket.emit("message", data);
  };

  const reactToMessage = (
    content: string,
    chatId: string,
    isThread?: boolean
  ) => {
    if (!socket || !content || !chatId) return;
    const messageList = isThread ? singleMessage?.replies ?? [] : messages;
    const formatReactions = messageList.reduce((res, message) => {
      if (message._id === chatId) {
        const prevReaction = message?.reactions?.find(
          (r) => r.content === content && r.user === auth.details?._id
        );
        if (prevReaction) {
          const filterReactions = message?.reactions?.filter(
            (r) => !(r.content === content && r.user === auth.details?._id)
          );
          return [...res, { ...message, reactions: filterReactions }];
        }
        return [
          ...res,
          {
            ...message,
            reactions: [
              ...(message?.reactions ?? []),
              { content, chat: chatId, user: auth.details?._id ?? "" },
            ],
          },
        ];
      }
      return [...res, message];
    }, [] as Message[]);
    if (isThread && singleMessage) {
      setMessage({ ...singleMessage, replies: formatReactions });
    } else {
      if (singleMessage) {
        const getReaction = formatReactions.find(
          (r) => r._id === singleMessage._id
        );
        setMessage({ ...singleMessage, reactions: getReaction?.reactions });
      }
      setMessages(formatReactions);
    }
    reactToChat({
      chatId,
      content,
    });
  };

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_BACKEND_URL, {
      query: { token: auth.token },
    });
    socket.on("connect", () => {
      console.log(`Chat connected: `, socket);
      setSocket(socket);
    });

    socket.on("disconnect", () => {
      console.log(`Chat disconnected: `, socket);
    });
  }, [auth.token]);

  useEffect(() => {
    if (socket) {
      socket.on("message", (response) => {
        setMessages((prev) => [...prev, response]);
      });
    }

    return () => {
      if (socket) socket.off("message");
    };
  }, [socket, messages]);

  useEffect(() => {
    if (socket) {
      socket.on("update-message", (response) => {
        const isReply: boolean =
          Boolean(response.parent) &&
          Boolean(singleMessage) &&
          response.parent === singleMessage?._id;
        const messageList = isReply ? singleMessage?.replies ?? [] : messages;
        const format = messageList.map((m) => {
          if (m._id === response._id) return response.data;
          return m;
        });
        if (isReply && singleMessage) {
          setMessage({ ...singleMessage, replies: format });
        } else {
          setMessages(format);
        }
      });
    }

    return () => {
      if (socket) socket.off("update-message");
    };
  }, [socket, messages, singleMessage]);

  return (
    <SocketContext.Provider
      value={{
        socket,
        messages,
        sendMessage,
        reactToMessage,
        message: singleMessage,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
