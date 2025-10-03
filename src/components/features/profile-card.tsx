import React, { FC } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { FaClock } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import { RiAdminFill } from "react-icons/ri";
import { User } from "@/types/common";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { nameAcronym, shortenName } from "@/lib/utils";

dayjs.extend(relativeTime);

const ProfileCard: FC<{ user: User }> = ({ user }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src={user?.avatar} />
          <AvatarFallback>{nameAcronym(user.firstName, user.lastName)}</AvatarFallback>
        </Avatar>
      </PopoverTrigger>
      <PopoverContent className="bg-background text-foreground w-full md:w-[25rem]">
        <div className="flex gap-5">
          <Avatar className="cursor-pointer w-16 h-16">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback>{nameAcronym(user.firstName, user.lastName)}</AvatarFallback>
          </Avatar>
          <div>
            <h5 className="font-bold text-xl flex flex-wrap gap-2 items-center mb-1">
              {shortenName(user.firstName, user.lastName)}{" "}
              {user.status === "verified" && <MdVerified color="green" />}
            </h5>
            <p className="flex items-center gap-2 h-fit">
              <FaClock className="inline-block" /> last seen{" "}
              {dayjs(user.lastLogin).fromNow()}
            </p>
          </div>
        </div>
        <div className="w-fit border py-1 px-2 rounded flex items-center gap-2 mt-3 border-slate-600">
          <RiAdminFill /> Admin
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ProfileCard;
