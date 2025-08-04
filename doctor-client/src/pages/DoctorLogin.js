import axios from "axios";
import { useState } from "react";
import { Typography, TextField, Button, Paper, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Main from "../components/Main";
import Image from "./goodImg.jpg";

function DoctorLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function save(event) {
    event.preventDefault();
    try {
      await axios
        .post("http://localhost:8080/doctor/login", {
          email: email,
          password: password,
        })
        .then(
          (res) => {
            console.log(res.data);

            if (res.data.data === "User login in") {
              localStorage.setItem("doctorEmail", email);
              navigate("/doctorhomepage");
            } else {
              alert("invaild credentails");
            }
          },
          (fail) => {
            console.error(fail); // Error!
          }
        );
    } catch (err) {
      alert(err);
    }
  }

  return (
    <div>
      <Main></Main>

      <Paper
        sx={{
          padding: "2%",
          backgroundImage: `url(${Image})`,
          paddingBottom: "20%",
        }}
        elevation={3}
      >
       
        <Typography
          sx={{
            margin: "1% auto",
            width: "50%",
            fontStyle: "italic",
            color: "white",
          }}
          align="center"
          variant="h2"
        >
          DOCTOR SIGN IN
        </Typography>
        <form autoComplete="off" noValidate onSubmit={save}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",

              backgroundColor: "white",
              backgroundImage: "-moz-initial",
              width: "30%",
              marginLeft: "34%",
              fill: "Background",
            }}
          >
            <TextField
              type="string"
              sx={{ width: "90%", margin: "2% auto" }}
              required
              onChange={(event) => setEmail(event.target.value)}
              label="email"
              variant="outlined"
              value={email}
            />
            <TextField
              type="string"
              sx={{ width: "90%", margin: "2% auto" }}
              required
              onChange={(event) => setPassword(event.target.value)}
              label="password"
              variant="outlined"
              value={password}
            />
            <Button
              sx={{ width: "90%", margin: "2% auto" }}
              variant="contained"
              type="save"
            >
              Submit
            </Button>
          </Box>
        </form>
      </Paper>
    </div>
  );
}

export default DoctorLogin;
