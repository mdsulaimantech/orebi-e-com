const Button = ({ children, className = "", onClick, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-[#262626] text-white text-[14px] font-bold py-4 px-10 cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
