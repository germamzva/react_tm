import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

// components
import Login from "../components/Login";
import Register from "../components/Register";

function Auth() {
  const navigate = useNavigate();
  const location = useLocation();

  let params = new URLSearchParams(location.search);
  const currentTab = params.get("tab") || "login";

  const [openTab, setOpentTab] = useState(currentTab);

  const tabChange = (val) => {
    setOpentTab(val);
    navigate(`?tab=${val}`);
  };

  return (
    <section className="w-[700px] mx-auto">
      <div className="flex gap-5 py-10 justify-center">
        <button className="cursor-pointer" onClick={() => tabChange("login")}>
          Sign In
        </button>
        <button
          className="cursor-pointer"
          onClick={() => tabChange("register")}
        >
          Sign Up
        </button>
      </div>
      {/* login */}
      {currentTab === "login" && <Login tab={currentTab} />}

      {/* register */}
      {currentTab === "register" && <Register tab={currentTab} />}
    </section>
  );
}

export default Auth;
