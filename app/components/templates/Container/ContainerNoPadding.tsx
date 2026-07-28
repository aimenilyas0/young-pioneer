import React, { ReactNode } from "react";

type ContainerTypes = {
  children: ReactNode;
};

const ContainerNoPadding = ({ children }: ContainerTypes) => {
  return <div className="w-full mx-auto max-w-container">{children}</div>;
};

export default ContainerNoPadding;
