import React, { useEffect } from "react";
import axios from "axios";
import {
  Box,
  Card,
  Grid,
  Typography,
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";
import { useState } from "react";
import DoctorNavbar from "../components/DoctorNavbar";

const DoctorHomePage = () => {
  const [details, setDetails] = useState([]);
  const [query, setQuery] = useState("");
  console.log(query)

  async function handleAdd(p) {
    const a = "ACCEPTED";
    const b = p.doctorEmail;
    const c = a.concat("  ",b);
  
  
    try {
      await axios.put(
        `http://localhost:8080/doctorclient/communiction/doctorresponse/ok/sdfghjklkjhghjk/fghjhjk`,

        {
          commonId: p.commonId,
          doctorEmail: "",
          clientEmail: p.clientEmail,
          comments: c

      
        }
      );
   
    } catch (err) {
      alert(err);
    }
  }

  async function handleReject(p) {
    const a = query;
    const b = p.doctorEmail;
    const c = a.concat("    ",b);
  
    try {
      await axios.put(
        `http://localhost:8080/doctorclient/communiction/doctorresponse/ok/sdfghjklkjhghjk/fghjhjk`,

        {
          commonId: p.commonId,
          doctorEmail: "",
          clientEmail: p.clientEmail,
          comments: c

      
        }
      );
   
    } catch (err) {
      alert(err);
    }
  }





  useEffect(() => {
    const fetchClientAppointment = async () => {
      const doctorEmail = localStorage.getItem("doctorEmail");

      const res = await fetch(
        `http://localhost:8080/doctorclient/communiction/getallappointment/${doctorEmail}`
      );
      const data = await res.json();

      setDetails(data);
      console.log(data);

    };
    fetchClientAppointment();
    
  });

  return (
    <Grid container spacing={2} sx={{ margin: "2%" }}>
      <Grid item xs={12} sx={12} md={12} lg={12}>
        <Box
          sx={{
            width: "95%",
            padding: "1% auto",
            backgroundColor: "white ",
            fontSize: 30,
            fontWeight: 1000,
          }}
          fullWidth
        >
          <DoctorNavbar></DoctorNavbar>
        </Box>
        <br></br>

        {details &&
          details.map((p) => {
            return (
              <Grid key={p.id} item xs={12} md={6} lg={12}>
                <Card sx={{ padding: "3%", overflow: "hidden", width: "84%" }}>
                  <Typography
                    variant="h1"
                    sx={{ fontSize: "1.5rem", fontWeight: "1000" }}
                  >
                    {p.clientEmail}
                  </Typography>
                  <br></br>


                  <Box>
                    <TextField
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start"></InputAdornment>
                        ),
                      }}
                      placeholder="comment..."
                      sx={{
                        width: "75%",
                        padding: "2% auto",
                        backgroundColor: "white",
                      }}
                      fullWidth
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </Box>
                  <br></br>



                  <Button
                    sx={{ width: "20%", margin: "2% auto" }}
                    variant="contained"
                    type="save"
                    onClick={() => handleAdd(p)}
                  >
                    accept
                  </Button >
                  <Button
                    sx={{ width: "20%", margin: "2% auto" }}
                    variant="contained"
                    type="save"
                    onClick={() => handleReject(p)}
                  >
                    reject
                  </Button>
                </Card>
              </Grid>
            );
          })}
      </Grid>
    </Grid>
  );
};

export default DoctorHomePage;
