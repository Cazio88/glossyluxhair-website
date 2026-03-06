import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  TextField,
  Divider,
  Button,
  Alert,
  Box,
  Fade,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { db } from "../firebase/firebaseConfig";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { clearCart } from "../redux/cartSlice";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const [paymentInfo, setPaymentInfo] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const [paymentStatus, setPaymentStatus] = useState(null);

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPhone = (phone) =>
    /^[0-9]{10}$/.test(phone);

  const getTotalPrice = () => {
    const total = cartItems.reduce((acc, item) => {
      const itemTotal = parseFloat(item.price) * parseInt(item.quantity);
      return acc + (isNaN(itemTotal) ? 0 : itemTotal);
    }, 0);

    return total.toFixed(2);
  };

  const totalPrice = getTotalPrice();

  const handleCheckout = async () => {
    try {
      await addDoc(collection(db, "orders"), {
        name: paymentInfo.name,
        email: paymentInfo.email,
        address: paymentInfo.address,
        phone: paymentInfo.phone,
        cartItems,
        totalAmount: totalPrice,
        createdAt: Timestamp.now(),
      });

      dispatch(clearCart());

      setPaymentStatus({
        type: "success",
        message: "Order placed successfully!",
      });

      setPaymentInfo({
        name: "",
        email: "",
        address: "",
        phone: "",
      });

    } catch (error) {
      console.error("Firestore Error:", error);

      setPaymentStatus({
        type: "error",
        message: "Failed to place order. Please try again.",
      });
    }
  };

  const canCheckout =
    paymentInfo.name &&
    isValidEmail(paymentInfo.email) &&
    isValidPhone(paymentInfo.phone) &&
    cartItems.length > 0;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f5f5f5",
        py: 6,
      }}
    >
      <Container maxWidth="lg">

        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Checkout
        </Typography>

        {paymentStatus && (
          <Fade in>
            <Alert
              severity={paymentStatus.type}
              sx={{ mb: 3 }}
              onClose={() => setPaymentStatus(null)}
            >
              {paymentStatus.message}
            </Alert>
          </Fade>
        )}

        {cartItems.length === 0 ? (
          <Alert severity="info">
            Your cart is empty. Please add items to checkout.
          </Alert>
        ) : (
          <Grid container spacing={4}>

            {/* ORDER SUMMARY */}

            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: 3,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                >
                  Order Summary
                </Typography>

                <Divider sx={{ mb: 2 }} />

                {cartItems.map((item) => (
                  <Box
                    key={item.id}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography>
                      {item.name} (x{item.quantity})
                    </Typography>

                    <Typography fontWeight="bold">
                      GH₵{(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}

                <Divider sx={{ my: 2 }} />

                <Typography
                  variant="h6"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  Total
                  <strong>GH₵{totalPrice}</strong>
                </Typography>
              </Paper>
            </Grid>

            {/* BILLING FORM */}

            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: 3,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                >
                  Billing Information
                </Typography>

                <TextField
                  label="Full Name"
                  fullWidth
                  margin="normal"
                  value={paymentInfo.name}
                  onChange={(e) =>
                    setPaymentInfo({
                      ...paymentInfo,
                      name: e.target.value,
                    })
                  }
                />

                <TextField
                  label="Email"
                  fullWidth
                  margin="normal"
                  value={paymentInfo.email}
                  onChange={(e) =>
                    setPaymentInfo({
                      ...paymentInfo,
                      email: e.target.value,
                    })
                  }
                />

                <TextField
                  label="Shipping Address"
                  fullWidth
                  margin="normal"
                  value={paymentInfo.address}
                  onChange={(e) =>
                    setPaymentInfo({
                      ...paymentInfo,
                      address: e.target.value,
                    })
                  }
                />

                <TextField
                  label="Phone Number"
                  fullWidth
                  margin="normal"
                  value={paymentInfo.phone}
                  onChange={(e) =>
                    setPaymentInfo({
                      ...paymentInfo,
                      phone: e.target.value,
                    })
                  }
                  inputProps={{ maxLength: 10 }}
                  helperText="Enter a valid 10-digit phone number"
                />

                <Divider sx={{ my: 3 }} />

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={!canCheckout}
                  onClick={handleCheckout}
                  sx={{
                    py: 1.8,
                    fontWeight: "bold",
                    borderRadius: 2,
                  }}
                >
                  Place Order
                </Button>

              </Paper>
            </Grid>

          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default CheckoutPage;