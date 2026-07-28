import React from "react";

type CaretDownArrowProps = {
  size?: string;
  color?: string;
};

const CaretDownArrow = (props: CaretDownArrowProps) => {
  const { size = "14", color = "#5C5D5E" } = props;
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
        d="M10.85 5.662L6.787 9.725a.406.406 0 01-.574 0L2.15 5.662a.406.406 0 01.287-.693h8.126a.406.406 0 01.287.693z"
      ></path>
    </svg>
  );
};

export default CaretDownArrow;
