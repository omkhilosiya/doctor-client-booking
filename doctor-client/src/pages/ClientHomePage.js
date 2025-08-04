import React from "react";
import {
  Box,
  Card,
  Grid,
  TextField,
  Typography,
  InputAdornment,
  Button,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const ClientHomePage = () => {
  const [query, setQuery] = useState("");
  const [post, setPost] = useState();
  
  const navigate = useNavigate();

  async function handleAdd(p) {
    const clientEmail=localStorage.getItem("clientEmail")
    var digits = Math.floor(Math.random() * 9000000000) + 1000000000;

    try {
      await axios.post(
        "http://localhost:8080/doctorclient/communiction/clientside",
        {
          commonId: digits,
          doctorEmail: p.email,
          clientEmail: clientEmail,
        }
      );
      navigate("/appoinmentstatus");
    } catch (err) {
      alert(err);
    }
  }

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await axios.get(
        `http://localhost:8080/doctor/name/${query}`
      );
      setPost(response.data);
    };
    const fetchInitialPosts = async () => {
      const response = await axios.get(
        `http://localhost:8080/doctor/allDoctorList`
      );
      console.log(response);
      setPost(response.data);
    };
    if (query.length === 0) fetchInitialPosts();
    if (query.length > 1) fetchPosts();
  }, [query]);

  console.log(post);
  return (
    <div>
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

        <Box>
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start"></InputAdornment>
              ),
            }}
            placeholder="Search..."
            sx={{ width: "75%", padding: "2% auto", backgroundColor: "white" }}
            fullWidth
            onChange={(e) => setQuery(e.target.value)}
          />
        </Box>
      </Grid>

      {post &&
        post.map((p) => {
          return (
            <Grid key={p.id} item xs={12} md={6} lg={12}>
              <Card sx={{ padding: "3%", overflow: "hidden", width: "84%" }}>
                <Typography
                  variant="h1"
                  sx={{ fontSize: "1.5rem", fontWeight: "1000" }}
                >
                  {p.name}
                </Typography>
                <Typography variant="h6" sx={{ color: "blue" }}>
                  owner: {p.email}
                </Typography>
                <Typography variant="h6" sx={{}}>
                  {p.qulification}
                </Typography>
                <Button
                  sx={{ width: "20%", margin: "2% auto" }}
                  variant="contained"
                  type="save"
                  onClick={() => handleAdd(p)}
                >
                  appoinment
                </Button>
              </Card>
            </Grid>
          );
        })}
    </Grid>

    </div>

  );
};

export default ClientHomePage;
