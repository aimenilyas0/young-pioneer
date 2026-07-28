import React from "react";

interface DividerProps {
  space: string;
}

const Divider = (props: DividerProps) => {
  const { space } = props;

  return <div className={`py-4 ${space}`}></div>;
};

export default Divider;
