import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Rating,
  Box,
  Typography,
  Alert,
} from "@mui/material";
import { fetchClient } from "../../api/client";

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  gameId: number;
  onReviewAdded: (newReview: any) => void;
}

export default function ReviewModal({
  open,
  onClose,
  gameId,
  onReviewAdded,
}: ReviewModalProps) {
  const [score, setScore] = useState<number | null>(0);
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const createdReview = await fetchClient("/mydb/reviews", {
        method: "POST",
        body: JSON.stringify({ gameId, score: (score || 0) * 20, body }),
      });
      const fullReview = await fetchClient(`/mydb/reviews/${createdReview.id}`);
      onReviewAdded(fullReview);
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to post review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Write a Review</DialogTitle>
        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Typography sx={{ mr: 2 }}>Rating:</Typography>
            <Rating
              value={score}
              onChange={(_, newVal) => setScore(newVal)}
              precision={0.5}
              size="large"
            />
          </Box>

          <TextField
            fullWidth
            label="Your Review"
            multiline
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            Post Review
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
