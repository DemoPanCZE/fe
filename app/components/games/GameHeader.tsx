import { Grid, Card, CardMedia, Typography, Box, Chip } from "@mui/material";
import type { Client_IGDBGameDetails } from "~/types";

interface GameHeaderProps {
  game: Client_IGDBGameDetails;
}

// TODO prekopat cele
export default function GameHeader({ game }: GameHeaderProps) {
  return (
    <Grid container spacing={4} alignItems="flex-start">
      <Grid item xs={12} md={4}>
        <Card elevation={3}>
          <CardMedia
            component="img"
            image={game.coverUrl }
            alt={`${game.name} cover`}
            sx={{ width: "20%", height: "auto" }}
          />
        </Card>
      </Grid>

      <Grid item xs={12} md={8}>
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          {game.name}
        </Typography>

        <Box sx={{ mb: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
          {game.genres?.map((genre) => (
            <Chip key={genre} label={genre} size="small" />
          ))}
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle1" color="text.secondary">
            <strong>Release Date:</strong>{" "}
            {game.first_release_date || "Unknown"}
          </Typography>
        </Box>

        <Typography variant="body1" paragraph>
          {game.summary || "No description available for this game."}
        </Typography>
      </Grid>
    </Grid>
  );
}
