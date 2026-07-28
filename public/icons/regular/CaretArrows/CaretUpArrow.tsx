import React from "react";

type CaretUpArrowProps = {
  size?: string;
  color?: string;
};

const CaretUpArrow = (props: CaretUpArrowProps) => {
  const { size = "14", color = "#F04E55" } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 13 14"
    >
      <path
        fill={color}
        d="M2.15 9.15l4.062-4.062a.406.406 0 01.575 0L10.85 9.15a.406.406 0 01-.288.694H2.437a.406.406 0 01-.287-.694z"
      ></path>
    </svg>
  );
};

export default CaretUpArrow;
