import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOrders,
  updateOrderStatus,
  deleteOrder,
} from "../redux/AdminSlice";
import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Grid,
} from "@mui/material";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import AdminProductManagement from "./AdminProductManagement";

const AdminPage = () => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.admin.orders);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newsMessage, setNewsMessage] = useState("");
  const [newsError, setNewsError] = useState("");
  const [newsSuccess, setNewsSuccess] = useState("");
  const [totalStock, setTotalStock] = useState(0);
  const [todaySales, setTodaySales] = useState(0);

  useEffect(() => {
    dispatch(fetchOrders());
    calculateInventoryAndSales();
  }, [dispatch]);

  const calculateInventoryAndSales = async () => {
    const productsSnapshot = await getDocs(collection(db, "products"));
    let stock = 0;
    productsSnapshot.forEach((doc) => {
      const data = doc.data();
      stock += data.quantity || 0;
    });
    setTotalStock(stock);

    const today = new Date().toISOString().split("T")[0];
    let totalSalesToday = 0;

    orders.forEach((order) => {
      const timestamp = order.timestamp;
      if (timestamp?.seconds) {
        const orderDate = new Date(timestamp.seconds * 1000)
          .toISOString()
          .split("T")[0];
        if (orderDate === today) {
          totalSalesToday += order.totalAmount;
        }
      }
    });

    setTodaySales(totalSalesToday);
  };

  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ orderId, newStatus }));
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedOrder(null);
  };

  const handleDelete = (orderId) => {
    dispatch(deleteOrder(orderId));
  };

  const handlePostNews = async () => {
    if (!newsMessage.trim()) {
      setNewsError("Please enter a news message.");
      setNewsSuccess("");
      return;
    }

    try {
      await addDoc(collection(db, "news"), {
        message: newsMessage,
        timestamp: new Date(),
      });
      setNewsSuccess("News posted successfully!");
      setNewsError("");
      setNewsMessage("");
    } catch (error) {
      console.error("News posting error:", error);
      setNewsError("Failed to post news.");
      setNewsSuccess("");
    }
  };

return (
  <Box
    sx={{
      py: 6,
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#faf7ff 0%,#f5f8ff 40%,#fff6f7 100%)",
    }}
  >
    <Container maxWidth="xl">
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight="700"
        sx={{
          mb: 5,
          color: "#1f2937",
          letterSpacing: "0.4px",
        }}
      >
        Admin Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              color: "white",
              background:
                "linear-gradient(135deg,#ff4b5c,#ff7a18)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
              Inventory
            </Typography>

            <Typography variant="h3" fontWeight="700">
              {totalStock}
            </Typography>

            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Goods Left in Stock
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              color: "white",
              background:
                "linear-gradient(135deg,#ff9a44,#ffcd3c)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-4px)",
              },
            }}
          >
            <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
              Today Sales
            </Typography>

            <Typography variant="h3" fontWeight="700">
              GH₵ {todaySales.toFixed(2)}
            </Typography>

            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Checked Out Products
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Orders */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          p: 3,
          mb: 5,
          background: "white",
          boxShadow: "0 12px 40px rgba(0,0,0,0.05)",
        }}
      >
        <Typography
          variant="h6"
          fontWeight="600"
          sx={{ mb: 3 }}
        >
          Orders
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  background: "#f9fafb",
                }}
              >
                {[
                  "Customer",
                  "Email",
                  "Address",
                  "Total",
                  "Status",
                  "Actions",
                ].map((header) => (
                  <TableCell
                    key={header}
                    sx={{
                      fontWeight: 600,
                      color: "#374151",
                    }}
                  >
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow
                  key={order.id}
                  hover
                  sx={{
                    transition: "0.2s",
                    "&:hover": {
                      background: "#f8fafc",
                    },
                  }}
                >
                  <TableCell>{order.name}</TableCell>
                  <TableCell>{order.email}</TableCell>
                  <TableCell>{order.address}</TableCell>

                  <TableCell sx={{ fontWeight: 600 }}>
                    GH₵ {order.totalAmount}
                  </TableCell>

                  <TableCell>
                    <Select
                      size="small"
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      sx={{
                        borderRadius: 2,
                        fontWeight: 500,
                        background: "#fff",
                        minWidth: 120,
                      }}
                    >
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Shipped">Shipped</MenuItem>
                      <MenuItem value="Delivered">Delivered</MenuItem>
                    </Select>
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleViewDetails(order)}
                        sx={{
                          borderRadius: 2,
                          textTransform: "none",
                          background:
                            "linear-gradient(135deg,#667eea,#764ba2)",
                          boxShadow: "none",
                        }}
                      >
                        View
                      </Button>

                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        onClick={() => handleDelete(order.id)}
                        sx={{
                          borderRadius: 2,
                          textTransform: "none",
                        }}
                      >
                        Delete
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* News */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 4,
          mb: 5,
          background: "white",
          boxShadow: "0 12px 40px rgba(0,0,0,0.05)",
        }}
      >
        <Typography variant="h6" fontWeight="600" mb={2}>
          Post News
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Write announcement..."
          value={newsMessage}
          onChange={(e) => setNewsMessage(e.target.value)}
          sx={{
            mb: 2,
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
            },
          }}
        />

        {newsError && (
          <Typography color="error">{newsError}</Typography>
        )}
        {newsSuccess && (
          <Typography color="success.main">
            {newsSuccess}
          </Typography>
        )}

        <Button
          variant="contained"
          onClick={handlePostNews}
          sx={{
            mt: 2,
            px: 4,
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 600,
            background:
              "linear-gradient(135deg,#ff416c,#ff4b2b)",
            boxShadow: "none",
          }}
        >
          Post News
        </Button>
      </Paper>

      {/* Product Management */}
      <AdminProductManagement />
    </Container>

    {/* Order Details Dialog */}
    <Dialog
      open={openDialog}
      onClose={handleCloseDialog}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 600 }}>
        Order Details
      </DialogTitle>

      <DialogContent dividers>
        {selectedOrder && (
          <>
            <Typography fontWeight="600" mb={1}>
              Customer Info
            </Typography>

            <List dense>
              <ListItem>
                <ListItemText
                  primary="Name"
                  secondary={selectedOrder.name}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Email"
                  secondary={selectedOrder.email}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Phone"
                  secondary={selectedOrder.phone}
                />
              </ListItem>
              <ListItem>
                <ListItemText
                  primary="Address"
                  secondary={selectedOrder.address}
                />
              </ListItem>
            </List>

            <Typography fontWeight="600" mt={2}>
              Order Items
            </Typography>

            <List dense>
              {selectedOrder.cartItems.map((item, idx) => (
                <ListItem key={idx}>
                  <ListItemText
                    primary={`${item.name} x${item.quantity}`}
                    secondary={`GH₵ ${
                      item.price * item.quantity
                    }`}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button
          onClick={handleCloseDialog}
          variant="contained"
          sx={{
            borderRadius: 3,
            textTransform: "none",
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  </Box>
);
};
export default AdminPage;
