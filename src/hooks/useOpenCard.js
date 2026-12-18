import { useContext } from "react";
import { OpenCardContext } from "../context/OpenCardContext";

const useOpenCard = () => {
  return useContext(OpenCardContext);
};

export default useOpenCard;
