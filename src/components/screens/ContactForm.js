// components/ContactForm.js
import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ContactForm = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "messages"), {
      email,
      message,
      timestamp: serverTimestamp(),
    });

    setEmail("");
    setMessage("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 8 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Contact Us</Typography>
      <TextField fullWidth label="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth multiline rows={4} label="Message" value={message} onChange={(e) => setMessage(e.target.value)} sx={{ mb: 2 }} />
      <Button type="submit" variant="contained">Send Message</Button>
    </Box>
  );
};

export default ContactForm;
