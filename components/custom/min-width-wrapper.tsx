import React from "react";

type MinWidthWrapperProps = {
  children: React.ReactNode;
  className?: string;
};

const MinWidthWrapper = ({ children, className = "" }: MinWidthWrapperProps) => {
  return (
    <div className={`mx-auto w-full max-w-[1100px] px-4 md:px-8 ${className}`}>
      {children}
    </div>
  );
};

export default MinWidthWrapper;