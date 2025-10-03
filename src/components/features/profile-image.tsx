import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn, nameAcronym } from "@/lib/utils";
import { RiCamera2Line } from "react-icons/ri";

const ProfileImage = ({
  src,
  firstName,
  lastName,
  className,
  onChange,
  editMode,
}: {
  src: string;
  firstName?: string;
  lastName?: string;
  className?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  editMode?: boolean;
}) => {
  return (
    <label id="file">
      <Avatar className={cn("cursor-pointer bg-muted", className)}>
        <AvatarImage src={src} />
        {!editMode && (
          <AvatarFallback>
            {nameAcronym(firstName ?? "", lastName ?? "")}
          </AvatarFallback>
        )}

        {editMode && (
          <>
            <RiCamera2Line className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <input
              type="file"
              id="file"
              accept=".jpg,.jpeg,.png"
              className="hidden"
              onChange={onChange}
            />
          </>
        )}
      </Avatar>
    </label>
  );
};

export default ProfileImage;
