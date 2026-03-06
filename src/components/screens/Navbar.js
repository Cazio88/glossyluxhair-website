import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useMediaQuery,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Badge,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useTheme } from '@mui/material/styles';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../firebase/auth';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart?.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = async () => {
    await logoutUser(dispatch);
    navigate("/login");
  };

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    {
      label: 'Admin',
      to: '/admin',
      icon: <AdminPanelSettingsIcon fontSize="small" sx={{ mr: 1 }} />,
    },
    { label: 'Register', to: '/register' },
    user
      ? {
          label: 'Logout',
          icon: <LogoutIcon fontSize="small" sx={{ mr: 1 }} />,
          action: handleLogout,
        }
      : {
          label: 'Login',
          to: '/login',
          icon: <LoginIcon fontSize="small" sx={{ mr: 1 }} />,
        },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: "blur(10px)",
        background: "linear-gradient(90deg,#ffffff,#fff7fa)",
        borderBottom: "1px solid #f1d5df",
        color: "#333",
        py: 1.2,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', maxWidth: "1400px", width: "100%", mx: "auto" }}>

        {/* Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          <Box
            component="img"
            src="images/logoo.png"
            alt="GraceBee Logo"
            sx={{
              width: 42,
              height: 42,
              mr: 1.5,
              borderRadius: "50%",
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
            }}
          />

          <Typography
            variant="h6"
            sx={{
              color: "#b14b6d",
              fontWeight: 700,
              fontFamily: "'Playfair Display', serif",
              letterSpacing: "1px",
              fontSize: "1.6rem",
            }}
          >
            GLOSSYLUXHAIR
          </Typography>
        </Box>

        {/* Desktop */}
        {!isMobile ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>

            {navItems.map((item) =>
              item.action ? (
                <Button
                  key={item.label}
                  onClick={item.action}
                  startIcon={item.icon}
                  sx={{
                    color: "#444",
                    fontWeight: 600,
                    fontSize: ".95rem",
                    textTransform: "none",
                    px: 2,
                    py: .8,
                    borderRadius: "20px",
                    transition: "all .25s ease",
                    '&:hover': {
                      color: "#b14b6d",
                      background: "#fde6ee",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ) : (
                <Button
                  key={item.label}
                  component={Link}
                  to={item.to}
                  startIcon={item.icon}
                  sx={{
                    color: "#444",
                    fontWeight: 600,
                    fontSize: ".95rem",
                    textTransform: "none",
                    px: 2,
                    py: .8,
                    borderRadius: "20px",
                    transition: "all .25s ease",
                    '&:hover': {
                      color: "#b14b6d",
                      background: "#fde6ee",
                    },
                  }}
                >
                  {item.label}
                </Button>
              )
            )}

            {/* Cart */}
            <IconButton
              component={Link}
              to="/cart"
              sx={{
                color: "#b14b6d",
                ml: 1,
                transition: ".3s",
                '&:hover': {
                  background: "#fde6ee",
                }
              }}
            >
              <Badge
                badgeContent={cartItems.length}
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: "#b14b6d",
                    color: "#fff",
                    fontWeight: "bold",
                  }
                }}
              >
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

          </Box>
        ) : (
          <>
            <IconButton
              edge="end"
              aria-label="menu"
              onClick={handleMenuOpen}
            >
              <MenuIcon sx={{ color: "#b14b6d" }} />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  borderRadius: 3,
                  mt: 1.5,
                  minWidth: 200,
                  boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
                }
              }}
            >
              {navItems.map((item, i) => (
                <Box key={item.label}>
                  <MenuItem
                    onClick={() => {
                      handleMenuClose();
                      item.action ? item.action() : navigate(item.to);
                    }}
                    sx={{
                      fontWeight: 500,
                      py: 1.2,
                      '&:hover': {
                        color: "#b14b6d",
                        backgroundColor: "#fde6ee",
                      },
                    }}
                  >
                    {item.icon}
                    {item.label}
                  </MenuItem>

                  {i !== navItems.length - 1 && <Divider />}
                </Box>
              ))}

              <Divider />

              <MenuItem
                component={Link}
                to="/cart"
                onClick={handleMenuClose}
                sx={{
                  fontWeight: 500,
                  py: 1.2,
                  '&:hover': {
                    color: "#b14b6d",
                    backgroundColor: "#fde6ee",
                  },
                }}
              >
                <ShoppingCartIcon fontSize="small" sx={{ mr: 1 }} />
                Cart ({cartItems.length})
              </MenuItem>
            </Menu>
          </>
        )}

      </Toolbar>
    </AppBar>
  );
};

export default Navbar;