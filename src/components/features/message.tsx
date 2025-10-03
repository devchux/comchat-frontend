import React, { FC, useContext, useEffect, useMemo, useState } from "react";
import { SearchIndex, init } from "emoji-mart";
import parse from "html-react-parser";
import emojis from "@emoji-mart/data";
import ProfileCard from "./profile-card";
import { EmojiValue, Message as MessageType } from "@/types/common";
import EmojiPicker from "../ui/emoji-picker";
import { IoAddCircle } from "react-icons/io5";
import { FaPen, FaReply, FaTrash } from "react-icons/fa6";
import { cn, shortenName } from "@/lib/utils";
import dayjs from "dayjs";
import calendar from "dayjs/plugin/calendar";
import { useStore } from "@/stores";
import { SocketContext } from "@/contexts/socket";
import { useRouter } from "next/router";
import Link from "next/link";
import { useGetParams } from "@/hooks/use-get-params";

dayjs.extend(calendar);

const typeURLMapper: Record<string, string> = {
  chat: "chat",
  announcement: "announcements",
};

const Message: FC<{
  data: MessageType;
  title?: string;
  isThread?: boolean;
  canEdit?: boolean;
  type?: string;
  canDelete?: boolean;
  onDelete?: (m: MessageType) => void;
  onReact?: (c: string, m: MessageType) => void;
}> = ({
  data,
  isThread,
  title,
  canEdit,
  type = "chat",
  canDelete,
  onDelete,
  onReact,
}) => {
  const [showReaction, setShowReaction] = useState(false);
  const [icons, setIcons] = useState<string[]>([]);
  const { auth } = useStore();
  const { reactToMessage } = useContext(SocketContext);
  const router = useRouter();
  const { chatId } = useGetParams<{ chatId: string[] }>();

  const isReply = isThread && data._id !== chatId?.[0];

  async function search(value: string) {
    const emojis = await SearchIndex.search(value);
    const results = emojis.map((emoji: { skins: Array<EmojiValue> }) => {
      return emoji.skins[0].native;
    });

    setIcons(results);
  }

  const content = useMemo(() => {
    if (!data.content) return "";
    const urls = data.content.match(/\bhttps?:\/\/\S+/gi) ?? [];
    let res = data.content;
    for (const url of Array.from(new Set(urls))) {
      res = res.replaceAll(
        url,
        `<a href="${url}" className="font-medium text-blue-600" target="_blank">${url}</a>`
      );
    }

    return res;
  }, [data.content]);

  const onMessageReact = (content: string) => {
    if (onReact) return onReact(content, data);
    reactToMessage(content, data._id, isReply);
  };

  useEffect(() => {
    init({ data: emojis });

    search("thumb");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reactions = data?.reactions
    ? data.reactions.reduce((res, value) => {
        const reaction = res.find((item) => item.content === value.content);
        if (!reaction)
          return [
            ...res,
            {
              content: value.content,
              count: 1,
              likedByUser: value.user === auth.details?._id,
            },
          ];

        return res.map((item) => {
          if (item.content === reaction.content)
            return {
              ...item,
              count: reaction.count + 1,
              likedByUser: value.user === auth.details?._id,
            };
          return item;
        });
      }, [] as Array<{ content: string; count: number; likedByUser: boolean }>)
    : [];

  return (
    <div
      onMouseEnter={() => setShowReaction(true)}
      onMouseLeave={() => setShowReaction(false)}
      className="py-5 px-4 cursor-default hover:bg-gray-400/25 flex gap-5 relative"
    >
      <ProfileCard user={data.author} />
      <div>
        <div className="flex items-center gap-3 mb-5">
          <h6 className="font-semibold">
            {shortenName(data.author.firstName, data.author.lastName)}
          </h6>
          <p>
            {dayjs(data.createdAt).calendar(null, {
              sameDay: "[Today at] h:mm A",
              nextDay: "[Tomorrow at] h:mm A",
              nextWeek: "dddd [at] h:mm A",
              lastDay: "[Yesterday at] h:mm A",
              lastWeek: "[Last] dddd [at] h:mm A",
              sameElse: "DD/MM/YYYY",
            })}
          </p>
        </div>
        {title && <h4 className="text-xl font-bold mb-3">{title}</h4>}
        <article className="[&_p]:mb-1.5">{parse(content)}</article>
        {reactions.length > 0 && (
          <div className="flex gap-2 flex-wrap mt-3.5">
            {reactions.map((i, key) => (
              <button
                key={key}
                onClick={() => onMessageReact(i.content)}
                className={cn(
                  "border rounded-full font-bold px-2 hover:border-pink-200",
                  {
                    "bg-blue-600 text-white": i.likedByUser,
                  }
                )}
              >
                {i.content} {i.count}
              </button>
            ))}
          </div>
        )}
        {data.replies.length > 0 && !isThread && (
          <Link
            href={`/${typeURLMapper[type]}/${data._id}`}
            className="font-bold text-blue-400 mt-3 block"
          >
            {data.replies.length} repl{data.replies.length > 1 ? "ies" : "y"}
          </Link>
        )}
      </div>
      {showReaction && (
        <div className="message-reaction-wrapper absolute -top-8 translate-y-4 right-4 flex bg-background gap-3 py-2 px-3 rounded-full">
          {icons.slice(0, 3).map((i) => (
            <button
              key={i}
              className="text-base"
              onClick={() => onMessageReact(i)}
            >
              {i}
            </button>
          ))}
          <EmojiPicker
            onSelect={(value) => onMessageReact(value.native)}
            icon={<IoAddCircle className="w-4 h-4" />}
          />
          {canEdit && (
            <button
              onClick={() => router.push(`/${typeURLMapper[type]}/${data._id}`)}
            >
              <FaPen className="w-3 h-3" />
            </button>
          )}
          {canDelete && (
            <button onClick={() => onDelete?.(data)}>
              <FaTrash className="w-3 h-3" />
            </button>
          )}
          {!isThread && (
            <button
              onClick={() => router.push(`/${typeURLMapper[type]}/${data._id}`)}
            >
              <FaReply className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Message;
