import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";

function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05070f] to-[#222432]">
      <Header />

      <main className="flex-1 px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;