import React from "react";

type ContactFormTextAreaTagProps = {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const TextAreaTag = ({ value, setValue }: ContactFormTextAreaTagProps) => {
  return (
    <div className=" mt-3 flex h-44 w-full max-w-[400px] flex-col items-start justify-start gap-1 xs:max-w-[640px]">
      <div className="flex items-start justify-start gap-1">
        <div className="text-center font-['Roboto'] text-sm font-medium leading-tight text-neutral-800">
          Message
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-44 w-full max-w-[400px] rounded-md bg-zinc-100 p-3 xs:max-w-[640px] lg:w-96"
      />
    </div>
  );
};

export default TextAreaTag;
