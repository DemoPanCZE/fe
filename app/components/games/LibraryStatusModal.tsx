import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from "@mui/material";
import { fetchClient } from "../../api/client";

interface LibraryStatusModalProps {
  open: boolean;
  onClose: () => void;
  igdbId: number;
  gameId?: number;
  gameName: string;
  initialStatus?: string;
  onStatusChange?: (newStatus: string) => void;
}

export default function LibraryStatusModal({
  open,
  onClose,
  igdbId,
  gameId,
  gameName,
  initialStatus,
  onStatusChange,
}: LibraryStatusModalProps) {
  const [status, setStatus] = useState(initialStatus || "Planning to play");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (initialStatus) {
        await fetchClient(`/mydb/library/${gameId}`, {
          method: "PATCH",
          body: JSON.stringify({ status }),
        });
      } else {
        await fetchClient("/mydb/library/add", {
          method: "POST",
          body: JSON.stringify({ igdbId, name: gameName, status }),
        });
      }
      if (onStatusChange) {
        onStatusChange(status);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to update library.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>Library Status</DialogTitle>
        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <FormControl fullWidth sx={{ mt: 1 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={status}
              label="Status"
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="Planning to play">Planning to play</MenuItem>
              <MenuItem value="Currently playing">Currently playing</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Dropped">Dropped</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save Status"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
