import React, { FC, ReactNode, useContext } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { FaFaceSmile } from "react-icons/fa6";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { EmojiValue } from "@/types/common";
import { DashboardContext } from "@/contexts/dashboard";

const EmojiPicker: FC<{
  onSelect?: (value: EmojiValue) => void;
  icon?: ReactNode;
}> = ({ onSelect, icon }) => {
  const { darkMode } = useContext(DashboardContext);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button>{icon ?? <FaFaceSmile />}</button>
      </PopoverTrigger>
      <PopoverContent className="w-fit">
        <Picker
          theme={darkMode ? "dark" : "light"}
          data={data}
          onEmojiSelect={onSelect}
        />
      </PopoverContent>
    </Popover>
  );
};

export default EmojiPicker;
