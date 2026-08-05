import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import Logo from "./Logo.jsx";

import logout from "../../assets/logout.svg";
import deleteAcc from "../../assets/delete.svg";

function Header() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");
  const email = localStorage.getItem("email");

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("username");
    localStorage.removeItem("user");

    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={menuRef}
      className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b border-[#243450] bg-[#0F1021] px-8"
    >
      <Logo/>

      {/* Profile */}
      {username ? (
        <div className="relative flex items-center gap-3">

          <div className="hidden text-right sm:block">
            <h4 className="text-sm font-semibold text-white">
              {username}
            </h4>

            <p className="text-xs text-gray-400">
              {email}
            </p>
          </div>

          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            onClick={() => setShowMenu(!showMenu)}
            className="h-11 w-11 cursor-pointer rounded-full border-2 border-cyan-400  hover:scale-105"
          />

          {showMenu && (
            <div className="absolute right-0 top-14 w-56 rounded-xl border border-[#243450] bg-[#111827] shadow-xl">

              <button className="w-full px-4 py-3 text-left text-white hover:bg-[#1f2937]">
                ✏️ Edit Profile
              </button>

              <button className="w-full px-4 py-3 text-left text-white hover:bg-[#1f2937]">
                📷 Upload Image
              </button>

              <Link
                to="/change-pass"
                className="block px-4 py-3 text-white hover:bg-[#1f2937]"
              >
                🔒 Change Password
              </Link>

              <hr className="border-[#243450]" />

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-3 text-white hover:bg-[#1f2937]"
              ><img
                src={logout}
                alt=""
                className="h-5"
                style={{
                  filter:
                    "invert(18%) sepia(96%) saturate(7487%) hue-rotate(357deg) brightness(95%) contrast(116%)",
                }}
              />
                Logout
              </button>

            </div>
          )}

        </div>
      ) : (
        <div className="flex items-center gap-3">

          <Link
            to="/login"
            className="rounded-lg border border-cyan-500 px-5 py-2 font-medium text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
          >
            Login or Register
          </Link>

        </div>
      )}
    </header>
  );
}

export default Header;