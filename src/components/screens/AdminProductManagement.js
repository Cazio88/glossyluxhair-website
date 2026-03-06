import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProductToStore,
  deleteProductFromStore,
} from "../redux/productAction";
import {
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Paper,
  IconButton,
  Grid,
  InputLabel,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { uploadImageToCloudinary } from "../firebase/firebaseUtils";

const AdminProductManagement = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.product);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    soldOut: false,
    image: null,
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddProduct = async () => {
    if (!newProduct.image) {
      alert("Please upload an image for the product.");
      return;
    }

    try {
      const imageUrl = await uploadImageToCloudinary(newProduct.image);

      const productData = {
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        quantity: parseInt(newProduct.quantity),
        soldOut: newProduct.soldOut,
        imageUrl,
      };

      dispatch(addProductToStore(productData));
      setNewProduct({
        name: "",
        price: "",
        quantity: "",
        soldOut: false,
        image: null,
      });
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleDeleteProduct = (productId) => {
    dispatch(deleteProductFromStore(productId));
  };

  const handleImageChange = (e) => {
    setNewProduct({ ...newProduct, image: e.target.files[0] });
  };

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom right, #fafafa, #f3e5f5)",
        minHeight: "100vh",
        p: { xs: 2, sm: 4, md: 6 },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          color: "#6a1b9a",
          mb: 4,
          fontFamily: "'Playfair Display', serif",
          textAlign: "center",
        }}
      >
        Product Management 🛍️
      </Typography>

      {error && <Typography color="error">{error}</Typography>}

      <Paper
  sx={{
    p: 4,
    mb: 5,
    borderRadius: 4,
    boxShadow: 4,
    background: "#fff",
    maxWidth: 800,
    margin: "0 auto",
  }}
>
  <Typography
    variant="h5"
    sx={{
      fontWeight: "bold",
      color: "#6a1b9a",
      mb: 3,
      fontFamily: "'Playfair Display', serif",
    }}
  >
    🛒 Add New Product
  </Typography>

  <Grid container spacing={3}>
    <Grid item xs={12} sm={6}>
      <TextField
        label="Product Name"
        fullWidth
        value={newProduct.name}
        onChange={(e) =>
          setNewProduct({ ...newProduct, name: e.target.value })
        }
        InputLabelProps={{ shrink: true }}
      />
    </Grid>

    <Grid item xs={12} sm={3}>
      <TextField
        label="Price (GH₵)"
        type="number"
        fullWidth
        value={newProduct.price}
        onChange={(e) =>
          setNewProduct({ ...newProduct, price: e.target.value })
        }
        InputLabelProps={{ shrink: true }}
      />
    </Grid>

    <Grid item xs={12} sm={3}>
      <TextField
        label="Quantity"
        type="number"
        fullWidth
        value={newProduct.quantity}
        onChange={(e) =>
          setNewProduct({ ...newProduct, quantity: e.target.value })
        }
        InputLabelProps={{ shrink: true }}
      />
    </Grid>

    <Grid item xs={12}>
      <Box
        sx={{
          border: "2px dashed #ba68c8",
          borderRadius: 2,
          p: 2,
          textAlign: "center",
          cursor: "pointer",
          backgroundColor: "#fce4ec",
          "&:hover": {
            backgroundColor: "#f8bbd0",
          },
        }}
      >
        <label htmlFor="product-image-upload" style={{ cursor: "pointer" }}>
          <Typography sx={{ fontWeight: "500", color: "#6a1b9a" }}>
            📷 Click to upload product image
          </Typography>
        </label>
        <input
          id="product-image-upload"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{ display: "none" }}
        />
        {newProduct.image && (
          <Typography
            variant="body2"
            sx={{ mt: 1, color: "#4a148c", fontStyle: "italic" }}
          >
            {newProduct.image.name}
          </Typography>
        )}
      </Box>
    </Grid>

    <Grid item xs={12} sx={{ textAlign: "center" }}>
      <Button
        variant="contained"
        onClick={handleAddProduct}
        disabled={loading}
        sx={{
          mt: 2,
          px: 5,
          py: 1.5,
          borderRadius: 8,
          fontWeight: "bold",
          fontSize: "1rem",
          background: "linear-gradient(90deg, #ab47bc, #8e24aa)",
          color: "#fff",
          boxShadow: "0 4px 14px rgba(171, 71, 188, 0.3)",
          "&:hover": {
            background: "linear-gradient(90deg, #8e24aa, #6a1b9a)",
          },
        }}
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          "Add Product"
        )}
      </Button>
    </Grid>
  </Grid>
</Paper>


      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 3, color: "#6a1b9a" }}
      >
        Product List
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 4,
                  boxShadow: 2,
                  backgroundColor: "#fff",
                  "&:hover": {
                    boxShadow: 5,
                    transform: "scale(1.02)",
                    transition: "all 0.3s ease",
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                  />
                </Box>
                <Typography variant="h6">{product.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  Price: GH₵ {product.price} | Qty: {product.quantity}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    fontWeight: "bold",
                    color: product.soldOut ? "red" : "green",
                  }}
                >
                  {product.soldOut ? "Sold Out" : "In Stock"}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <IconButton
                    onClick={() => handleDeleteProduct(product.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default AdminProductManagement;
