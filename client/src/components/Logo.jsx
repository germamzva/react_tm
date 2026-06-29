import React from "react";
import { Link } from "react-router";

function Logo() {
  return (
    <React.Fragment>
      <a href="#" className="text-size5">
        <span className="self-center text-3xl font-semibold whitespace-nowrap">
          Task Management
        </span>
      </a>
    </React.Fragment>
  );
}

export default Logo;
