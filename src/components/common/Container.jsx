import React, { Children } from "react";

const Container = ({ children, className }) => {
  return (
    <div className={`max-w-330 m-auto px-4 min-[1352px]:px-0 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
