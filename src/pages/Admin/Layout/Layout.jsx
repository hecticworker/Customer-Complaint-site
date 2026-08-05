import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Outlet } from "react-router-dom";

import NavLinks from "./NavLinks.jsx";
import Logo from "../../Layout/Logo.jsx";
import logout from "../../../assets/logout.svg";

export default function AdminLayout() {
  const navigate = useNavigate();
  const menuRef = useRef(null);

  const [open, setOpen] = useState(false);

  const admin = {
    name: localStorage.getItem("adminName") || "Administrator",
    email: localStorage.getItem("adminEmail"),
  };

  const menuItems = [
    { label: "👤 Admin Profile" },
    { label: "⚙️ Account Settings" },
    {
      label: "🔒 Change Password",
      to: "/admin/change-password",
    },
  ];

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setOpen(false);
    };

    document.addEventListener("mousedown", close);

    return () =>
      document.removeEventListener("mousedown", close);
  }, []);

  const logoutAdmin = () => {
    ["adminToken", "adminEmail", "adminName"].forEach((k) =>
      localStorage.removeItem(k)
    );

    navigate("/admin-login");
  };

  return (
    <>
      <header
        ref={menuRef}
        className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b border-white/10 bg-[#111224] px-10"
      >
        <Logo />

        <NavLinks />

        <div className="relative flex items-center gap-4">
          <div className="hidden text-right md:block">
            <h4 className="text-sm text-white">
              {admin.name}
            </h4>

            <p className="text-xs text-gray-400">
              {admin.email}
            </p>
          </div>

          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Admin"
            onClick={() => setOpen(!open)}
            className="h-11 w-11 cursor-pointer rounded-full border-2 border-cyan-400 object-cover"
          />

          {open && (
            <div className="absolute right-0 top-16 w-56 overflow-hidden rounded-xl bg-[#1b1d2d] shadow-xl">

              {menuItems.map((item) =>
                item.to ? (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block px-5 py-3 text-white transition hover:bg-[#2a2d44]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    className="w-full px-5 py-3 text-left text-white transition hover:bg-[#2a2d44]"
                  >
                    {item.label}
                  </button>
                )
              )}

              <hr className="border-white/10" />

              <button
                onClick={logoutAdmin}
                className="flex w-full items-center gap-3 px-5 py-3 text-white transition hover:bg-[#2a2d44]"
              >
                <img
                  src={logout}
                  alt=""
                  className="h-5 w-5"
                />

                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <Outlet />
    </>
  );
}