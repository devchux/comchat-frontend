import React, { FC, useEffect, useState } from "react";
import { SearchIndex, init } from "emoji-mart";
import parse from "html-react-parser";
import emojis from "@emoji-mart/data";
import ProfileCard from "./profile-card";
import { EmojiValue, Message as MessageType } from "@/types/common";
import EmojiPicker from "../ui/emoji-picker";
import { IoAddCircle } from "react-icons/io5";
import { FaReply } from "react-icons/fa6";
import { cn, shortenName } from "@/lib/utils";
import dayjs from "dayjs";
import calendar from "dayjs/plugin/calendar";

dayjs.extend(calendar);

const Message: FC<{ data: MessageType }> = ({ data }) => {
  const [showReaction, setShowReaction] = useState(false);
  const [icons, setIcons] = useState<string[]>([]);

  async function search(value: string) {
    const emojis = await SearchIndex.search(value);
    const results = emojis.map((emoji: { skins: Array<EmojiValue> }) => {
      return emoji.skins[0].native;
    });

    setIcons(results);
  }

  useEffect(() => {
    init({ data: emojis });

    search("thumb");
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
              likedByUser: Boolean(value.user),
            },
          ];

        return res.map((item) => {
          if (item.content === reaction.content)
            return {
              ...item,
              count: reaction.count + 1,
              likedByUser: Boolean(value.user),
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
      <ProfileCard />
      <div>
        <div className="flex items-center gap-3 mb-5">
          <h6 className="font-semibold">
            {shortenName(data.author.firstName, data.author.lastName)}
          </h6>
          <p>{dayjs(data.createdAt).calendar()}</p>
        </div>
        <article>{parse(data.content)}</article>
        {reactions.length > 0 && (
          <div className="flex gap-2 flex-wrap mt-3.5">
            {reactions.map((i, key) => (
              <button
                key={key}
                className={cn("border rounded-sm px-2 hover:border-pink-200", {
                  "bg-green-300": i.likedByUser,
                })}
              >
                {i.content} {i.count}
              </button>
            ))}
          </div>
        )}
      </div>
      {showReaction && (
        <div className="message-reaction-wrapper absolute -top-8 translate-y-4 right-4 flex bg-background gap-3 py-2 px-3 rounded-full">
          {icons.slice(0, 3).map((i) => (
            <button key={i} className="text-base">
              {i}
            </button>
          ))}
          <EmojiPicker icon={<IoAddCircle className="w-4 h-4" />} />
          <button>
            <FaReply className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Message;
