import React, { ReactNode } from "react";

type ContainerTypes = {
  children: ReactNode;
  styles?: string;
};

const Container = ({ children, styles = "" }: ContainerTypes) => {
  return (
    <div className={`mx-auto w-full max-w-container px-5`}>
      {children}
    </div>
  );
};

export default Container;
