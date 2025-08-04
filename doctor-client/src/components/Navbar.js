import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const name = localStorage.getItem("clientEmail");
  const navigate = useNavigate();

  function handleclick() {
    localStorage.removeItem("clientEmail");
    navigate("/login");
  }

  function handleappiontment() {
    navigate("/appoinmentstatus");
  }

  function handlehome() {
    navigate("/clienthomepage");
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span className="logo">{name}</span>
      <div>
        <Button
          sx={{ width: "10%", margin: "2% auto", marginLeft: "20px" }}
          variant="contained"
          type="save"
          onClick={handlehome}
        >
          Home
        </Button>
        <Button
          sx={{ width: "40%", margin: "2% auto", marginLeft: "20px" }}
          variant="contained"
          type="save"
          onClick={handleappiontment}
        >
          appoinment
        </Button>
        <Button
          sx={{ width: "20%", margin: "2% auto", marginLeft: "20px" }}
          variant="contained"
          type="save"
          onClick={handleclick}
        >
          logout
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
