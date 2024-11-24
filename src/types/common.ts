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
  __v: number;
  lastLogin: string;
};

export type Message = {
  _id: string;
  content: string;
  author: Required<User>;
  createdAt?: string;
  updatedAt?: string;
  reactions?: Array<{ content: string; user: string; chat: string }>;
};

export type IAuth = {
  details: null;
  token: string
}
