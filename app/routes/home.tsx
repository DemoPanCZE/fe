import ReviewForm from "~/components/reviews/ReviewModal";
import type { Route } from "./+types/home";
import Container from "@mui/material/Container";
import { useLoaderData } from "react-router";
import { Box, Typography, Chip } from "@mui/material";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function clientLoader() {
  const savedUser = localStorage.getItem("user_data");

  if (savedUser) {
    const user = JSON.parse(savedUser);
    const userId = user.id;
    const reviewsResponse = await fetch(
      `http://localhost:3000/api/mydb/reviews?authorId=${userId}`,
    );
    const reviews = await reviewsResponse.json();

    const libraryResponse = await fetch(
      `http://localhost:3000/api/mydb/library/${userId}`,
    );
    const library = await libraryResponse.json();
    return { reviews, library };
  }
}

export default function Home() {
  const { reviews, library } = useLoaderData() as {
    reviews: any[];
    library: any[];
  };

  const getStatusCount = (statusName: string) => {
    return library.filter((entry: any) => entry.status === statusName).length;
  };

  return (
    <Container>
      <h1>My Reviews</h1>

      <Box sx={{ textAlign: "left" }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          LIBRARY STATS
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="body2">Currently Playing:</Typography>
          <Chip label={getStatusCount("Currently playing")} size="small" />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="body2">Completed:</Typography>
          <Chip label={getStatusCount("Completed")} size="small" />
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="body2">Planning to Play:</Typography>
          <Chip label={getStatusCount("Planning to play")} size="small" />
        </Box>
      </Box>
    </Container>
  );
}
