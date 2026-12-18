import { useState } from "react";
import { Navigate } from "react-router-dom";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import useAuth from "../../hooks/useAuth";

const menuItems = ["Dashboard", "Logout"];

const MyAccount = () => {
  const { user, logout } = useAuth();
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userName = user.name || "User";

  const handleMenuClick = (item) => {
    if (item === "Logout") {
      logout();
      return;
    }
    setActiveMenu(item);
  };

  return (
    <Container>
      <Breadcrumb
        title="My Account"
        path={[{ name: "Home", link: "/" }, { name: "My Account" }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-[234px_1fr] gap-x-16 gap-y-10 pb-24">
        <ul>
          {menuItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => handleMenuClick(item)}
                className={`w-full text-left py-5 border-b border-[#E5E5E5] text-[16px] duration-300 ${
                  activeMenu === item
                    ? "font-bold text-[#262626]"
                    : "text-menuTextC hover:text-black"
                }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        <div>
          {activeMenu === "Dashboard" && (
            <>
              <p className="text-[16px] text-menuTextC">
                Hello{" "}
                <span className="font-bold text-[#262626]">{userName}</span>{" "}
                (not {userName}?{" "}
                <button
                  type="button"
                  onClick={logout}
                  className="font-bold text-[#262626] underline cursor-pointer"
                >
                  Log out
                </button>
                )
              </p>
              <p className="mt-6 text-[16px] leading-7 text-menuTextC">
                From your account dashboard you can view your recent orders,
                manage your shipping and billing addresses, and edit your
                password and account details.
              </p>
            </>
          )}
        </div>
      </div>
    </Container>
  );
};

export default MyAccount;
