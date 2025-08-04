import React from "react";
import { Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
const Main = () => {
  const navigate = useNavigate();

  function handleclientLogin() {
    navigate("/login");
  }
  function handleclientregister() {
    navigate("/register");
  }
  function handledoctorregister() {
    navigate("/doctorregister");
  }
  function handledoctorlogin() {
    navigate("/doctorlogin");
  }

  return (
    <Paper sx={{  backgroundColor: "black" }} elevation={3}>
      <Button
        sx={{ width: "20%", margin: "2% auto", backgroundColor: "blue",marginLeft:"4%" }}
        variant="contained"
        type="save"
        onClick={handleclientregister}
      >
        clientregister
      </Button>
      <Button
        sx={{ width: "20%", margin: "2% auto", backgroundColor: "blue" ,marginLeft:"4%"}}
        variant="contained"
        type="save"
        onClick={handleclientLogin}
      >
        clientLogin
      </Button>
      <Button
        sx={{ width: "20%", margin: "2% auto", backgroundColor: "blue",marginLeft:"4%" }}
        variant="contained"
        type="save"
        onClick={handledoctorlogin}
      >
        doctorlogin
      </Button>
      <Button
        sx={{ width: "20%", margin: "2% auto", backgroundColor: "blue",marginLeft:"4%" }}
        variant="contained"
        type="save"
        onClick={handledoctorregister}
      >
        doctorregister
      </Button>
    </Paper>
  );
};

export default Main;
