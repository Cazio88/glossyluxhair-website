import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../firebase/auth";
import {
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
  Alert,
  IconButton,
  InputAdornment,
  Divider,
  Paper,
} from "@mui/material";
import {
  Google,
  Facebook,
  Apple,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setLocalError("Please fill in all fields.");
      return;
    }

    setLocalError(null);

    // Dispatch login action
    await dispatch(loginUser(email, password));

    // After dispatching, check if there's an error
    if (!error) {
      console.log("Logged in user:", email); // Log user
      navigate("/shop"); // Navigate to the shop page
    } else {
      setLocalError(error); // If there's an error, display it
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #fdecef, #fff)",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
          maxWidth: 400,
          width: "100%",
          backgroundColor: "#fffaf9",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: "#2b2b2b" }}>
          Welcome back
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Log in to continue
        </Typography>

        {(localError || error) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {localError || error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleLogin} noValidate>
          <TextField
            label="Email"
            type="email"
            fullWidth
            variant="outlined"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{
              backgroundColor: "#fff",
              borderRadius: 2,
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#e8a0b2", // Light pink border
                },
                "&:hover fieldset": {
                  borderColor: "#d88ca2", // Darker pink on hover
                },
              },
            }}
          />
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleTogglePassword}
                    edge="end"
                    aria-label="toggle password visibility"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              backgroundColor: "#fff",
              borderRadius: 2,
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#e8a0b2", // Light pink border
                },
                "&:hover fieldset": {
                  borderColor: "#d88ca2", // Darker pink on hover
                },
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 2,
              py: 1.5,
              borderRadius: 2,
              background: "#e8a0b2", // Light pink background
              color: "white",
              fontWeight: 600,
              fontSize: "1rem",
              textTransform: "none",
              "&:hover": {
                background: "#d88ca2", // Darker pink on hover
              },
            }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
          </Button>
        </Box>

        {/* Divider */}
        <Divider sx={{ my: 3 }}>OR</Divider>

        {/* Social login buttons */}
        <Box display="flex" justifyContent="center" gap={2} mb={2}>
          <IconButton sx={iconStyle} aria-label="Login with Google">
            <Google sx={{ color: "#DB4437" }} />
          </IconButton>
          <IconButton sx={iconStyle} aria-label="Login with Facebook">
            <Facebook sx={{ color: "#1877F2" }} />
          </IconButton>
          <IconButton sx={iconStyle} aria-label="Login with Apple">
            <Apple sx={{ color: "#000" }} />
          </IconButton>
        </Box>

        {/* Register Link */}
        <Typography variant="body2" align="center">
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#e8a0b2", fontWeight: 500 }}>
            Sign up
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

const iconStyle = {
  backgroundColor: "#f3f3f3",
  borderRadius: 2,
  width: 48,
  height: 48,
};

export default LoginPage;
