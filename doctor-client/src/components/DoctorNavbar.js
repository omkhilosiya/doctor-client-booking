import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

const DoctorNavbar = () => {
  const name = localStorage.getItem("doctorEmail");
  const navigate = useNavigate();

  function handleclick() {
    localStorage.removeItem("doctorEmail");
    navigate("/doctorlogin");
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

export default DoctorNavbar;
