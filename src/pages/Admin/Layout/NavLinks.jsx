import { NavLink } from "react-router-dom";

const links = [
  ["Dashboard", "/admin/dashboard"],
  ["Employees", "/admin/employees"],
  ["Users", "/admin/users"],
  ["Tickets", "/admin/tickets"],
];

export default function NavLinks() {
  return (
    <ul className="hidden gap-10 lg:flex">
      {links.map(([title, to]) => (
        <li key={to}>
          <NavLink
            to={to}
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-cyan-400"
                  : "text-slate-300 hover:text-cyan-400"
              }`
            }
          >
            {title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}