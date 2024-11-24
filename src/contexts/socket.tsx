import { Message, User } from "@/types/common";
import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
import { nanoid } from "nanoid";

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NzM5ZDVhYjMyNTgzZTI3M2NkY2JhNzciLCJmaXJzdE5hbWUiOiJDaHVrd3VkaSIsImxhc3ROYW1lIjoiRXplIiwiZW1haWwiOiJjaHVrd3VkaUBnbWFpbC5jb20iLCJwaG9uZSI6IjA5MDkwNjIzNzU2IiwiY2FuV2l0aGRyYXdQcm9jZWVkcyI6dHJ1ZSwidHlwZSI6Im1lbWJlciIsInN0YXR1cyI6InVudmVyaWZpZWQiLCJfX3YiOjAsInBhc3N3b3JkIjoiJDJiJDEwJHN2eEV4aG5OdTRVdEltMGouRHRqNnVFVmdDSUc5OGxkQnQyN3NRZHpCejc0cy52clo4NzcuIiwibGFzdExvZ2luIjoiMjAyNC0xMS0xN1QxMTo0NzoyMS4wMjNaIiwiaWF0IjoxNzMxODQ0NzQ1LCJleHAiOjE3MzE5MzExNDV9.qSgyBf6A-ZgmGeCqGYm3aCs7yf1kCY0FYjQMm4RGYdU";

type SocketValue = {
  socket: Socket | null;
  messages: Message[];
  sendMessage: (message: string) => void;
};

export const SocketContext = createContext<SocketValue>({} as SocketValue);

const SocketProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Array<Message>>([]);

  const sendMessage = (message: string) => {
    if (!socket || !message) return;
    const data: Message = {
      _id: nanoid(),
      content: message,
      author: {
        _id: "6739d5ab32583e273cdcba77",
        firstName: "Chukwudi",
        lastName: "Eze",
      } as User,
    };
    setMessages((prev) => [...prev, data]);
    socket.emit("message", data);
  };

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_BACKEND_URL, {
      query: { token },
    });
    socket.on("connect", () => {
      console.log(`Chat connected: `, socket);
      setSocket(socket);
    });

    socket.on("disconnect", () => {
      console.log(`Chat disconnected: `, socket);
    });
  }, []);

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
        const format = messages.map((m) => {
          if (m._id === response._id) return response.data;
          return m;
        });
        setMessages(format);
      });
    }

    return () => {
      if (socket) socket.off("update-message");
    };
  }, [socket, messages]);

  return (
    <SocketContext.Provider value={{ socket, messages, sendMessage }}>
      {children}
    </SocketContext.Provider>
  );
};

export default SocketProvider;
