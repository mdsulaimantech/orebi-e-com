import { createContext, useState } from "react";

export const OpenCardContext = createContext();

const OpenCardProvider = ({ children }) => {
  const [openCardId, setOpenCardId] = useState(null);

  return (
    <OpenCardContext.Provider value={{ openCardId, setOpenCardId }}>
      {children}
    </OpenCardContext.Provider>
  );
};

export default OpenCardProvider;
