import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
  Paper,
  Rating,
  Box,
} from "@mui/material";

export interface Review {
  id: number;
  author: { username: string; id: number };
  score: number;
  body: string | null;
}

interface ReviewListProps {
  reviews: Review[];
}

export default function ReviewList({ reviews }: ReviewListProps) {
  if (!reviews || reviews.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        No reviews yet. Be the first to review this game!
      </Typography>
    );
  }

  return (
    <List sx={{ width: "100%", mt: 2 }}>
      {reviews.map((review) => (
        <Paper key={review.id} elevation={1} sx={{ mb: 2, p: 2 }}>
          <ListItem alignItems="flex-start" disablePadding>
            <ListItemAvatar>
              <Avatar>{review.author.username.charAt(0).toUpperCase()}</Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 0.5,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    {review.author.username}
                  </Typography>
                  <Rating
                    value={review.score / 20}
                    precision={0.5}
                    readOnly
                    size="small"
                  />
                </Box>
              }
              secondary={
                <Typography variant="body2" color="text.primary" sx={{ mt: 1 }}>
                  {review.body || "No written review provided."}
                </Typography>
              }
            />
          </ListItem>
        </Paper>
      ))}
    </List>
  );
}
