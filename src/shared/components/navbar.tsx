import { useState } from "react";
import { NavLink } from "react-router-dom";
import BlogImage from "@/shared/assets/images/blog.png";
import { CustomContainer } from "../layout/container";
import { useAuth } from "../context/user/userContext";
import AccountIcon from "@/shared/assets/icons/account";
import MenuIcon from "@/shared/assets/icons/menu";
import CloseIcon from "@/shared/assets/icons/close";
const links = [
  { label: "Home", to: "/" },
  { label: "Contact", to: "/contact" },
  { label: "About", to: "/about" },
];
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col w-full h-fit bg-[#F3EBFF] ">
      <CustomContainer
        variant="containerXS"
        className="flex flex-row justify-between mx-auto"
      >
        <NavLink to="/">
          <img src={BlogImage} className="w-10 h-10" />
        </NavLink>

        <ul className="hidden md:flex flex-row list-none text-[#42307D] font-semibold gap-4 p-3 px-7 rounded-2xl">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to}>{link.label}</NavLink>
            </li>
          ))}

          {user ? (
            <div className="relative">
              <button
                className="cursor-pointer outline-none"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
              >
                <AccountIcon />
              </button>
              {accountMenuOpen && (
                <div className="hidden md:flex absolute right-[-60px] mt-[-5px] px-6 z-10 bg-[#F3EBFF] rounded-lg flex-col">
                  <button
                    className="text-[#42307D] cursor-pointer py-2 text-nowrap text-left"
                    onClick={logout}
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <li>
              <NavLink to="/signup">Sign Up</NavLink>
            </li>
          )}
        </ul>

        <button
          className="md:hidden bg-none"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <CloseIcon width="20px" height="20px" /> : <MenuIcon />}
        </button>
      </CustomContainer>

      {menuOpen && (
        <ul className="flex flex-col md:hidden list-none text-[#42307D] font-semibold gap-4 p-3 px-7 rounded-2xl items-center">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to}>{link.label}</NavLink>
            </li>
          ))}

          {user ? (
            <li>
              <button
                onClick={logout}
                className="bg-none text-[#42307D] font-semibold text-base h-5 "
              >
                Log Out
              </button>
            </li>
          ) : (
            <li>
              <NavLink to="/signup">Sign Up</NavLink>
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default Navbar;
