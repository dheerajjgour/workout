import React from "react";
import { Link } from "react-router-dom";
import { Stack, Button } from "@mui/material";
import Logo from "../assets/images/Logo.png";

const Navbar = () => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      px="40px"
      py="20px"
      className="navbar"
    >
      <Link to="/">
        <img src={Logo} alt="logo" width="50" />
      </Link>

      <Stack direction="row" gap="40px" alignItems="center">
        <Link style={{ textDecoration: "none", color: "#222" }} to="/">
          Home
        </Link>

        <a style={{ textDecoration: "none", color: "#222" }} href="#exercises">
          Exercises
        </a>

        <Button
          variant="contained"
          sx={{
            background: "#ff2625",
            borderRadius: "30px",
            px: 3,
          }}
        >
          Start Training
        </Button>
      </Stack>
    </Stack>
  );
};

export default Navbar;