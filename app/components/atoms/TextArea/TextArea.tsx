import React from "react";

interface TextAreaProps {
  styles?: string;
  placeholder?: string;
  onChange: (...args: any) => void;
  value: string;
  icon?: string;
  alt?: string;
  id?: string;
  name?: string;
  label?: string;
  height?: string;
}

const TextArea = (props: TextAreaProps) => {
  const {
    id,
    label = "",
    value,
    onChange,
    placeholder = "",
    styles = "",
    height,
  } = props;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={id}
        onChange={(e) => onChange(e.target.value)}
        value={value}
        placeholder={placeholder}
        className={`placeholder:text-charcoal bg-c-gray border-c-gray flex w-full resize-none items-center rounded-md border-2 px-3 py-2.5 text-sm outline-none transition-all placeholder:font-normal focus:border-gray-300 ${styles} ${height}`}
      />
    </div>
  );
};

export default TextArea;
