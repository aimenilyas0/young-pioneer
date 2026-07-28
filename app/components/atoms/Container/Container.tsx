import React, { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return (
    <div className={`mx-auto w-full max-w-container px-5`}>{children}</div>
  );
};

export default Container;
