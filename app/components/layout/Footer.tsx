import { Box, Container, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        mt: "auto",
        borderTop: "1px solid #2d3748",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="body1"
          align="center"
          color="text.primary"
          gutterBottom
          sx={{ fontWeight: "medium" }}
        >
          VAJ 2026S Project - Game Library and Review Platform
        </Typography>

        <Typography variant="body2" align="center" color="text.secondary">
          {"Built by "}
          <Link color="inherit" href="#">
            URB0296
          </Link>
          {" & "}
          <Link color="inherit" href="#">
            JAN0949
          </Link>{" "}
          {new Date().getFullYear()}
          {"."}
        </Typography>
      </Container>
    </Box>
  );
}
