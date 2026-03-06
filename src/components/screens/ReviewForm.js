// components/ReviewForm.js
import React, { useState } from "react";
import { Box, TextField, Button, Rating, Typography } from "@mui/material";
import { db } from "../firebase"; // adjust path as needed
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ReviewForm = () => {
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !review) return;

    await addDoc(collection(db, "reviews"), {
      name,
      review,
      rating,
      timestamp: serverTimestamp(),
    });

    setName("");
    setReview("");
    setRating(5);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 5 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>Leave a Review</Typography>
      <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
      <TextField fullWidth multiline rows={4} label="Your Review" value={review} onChange={(e) => setReview(e.target.value)} sx={{ mb: 2 }} />
      <Rating value={rating} onChange={(e, newValue) => setRating(newValue)} sx={{ mb: 2 }} />
      <Button type="submit" variant="contained">Submit Review</Button>
    </Box>
  );
};

export default ReviewForm;
