import { useState } from "react";
import { Link, useNavigate } from "react-router";

// content
import { useUser } from "../hooks/useUser.js";

// utils
import { logout as apiLogout } from "../utils/auth_queries.js";

function Navbar() {
  const { user, logout: contextLogout } = useUser();
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(false);

  const handleLogout = async () => {
    try {
      await apiLogout();
    } catch (err) {
      // ignore api logout errors; proceed to clear client state
    }

    // update context so UI reacts immediately
    contextLogout();
    navigate("/auth");
  };

  return (
    <ul className="flex gap-5">
      {!user ? (
        <>
          <li>
            <Link to="/auth">Login / Register</Link>
          </li>
        </>
      ) : (
        <>
          {user.user_roles === "admin" ? (
            <>
              <li>
                <Link to="/">Task</Link>
              </li>
              <li>
                <Link to="/employees">Employees</Link>
              </li>
              <li>
                <Link to="/salaries">Salaries</Link>
              </li>
              <li className="relative list-none">
                <button
                  onClick={() => setOpenDropdown((prev) => !prev)}
                  className="cursor-pointer"
                >
                  {user.username}
                </button>
                {openDropdown && (
                  <ul className="absolute right-0 mt-2 w-40 bg-white border border-gray-900/10 rounded shadow-md">
                    <li>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        Profile
                      </Link>
                    </li>

                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/">Task</Link>
              </li>
              <li className="relative list-none">
                <button
                  onClick={() => setOpenDropdown((prev) => !prev)}
                  className="cursor-pointer"
                >
                  {user.username}
                </button>

                {openDropdown && (
                  <ul className="absolute right-0 mt-2 w-40 bg-white border border-gray-900/10 rounded shadow-md">
                    <li>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        Profile
                      </Link>
                    </li>

                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            </>
          )}
        </>
      )}
    </ul>
  );
}

export default Navbar;
