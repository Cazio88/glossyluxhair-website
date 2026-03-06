import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Divider,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const getTotalPrice = () =>
    cartItems
      .reduce((acc, item) => acc + item.price * item.quantity, 0)
      .toFixed(2);

  const increaseQty = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const decreaseQty = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 6,
        background: "linear-gradient(135deg,#f7f8fc 0%,#fdf2f7 100%)",
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          alignItems="stretch"
          sx={{
            boxShadow: "0 25px 60px rgba(0,0,0,0.08)",
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          {/* LEFT SIDE */}
          <Grid item xs={12} md={8}>
            <Box sx={{ p: 4, background: "#fff" }}>
              <Typography variant="h5" fontWeight="bold" mb={3}>
                Your Shopping Cart ({cartItems.length})
              </Typography>

              {cartItems.length === 0 ? (
                <Box textAlign="center" py={6}>
                  <Typography variant="h6" color="text.secondary">
                    Your cart is empty
                  </Typography>

                  <Button
                    variant="contained"
                    sx={{ mt: 3 }}
                    onClick={() => navigate("/shop")}
                  >
                    Start Shopping
                  </Button>
                </Box>
              ) : (
                <>
                  {/* Cart Header */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                      px: 1,
                    }}
                  >
                    <Typography fontWeight="bold">Item</Typography>
                    <Typography fontWeight="bold">Quantity</Typography>
                    <Typography fontWeight="bold">Total</Typography>
                  </Box>

                  {cartItems.map((item) => (
                    <Paper
                      key={item.id}
                      elevation={0}
                      sx={{
                        p: 2,
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderRadius: 3,
                        background: "#f9fafc",
                        transition: "0.2s",
                        "&:hover": {
                          transform: "scale(1.01)",
                        },
                      }}
                    >
                      {/* Product */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                          width: "40%",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.imageUrl || "/placeholder.jpg"}
                          alt={item.name}
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: 2,
                            objectFit: "cover",
                          }}
                        />

                        <Box>
                          <Typography fontWeight="600">
                            {item.name}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            GH₵ {item.price.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Quantity Stepper */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          border: "1px solid #e0e0e0",
                          borderRadius: 2,
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => decreaseQty(item)}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>

                        <Typography sx={{ px: 2 }}>
                          {item.quantity}
                        </Typography>

                        <IconButton
                          size="small"
                          onClick={() => increaseQty(item)}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>

                      {/* Total */}
                      <Typography fontWeight="bold">
                        GH₵{" "}
                        {(item.price * item.quantity).toFixed(2)}
                      </Typography>

                      {/* Delete */}
                      <IconButton
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Paper>
                  ))}

                  {/* Back to Shop */}
                  <Button
                    startIcon={<ArrowBackIcon />}
                    sx={{ mt: 2 }}
                    onClick={() => navigate("/shop")}
                  >
                    Back to Shop
                  </Button>
                </>
              )}
            </Box>
          </Grid>

          {/* RIGHT SIDE - CHECKOUT */}
          <Grid item xs={12} md={4} sx={{ display: "flex" }}>
            <Box
              sx={{
                p: 4,
                color: "white",
                display: "flex",
                flexDirection: "column",
                gap: 4,
                flex: 1,
                background:
                  "linear-gradient(180deg,#2b2b2b,#3c3c3c)",
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  mb={3}
                  sx={{ color: "#ffc107" }}
                >
                  Cart Summary
                </Typography>

                <Divider
                  sx={{
                    background: "rgba(255,255,255,0.2)",
                    mb: 3,
                  }}
                />

                {/* Subtotal */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                >
                  <Typography>Subtotal</Typography>
                  <Typography>
                    GH₵ {getTotalPrice()}
                  </Typography>
                </Box>

                {/* Shipping */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                  mt={1}
                >
                  <Typography>Shipping</Typography>
                  <Typography>Free</Typography>
                </Box>

                <Divider
                  sx={{
                    my: 2,
                    background: "rgba(255,255,255,0.2)",
                  }}
                />

                {/* Total */}
                <Box
                  display="flex"
                  justifyContent="space-between"
                >
                  <Typography fontWeight="bold">
                    Total
                  </Typography>
                  <Typography fontWeight="bold">
                    GH₵ {getTotalPrice()}
                  </Typography>
                </Box>
              </Box>

              {/* Checkout Button */}
              <Button
                fullWidth
                size="large"
                disabled={cartItems.length === 0}
                onClick={() => navigate("/checkout")}
                sx={{
                  mt: "auto",
                  py: 2,
                  fontWeight: "bold",
                  color: "#000",
                  background: "#ffc107",
                  borderRadius: 2,
                  "&:hover": {
                    background: "#ffb300",
                  },
                }}
              >
                Checkout
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CartPage;