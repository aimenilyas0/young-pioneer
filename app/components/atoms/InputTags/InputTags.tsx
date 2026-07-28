import React from "react";

type ContactFormInputTagProps = {
  type: string;
  name: string;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const InputTags = ({
  type,
  name,
  value,
  setValue,
}: ContactFormInputTagProps) => {
  return (
    <div className="xs:max-w-[640px] flex h-[62px] w-full max-w-[400px] flex-col items-start justify-start gap-1 lg:w-28">
      <div className="flex items-start justify-start gap-1">
        <div className="text-center font-['Roboto'] text-sm font-medium leading-tight text-neutral-800">
          {name}
        </div>
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="xs:max-w-[640px] h-[38px] w-full max-w-[400px] rounded-md bg-zinc-100 p-3 lg:w-96"
      />
    </div>
  );
};
export default InputTags;
