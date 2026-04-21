import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { fetchClient } from "../api/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetchClient("/mydb/users/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const token = response.token;
      const user = response.user;

      login(token, user);

      navigate("/");
    } catch (err: any) {
      alert(err.message || "Login failed. Please check your credentials.");
      setError(err.response?.data?.error || "Failed to connect to server");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        component="form"
        onSubmit={handleLogin}
        sx={{ mt: 8, display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          Log In
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" size="large">
          Sign In
        </Button>
      </Box>
    </Container>
  );
}
