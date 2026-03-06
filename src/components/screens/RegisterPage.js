import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Divider, IconButton, Paper } from '@mui/material';
import { Google, Facebook, Apple } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom'; 
import { useDispatch } from 'react-redux';
import { registerStart, registerSuccess, registerFailure } from '../redux/authSlice'; 
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from '../firebase/firebaseConfig'; // Firebase setup
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'; // Correct imports for Firebase
import { Link } from 'react-router-dom'; 

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '', // Added confirmPassword field
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
  
    dispatch(registerStart());
  
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
  
      // Update display name in Firebase Auth
      await updateProfile(user, { displayName: formData.name });
  
      // 🔥 Save user data to Firestore (including role)
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: formData.name,
        email: formData.email,
        role: "user", // or "admin" if registering an admin
      });
  
      // You may also store role in Redux if needed
      dispatch(registerSuccess({ uid: user.uid, email: user.email, name: formData.name, role: "user" }));
  
      navigate('/');
    } catch (error) {
      console.error("Error during registration:", error.message);
      dispatch(registerFailure(error.message));
    }
  };
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to right, #fdecef, #fff)', // Soft gradient
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 4,
          maxWidth: 400,
          width: '100%',
          backgroundColor: '#fffaf9', // Soft background
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)', // Subtle shadow
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: '#2b2b2b' }}>
          Create an account
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Start exploring 
        </Typography>

        {/* Form Fields */}
        <Box component="form" noValidate autoComplete="off" mb={3} onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            variant="outlined"
            margin="normal"
            name="name"
            value={formData.name}
            onChange={handleChange}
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
            fullWidth
            label="Email"
            variant="outlined"
            margin="normal"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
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
            fullWidth
            label="Password"
            variant="outlined"
            margin="normal"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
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
            fullWidth
            label="Confirm Password"
            variant="outlined"
            margin="normal"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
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
            fullWidth
            type="submit"
            sx={{
              mt: 2,
              py: 1.5,
              borderRadius: 2,
              background: '#e8a0b2', // Light pink background
              color: 'white',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              '&:hover': {
                background: '#d88ca2', // Darker pink on hover
              },
            }}
          >
            Create account
          </Button>
        </Box>

        {/* Divider */}
        <Divider sx={{ my: 2 }}>OR</Divider>

        {/* Social Login Icons */}
        <Box display="flex" justifyContent="center" gap={2} mb={2}>
          <IconButton sx={iconStyle}>
            <Google sx={{ color: '#DB4437' }} />
          </IconButton>
          <IconButton sx={iconStyle}>
            <Facebook sx={{ color: '#1877F2' }} />
          </IconButton>
          <IconButton sx={iconStyle}>
            <Apple sx={{ color: '#000' }} />
          </IconButton>
        </Box>

        {/* Link to Login */}
        <Typography variant="body2" align="center">
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#e8a0b2', fontWeight: 500 }}>
            Log in
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

const iconStyle = {
  backgroundColor: '#f3f3f3',
  borderRadius: 2,
  width: 48,
  height: 48,
};

export default Register;
