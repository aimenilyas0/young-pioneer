import React from "react";

import OptionsTag from "../../atoms/OptionsTag/OptionsTag";

type ContactFormSelectTagProps = {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

const SelectTag = ({
  value,
  setValue,
}: ContactFormSelectTagProps) => {
  return (
    <div className="flex h-[62px] w-full max-w-[400px] flex-col items-start justify-start gap-1 xs:max-w-[640px]">
      <div className="flex items-start justify-start gap-1">
        <div className="text-center font-['Roboto'] text-sm font-medium leading-tight text-neutral-800">
          Tour
        </div>
      </div>
      <div className="relative w-full max-w-[400px] xs:max-w-[640px]">
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-[45px] w-full max-w-[400px] rounded-md bg-zinc-100 p-3 xs:max-w-[640px] lg:w-96"
        >
          <OptionsTag value="" name="Select" />
          <OptionsTag value="option1" name="option 1" />
          <OptionsTag value="option2" name="Option 2" />
          <OptionsTag value="option3" name="Option 3" />
        </select>
      </div>
    </div>
  );
};

export default SelectTag;
