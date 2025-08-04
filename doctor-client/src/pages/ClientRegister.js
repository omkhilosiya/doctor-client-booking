import axios from "axios";
import { useState } from "react";
import { Typography, TextField, Button, Paper, Box } from "@mui/material";
import Main from "../components/Main";
import Image from "./goodImg.jpg"
function Register() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  async function save(event) {
    event.preventDefault();
    try {
      await axios.post("http://localhost:8080/client/save", {
        name:name,
        email: email,
        age:age,
        password: password,
      });
      alert("Employee Registation Successfully");

    } catch (err) {
      alert(err);
    }
  }

  return (
    <div>
      <Main></Main>
          <Paper sx={{ padding: "2%",backgroundImage:`url(${Image})` 
  }} elevation={3}   >
      
      <Typography sx={{ margin: "1% auto",width:"50%",fontStyle:"italic",color:"white"}} align="center" variant="h2" >
                  CLIENT SIGN UP
      </Typography>
 


      <form  autoComplete="off" noValidate onSubmit={save} >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            backgroundColor:"white",
            backgroundImage:"-moz-initial",
            width:"30%",
            marginLeft:"34%",
            fill:"Background"
          }}
        >
     

        <TextField
          type="string"
          sx={{ width: "90%", margin: "2% auto" }}
          required
          onChange={(event) => setName(event.target.value )}
          label="name"
          variant="outlined"
          value={name}
        />
        <TextField
          type="string"
          sx={{ width: "90%", margin: "2% auto" }}
          required
          onChange={(event) => setEmail(event.target.value )}
          label="email"
          variant="outlined"
          value={email}
        />
        <TextField
          type="string"
          sx={{ width: "90%", margin: "2% auto" }}
          required
          onChange={(event) => setAge(event.target.value )}
          label="age"
          variant="outlined"
          value={age}
        />
        <TextField
          type="string"
          sx={{ width: "90%", margin: "2% auto" }}
          required
          onChange={(event) => setPassword( event.target.value )}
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

export default Register;
