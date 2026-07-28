import React from "react";

type ContactFormOptionsTagProps = {
  value: string;
  name: string;
};

const OptionsTag = ({ value, name }: ContactFormOptionsTagProps) => {
  return (
    <option className="w-14 rounded-md bg-zinc-100 p-3" value={value}>
      {name}
    </option>
  );
};

export default OptionsTag;
