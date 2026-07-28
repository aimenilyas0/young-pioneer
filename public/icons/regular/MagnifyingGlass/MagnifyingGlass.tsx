import React from "react";

const MagnifyingGlass = (props: { size: string }) => {
  const { size = "38" } = props;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 38 38"
    >
      <rect width="38" height="38" fill="#F04E55" rx="19"></rect>
      <path
        fill="#fff"
        d="M26.942 26.058l-3.912-3.911a6.884 6.884 0 10-.883.884l3.91 3.911a.625.625 0 00.885-.884zM12.125 17.75a5.625 5.625 0 115.625 5.625 5.631 5.631 0 01-5.625-5.625z"
      ></path>
    </svg>
  );
};

export default MagnifyingGlass;
