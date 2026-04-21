import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Menu,
  MenuItem,
  Divider,
  InputBase,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link as RouterLink, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";


export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/games?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    setAnchorEl(null);
    logout();
    navigate("/");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ bgcolor: "#15181e", borderBottom: "1px solid #2d3748" }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{ display: "flex", justifyContent: "space-between" }}
        >
          <Typography
            variant="h5"
            component={RouterLink}
            to="/"
            sx={{ color: "white", textDecoration: "none" }}
          >
            GameBase
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Typography
              component={RouterLink}
              to="/games"
              sx={{
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
                "&:hover": { color: "primary.light" },
              }}
            >
              Games
            </Typography>

            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: "flex",
                alignItems: "center",
                bgcolor: "#20242d",
                borderRadius: 1,
                px: 2,
                py: 0.5,
                width: "250px",
              }}
            >
              <InputBase
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ color: "white", ml: 1, flex: 1 }}
              />
              <IconButton
                type="submit"
                size="small"
                sx={{ color: "gray", p: 0 }}
              >
                <SearchIcon />
              </IconButton>
            </Box>


            {isAuthenticated && user ? (
              <>
                <Button
                  onClick={(e) => setAnchorEl(e.currentTarget)}
                  endIcon={<KeyboardArrowDownIcon />}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontWeight: "bold",
                    fontSize: "1rem",
                  }}
                >
                  {user.username}
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={() => setAnchorEl(null)}
                  sx={{ mt: 1 }}
                >
                  <MenuItem
                    onClick={() => setAnchorEl(null)}
                    component={RouterLink}
                    to={`/users/${user.id}`}
                  >
                    Profile
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  component={RouterLink}
                  to="/login"
                  sx={{ color: "white", textTransform: "none" }}
                >
                  Sign In
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  color="primary"
                  size="small"
                  sx={{ textTransform: "none" }}
                >
                  Create Account
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
