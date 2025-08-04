import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { Box, Card, Grid, Typography } from "@mui/material";
//import { Box, Grid } from "@mui/material";
import { useState } from "react";

const Appointment = () => {
  const [details, setDetails] = useState([]);
  
   

  useEffect(() => {
    const fetchClientAppointment = async () => {
      const clientEmail = localStorage.getItem("clientEmail")

      const res = await fetch(
        `http://localhost:8080/doctorclient/communiction/getallrequestbyclient/${clientEmail}`
      );
      const data = await res.json();
      
      setDetails(data);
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
          <Navbar></Navbar>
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
                    {p.doctorEmail}
                  </Typography>
                  <Typography variant="h5" sx={{ color: "red " }}>
                    {p.comments}
                  </Typography>
                </Card>
              </Grid>
            );
          })}
      </Grid>
    </Grid>
  );
};

export default Appointment;
