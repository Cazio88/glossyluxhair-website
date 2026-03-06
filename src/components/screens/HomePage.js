import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Rating,
  TextField,
  Paper,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { motion } from "framer-motion";
import Slider from "react-slick";
import { db } from "../firebase/firebaseConfig";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  getDocs,
  limit,
} from "firebase/firestore";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ShopPage from "../screens/Shop";

const heroItems = [
  {
    image: "images/8.jpg",
    title: "Discover Premium Wigs",
    subtitle: "Elevate your style with natural-looking wigs in all styles.",
  },
  {
    video: "images/video.mp4",
    title: "Watch the Transformation",
    subtitle: "Experience beauty in motion with our video preview.",
  },
  {
    image: "images/bouncy curls.jpg",
    title: "Curls That Wow",
    subtitle: "Big volume, soft texture, unbeatable confidence.",
  },
];

const HomePage = () => {
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [sent, setSent] = useState(false);

  const fetchReviews = async () => {
    try {
      const reviewsRef = collection(db, "reviews");
      const q = query(reviewsRef, orderBy("timestamp", "desc"), limit(6));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((doc) => doc.data());
      setReviews(list);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const fetchNews = async () => {
    try {
      const newsRef = collection(db, "news");
      const q = query(newsRef, orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((doc) => doc.data());
      setNewsList(list);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  useEffect(() => {
    fetchReviews();
    fetchNews();
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!name || !review) return;
    if (review.length < 10) {
      alert("Review must be at least 10 characters.");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        name,
        review,
        rating,
        timestamp: serverTimestamp(),
      });

      setName("");
      setReview("");
      setRating(5);
      fetchReviews();
    } catch (error) {
      console.error(error);
    }
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    try {
      await addDoc(collection(db, "messages"), {
        email,
        message,
        timestamp: serverTimestamp(),
      });

      setEmail("");
      setMessage("");
      setSent(true);
    } catch (error) {
      console.error(error);
    }
  };

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 3500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 5 },
        background: "linear-gradient(180deg,#ffffff,#faf7f9)",
      }}
    >
      {/* INTRO */}
      <Box sx={{ mb: 8, textAlign: "center" }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Welcome to GlossyLuxHair
        </Typography>

        <Typography sx={{ color: "#666", mt: 1 }}>
          Luxury wigs crafted for confidence and beauty.
        </Typography>
      </Box>

      {/* ANNOUNCEMENTS */}
      {newsList.length > 0 && (
        <Paper
          sx={{
            mb: 8,
            px: 4,
            py: 3,
            borderRadius: "20px",
            borderLeft: "5px solid #d36b8b",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
              color: "#b14b6d",
            }}
          >
            Latest Announcements
          </Typography>

          {newsList.map((news, index) => (
            <Box key={index}>
              <Typography sx={{ color: "#555" }}>
                {news.message}
              </Typography>

              {index !== newsList.length - 1 && (
                <Divider sx={{ my: 2 }} />
              )}
            </Box>
          ))}
        </Paper>
      )}

      {/* HERO */}
      <Slider {...carouselSettings}>
        {heroItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Grid container spacing={5} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "'Playfair Display', serif",
                    fontSize: { xs: "2rem", md: "3rem" },
                  }}
                >
                  {item.title}
                </Typography>

                <Typography sx={{ mb: 3, color: "#666" }}>
                  {item.subtitle}
                </Typography>

                <Button
                  component={Link}
                  to="/shop"
                  variant="contained"
                  endIcon={<ShoppingCartIcon />}
                  sx={{
                    background: "#d36b8b",
                    borderRadius: "40px",
                    px: 5,
                  }}
                >
                  Shop Collection
                </Button>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    height: { xs: 260, md: 420 },
                    borderRadius: "25px",
                    overflow: "hidden",
                  }}
                >
                  {item.video ? (
                    <video
                      autoPlay
                      muted
                      loop
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    >
                      <source src={item.video} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      loading="lazy"
                      src={item.image}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                </Box>
              </Grid>
            </Grid>
          </motion.div>
        ))}
      </Slider>

      {/* PROMO */}
      <Paper
        sx={{
          mt: 8,
          p: 5,
          textAlign: "center",
          borderRadius: "25px",
          background: "linear-gradient(135deg,#fde6ee,#f8f0f5)",
        }}
      >
        <Typography variant="h4" sx={{ mb: 2 }}>
          Limited Time Offer
        </Typography>

        <Typography sx={{ mb: 3 }}>
          Get <strong>20% OFF</strong> on all premium wigs today.
        </Typography>

        <Button
          component={Link}
          to="/shop"
          variant="contained"
          sx={{ background: "#d36b8b", borderRadius: "40px", px: 5 }}
        >
          Shop Now
        </Button>
      </Paper>

      {/* FEATURED PRODUCTS */}
      <Box sx={{ mt: 10 }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
          Featured Wigs
        </Typography>

        <ShopPage />

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            component={Link}
            to="/shop"
            variant="contained"
            sx={{ background: "#d36b8b", borderRadius: "30px", px: 4 }}
          >
            View Full Shop
          </Button>
        </Box>
      </Box>

      {/* REVIEW FORM */}
      <Box component="form" onSubmit={handleReviewSubmit} sx={{ mt: 12 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Leave a Review
        </Typography>

        <TextField
          fullWidth
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Your Review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Rating
          value={rating}
          onChange={(e, val) => setRating(val)}
          sx={{ mb: 2 }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ background: "#d36b8b", borderRadius: "30px", px: 4 }}
        >
          Submit Review
        </Button>
      </Box>

      {/* REVIEWS */}
      <Box sx={{ mt: 10 }}>
        <Typography variant="h4" sx={{ mb: 4 }}>
          Customer Reviews
        </Typography>

        {reviews.map((r, index) => (
          <Paper
            key={index}
            sx={{
              mb: 3,
              p: 3,
              borderRadius: "20px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#d36b8b",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mr: 2,
                }}
              >
                {r.name.charAt(0)}
              </Box>

              <Typography sx={{ fontWeight: 600 }}>
                {r.name}
              </Typography>
            </Box>

            <Rating value={r.rating} readOnly sx={{ mb: 1 }} />

            <Typography sx={{ color: "#555" }}>
              {r.review}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* CONTACT */}
      <Box component="form" onSubmit={handleMessageSubmit} sx={{ mt: 12 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Contact Us
        </Typography>

        {sent && (
          <Typography sx={{ color: "green", mb: 2 }}>
            Message sent successfully!
          </Typography>
        )}

        <TextField
          fullWidth
          label="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{ background: "#d36b8b", borderRadius: "30px", px: 4 }}
        >
          Send Message
        </Button>
      </Box>

      {/* FINAL CTA */}
      <Paper
        sx={{
          mt: 12,
          p: 6,
          textAlign: "center",
          borderRadius: "25px",
          background: "linear-gradient(135deg,#d36b8b,#b14b6d)",
          color: "#fff",
        }}
      >
        <Typography variant="h4" sx={{ mb: 2 }}>
          Ready for Your New Look?
        </Typography>

        <Button
          component={Link}
          to="/shop"
          variant="contained"
          sx={{
            background: "#fff",
            color: "#b14b6d",
            borderRadius: "30px",
            px: 5,
            fontWeight: "bold",
          }}
        >
          Shop Now
        </Button>
      </Paper>
    </Box>
  );
};

export default HomePage;