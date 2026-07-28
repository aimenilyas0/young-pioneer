import React from "react";

type InclusionAndExclusionProps = {
  data: { id: number; text: string }[];
  name: string;
};

const InclusionAndExclusion = ({ data, name }: InclusionAndExclusionProps) => {
  return (
    <div className="mt-5 bg-white px-5 py-5 lg:w-[500px] lg:px-10">
      <h3 className="mb-2 text-neutral-900">{name}</h3>
      <ul className="list-disc text-[10px] text-neutral-900">
        {data?.map((value) => <li key={value.id}>{value.text}</li>)}
      </ul>
    </div>
  );
};

export default InclusionAndExclusion;
