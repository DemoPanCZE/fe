import { useLoaderData, useRevalidator } from "react-router";
import { Container, Grid, Typography, Divider, Box } from "@mui/material";
import LibraryStatusModal from "../components/games/LibraryStatusModal";
import ReviewModal from "../components/reviews/ReviewModal";
import ReviewList from "~/components/reviews/ReviewList";
import GameHeader from "../components/games/GameHeader";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Button } from "@mui/material";

export async function clientLoader({ params }) {
  const igdbId = params.id;

  const gameRes = await fetch(`http://localhost:3000/api/igdb/games/${igdbId}`);
  if (!gameRes.ok)
    throw new Response("Failed to load game", { status: gameRes.status });
  const game = await gameRes.json();
  console.log("Fetched game from IGDB:", game);

  let reviews = [];
  let localGameId: string | null = null;
  let isGameInLibrary = false;
  let currentLibraryStatus = "Planning to play";

  try {
    const localGameRes = await fetch(
      `http://localhost:3000/api/mydb/games?igdbId=${igdbId}`,
    );

    if (localGameRes.ok) {
      const localGames = await localGameRes.json();

      if (localGames.length > 0) {
        localGameId = localGames[0].id;

        const reviewsRes = await fetch(
          `http://localhost:3000/api/mydb/reviews?gameId=${localGameId}`,
        );
        if (reviewsRes.ok) {
          reviews = await reviewsRes.json();
        }


        const savedUser = localStorage.getItem("user_data");
        if (savedUser) {
          const user = JSON.parse(savedUser);

          const libraryRes = await fetch(
            `http://localhost:3000/api/mydb/library/${user.id}`,
          );

          if (libraryRes.ok) {
            const library = await libraryRes.json();

            const libraryEntry = library.find(
              (entry) => entry.gameId === localGameId,
            );

            if (libraryEntry) {
              isGameInLibrary = true;
              currentLibraryStatus = libraryEntry.status;
            }
          }
        }
      }
    }
  } catch (error) {
    console.error("Local backend offline or error:", error);
  }

  return { game, reviews, localGameId, isGameInLibrary, currentLibraryStatus };
}

export function HydrateFallback() {
  return <div>Loading game data...</div>;
}

export default function GameDetailPage() {
  const loaderData = useLoaderData();
  const { isAuthenticated } = useAuth();

  const [isLibraryModalOpen, setLibraryModalOpen] = useState(false);
  const [isReviewModalOpen, setReviewModalOpen] = useState(false);

  const [currentReviews, setCurrentReviews] = useState(loaderData.reviews);

  const [isGameInLibrary, setIsGameInLibrary] = useState(
    loaderData.isGameInLibrary,
  );
  const [currentLibraryStatus, setCurrentLibraryStatus] = useState(
    loaderData.currentLibraryStatus,
  );

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <GameHeader game={loaderData.game} />

      <Box sx={{ mt: 2, mb: 4 }}>
        {isAuthenticated ? (
          <Button
            variant={isGameInLibrary ? "outlined" : "contained"}
            color="primary"
            onClick={() => setLibraryModalOpen(true)}
          >
            {isGameInLibrary
              ? `Status: ${currentLibraryStatus}`
              : "+ Add to Library"}
          </Button>
        ) : (
          <Button variant="outlined" disabled>
            Log in to add this game
          </Button>
        )}
      </Box>

      <hr style={{ margin: "2rem 0" }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h5">User Reviews</Typography>

        {isAuthenticated && isGameInLibrary && (
          <Button
            variant="contained"
            color="secondary"
            onClick={() => setReviewModalOpen(true)}
          >
            Write a Review
          </Button>
        )}
        {isAuthenticated && !isGameInLibrary && (
          <Typography variant="body2" color="text.secondary">
            Add to library to review.
          </Typography>
        )}
      </Box>

      <ReviewList reviews={currentReviews} />

      <LibraryStatusModal
        open={isLibraryModalOpen}
        onClose={() => setLibraryModalOpen(false)}
        igdbId={loaderData.game.id}
        gameId={loaderData.localGameId}
        gameName={loaderData.game.name}
        initialStatus={isGameInLibrary ? currentLibraryStatus : undefined}
        onStatusChange={(newStatus) => {
          setCurrentLibraryStatus(newStatus);
          setIsGameInLibrary(true);
          setLibraryModalOpen(false);
        }}
      />

      <ReviewModal
        open={isReviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        gameId={loaderData.localGameId}
        onReviewAdded={(newReview) => {
          setCurrentReviews([newReview, ...currentReviews]);
          setReviewModalOpen(false);
        }}
      />
    </div>
  );
}
