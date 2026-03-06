import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  CircularProgress,
  Slider,
  Checkbox,
  FormControlLabel,
  Divider,
  Chip,
  Pagination,
  IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { addToCart } from "../redux/cartSlice";
import { fetchProductsFromFirestore } from "../firebase/firebaseUtils";

const ShopPage = () => {
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        const data = await fetchProductsFromFirestore();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <Box sx={{ background: "#f8f8f8" }}>
      
      {/* HEADER */}
      <Box sx={{ textAlign: "center", py: 6, background: "#eeeeee" }}>
        <Typography variant="h3" fontWeight="bold">
          Shop
        </Typography>
        <Typography color="text.secondary">Shop</Typography>
      </Box>

      {/* MAIN CONTENT */}
      <Box sx={{ px: 5, py: 6 }}>

        <Grid container spacing={4}>

          {/* FILTER SIDEBAR */}
          <Grid item xs={12} md={3}>
          </Grid>

          {/* PRODUCT SECTION */}
          <Grid item xs={12} md={9}>

            {/* Active Filters */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                mb: 4,
                flexWrap: "wrap",
              }}
            >
              <Chip label="Price: $10-$100" />
              <Chip label="Best Seller" />
              <Chip label="In Stock" />
              <Button size="small">Clear All</Button>
            </Box>

            {/* LOADING */}
            {loading ? (
              <Box display="flex" justifyContent="center">
                <CircularProgress />
              </Box>
            ) : (
              <Grid container spacing={4}>

                {products.map((product) => (
                  <Grid item xs={12} sm={6} md={4} key={product.id}>
                    
                    <Card
                      sx={{
                        borderRadius: 4,
                        boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                        transition: "0.3s",
                        "&:hover": {
                          transform: "translateY(-5px)",
                        },
                      }}
                    >

                      {/* IMAGE + BADGE */}
                      <Box sx={{ position: "relative" }}>
                        <CardMedia
                          component="img"
                          height="220"
                          image={product.imageUrl || "/placeholder.jpg"}
                          alt={product.name}
                        />

                        {/* Discount badge */}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 10,
                            left: 10,
                            background: "#d36b8b",
                            color: "#fff",
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 2,
                            fontSize: 12,
                          }}
                        >
                          50% off
                        </Box>

                        {/* Wishlist icon */}
                        <IconButton
                          sx={{
                            position: "absolute",
                            top: 10,
                            right: 10,
                            background: "#fff",
                          }}
                        >
                          <FavoriteBorderIcon />
                        </IconButton>
                      </Box>

                      {/* CONTENT */}
                      <CardContent>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {product.category || "Skin Care"}
                        </Typography>

                        <Typography fontWeight="bold">
                          {product.name}
                        </Typography>

                        <Typography sx={{ color: "#f5a623" }}>
                          ⭐ 4.9
                        </Typography>

                        {/* Price */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mt: 1,
                          }}
                        >
                          <Typography fontWeight="bold">
                            GH₵{product.price}
                          </Typography>

                          <Typography
                            sx={{
                              textDecoration: "line-through",
                              color: "gray",
                            }}
                          >
                            GH₵{product.price * 2}
                          </Typography>
                        </Box>

                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => handleAddToCart(product)}
                          sx={{
                            mt: 2,
                            background: "#d36b8b",
                            borderRadius: 20,
                            textTransform: "none",
                            "&:hover": {
                              background: "#d36b8b",
                            },
                          }}
                        >
                          Add to Cart
                        </Button>

                      </CardContent>
                    </Card>

                  </Grid>
                ))}

              </Grid>
            )}

            {/* PAGINATION */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 6,
              }}
            >
              <Pagination count={10} color="primary" />
            </Box>
          </Grid>

        </Grid>
      </Box>

      {/* BOTTOM FEATURES */}

    </Box>
  );
};

export default ShopPage;