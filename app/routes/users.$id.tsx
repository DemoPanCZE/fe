import { Link as RouterLink, useLoaderData } from "react-router";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Divider,
  Chip,
  List,
} from "@mui/material";
import GameGrid from "~/components/games/GameGrid";

export async function loader({ params }) {
  const userId = params.id;

  const [userRes, libraryRes, reviewsRes] = await Promise.all([
    fetch(`http://localhost:3000/api/mydb/users/${userId}`),
    fetch(`http://localhost:3000/api/mydb/library/${userId}`),
    fetch(`http://localhost:3000/api/mydb/reviews?authorId=${userId}`),
  ]);

  if (!userRes.ok) {
    throw new Response("User not found", { status: 404 });
  }

  const user = await userRes.json();
  const library = libraryRes.ok ? await libraryRes.json() : [];
  const reviews = reviewsRes.ok ? await reviewsRes.json() : [];

  return { user, library, reviews };
}

export default function UserProfilePage() {
  const { user, library, reviews } = useLoaderData();

  const getStatusCount = (statusName: string) => {
    return library.filter((entry: any) => entry.status === statusName).length;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
        
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card elevation={2} sx={{ textAlign: "center", p: 3 }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                margin: "0 auto",
                mb: 2,
                bgcolor: "primary.main",
                fontSize: "3rem",
              }}
            >
              {user.username.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              {user.username}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Member
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ textAlign: "left" }}>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                gutterBottom
              >
                LIBRARY STATS
              </Typography>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body2">Currently Playing:</Typography>
                <Chip
                  label={getStatusCount("Currently playing")}
                  size="small"
                />
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body2">Completed:</Typography>
                <Chip label={getStatusCount("Completed")} size="small" />
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body2">Planning to Play:</Typography>
                <Chip label={getStatusCount("Planning to play")} size="small" />
              </Box>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Recent Reviews
            </Typography>
            <Divider sx={{ mb: 2 }} />

            {reviews.length === 0 ? (
              <Typography color="text.secondary">
                This user hasn't written any reviews yet.
              </Typography>
            ) : (
              <List>
                {reviews.slice(0, 3).map((review: any) => (
                  <Card key={review.id} sx={{ mb: 2 }} variant="outlined">
                    <CardContent>
                      <Typography variant="h6" color="primary">
                        {review.game?.name || "Unknown Game"}
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        color="text.secondary"
                        gutterBottom
                      >
                        Rating: {review.score / 20} / 5
                      </Typography>
                      <Typography variant="body2">
                        {review.body || "No written text."}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </List>
            )}
          </Box>

          <Box>
            <GameGrid
              games={library.map((entry: any) => entry.game)}
            />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
