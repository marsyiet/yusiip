import React from "react";

type MaxWidthWrapperProps = {
  children: React.ReactNode;
  className?: string;
};

const MaxWidthWrapper = ({ children, className = "" }: MaxWidthWrapperProps) => {
  return (
    <div className={`mx-auto w-full max-w-8xl px-4 md:px-8 ${className}`}>
      {children}
    </div>
  );
};

export default MaxWidthWrapper;