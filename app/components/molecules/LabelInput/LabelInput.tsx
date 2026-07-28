import React from "react";
import { Input } from "@/app/components";

interface LabelInputProps {
  styles?: string;
  type: string;
  placeholder: string;
  handleOnChange: (...args: any) => void;
  value: string;
  icon?: string;
  alt?: string;
  id?: string;
  name?: string;
  label?: string;
}

const LabelInput = (props: LabelInputProps) => {
  const {
    styles = "",
    type = "text",
    placeholder = "Placeholder...",
    handleOnChange,
    value,
    icon = "",
    alt = "",
    name,
    id,
    label,
  } = props;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={id}
        name={name}
        styles={styles}
        type={type}
        placeholder={placeholder}
        handleOnChange={handleOnChange}
        value={value}
        icon={icon}
        alt={alt}
      />
    </div>
  );
};

export default LabelInput;
