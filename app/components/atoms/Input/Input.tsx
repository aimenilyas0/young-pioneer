import React from "react";
import Image from "next/image";

interface InputProps {
  styles?: string;
  type: string;
  placeholder?: string;
  handleOnChange: (...args: any) => void;
  value: string;
  icon?: string;
  alt?: string;
  id?: string;
  name?: string;
  handleOnKeyDown?: (...args: any) => void;
}

const Input = (props: InputProps) => {
  const {
    styles = "",
    type = "text",
    placeholder = "",
    handleOnChange,
    value,
    icon = "",
    alt = "",
    id,
    name,
    handleOnKeyDown,
  } = props;

  return (
    <div
      className={`flex items-center rounded-md border-2 px-3 py-2.5 transition-all focus-within:border-gray-300 ${styles}`}
    >
      
      {icon && <span className="mr-2">
        <Image src={icon} alt={alt} width={20} height={20} />
      </span>}
      <input
        name={name}
        id={id}
        value={value}
        onChange={(e) => handleOnChange(e.target.value)}
        type={type}
        placeholder={placeholder}
        onKeyDown={handleOnKeyDown}
        className={`w-full border-none bg-transparent text-sm outline-none placeholder:font-normal placeholder:text-charcoal ${styles}`}
      />
    </div>
  );
};

export default Input;
