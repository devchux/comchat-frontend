export type EmojiValue = {
  id: string;
  name: string;
  native: string;
  unified: string;
  keywords: string[];
  shortcodes: string;
};

export type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  canWithdrawProceeds: boolean;
  type: string;
  status: string;
  avatar?: string;
  __v: number;
  lastLogin: string;
};

export type ChatReaction = { content: string; user: string; chat: string };

export type Message = {
  _id: string;
  content: string;
  author: User;
  createdAt?: string;
  updatedAt?: string;
  parentChat?: string;
  replies: Array<Message>;
  reactions?: Array<ChatReaction>;
};

export type IAuth = {
  details: User | null;
  token: string;
};

export type PostAnnouncement = {
  title: string;
  content: string;
  published: boolean;
};

export type Announcement = {
  _id: string;
  title: string;
  content: string;
  published: boolean;
  tags: string[];
  author: User;
  reactions: ChatReaction[];
  createdAt: string;
  updatedAt: string;
};
