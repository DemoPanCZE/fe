import { Box, FormControl, MenuItem, Pagination, Select } from "@mui/material";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useLoaderData, Link, useSearchParams } from "react-router";
import GameGrid from "~/components/games/GameGrid";
import type { Client_IGDBGame } from "~/types";

export async function loader({ request }: { request: Request }) {

  const url = new URL(request.url);

  const searchQuery = url.searchParams.get("search");
  const sortQuery = url.searchParams.get("sort") || "popularity";
  const pageQuery = url.searchParams.get("page") || "1";

  let fetchUrl = "http://localhost:3000/api/igdb/games";

  const queryParams = new URLSearchParams();

  if (searchQuery) {
    queryParams.append("search", searchQuery);
  }
  queryParams.append("sort", sortQuery);
  queryParams.append("page", pageQuery);

  const response = await fetch(`${fetchUrl}?${queryParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch games from the backend");
  }

  const games: Client_IGDBGame[] = await response.json();
  return { games, searchQuery, sortQuery, pageQuery };
}

export default function GamesListPage() {
const { games, searchQuery, sortQuery, pageQuery } = useLoaderData();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(pageQuery, 10);

 const handleSortChange = (event: any) => {
    setSearchParams((prevParams) => {
      prevParams.set("sort", event.target.value);
      prevParams.set("page", "1"); 
      return prevParams;
    });
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setSearchParams((prevParams) => {
      prevParams.set("page", value.toString()); 
      return prevParams;
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const gridTitle = searchQuery 
    ? `Search Results for "${searchQuery}"` 
    : "Browse Games";

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="body1" color="text.secondary" fontWeight="bold">
          Browse Games
        </Typography>

        <FormControl size="small" variant="standard" sx={{ minWidth: 120 }}>
          <Select
            value={sortQuery} // Binds the dropdown to the URL state
            onChange={handleSortChange}
            disableUnderline
            sx={{ color: 'primary.main', fontWeight: 'bold', fontSize: '0.875rem' }}
          >
            <MenuItem value="popularity">Popularity</MenuItem>
            <MenuItem value="rating">Highest Rated</MenuItem>
            <MenuItem value="release_date">Release Date</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {games.length === 0 ? (
        <Typography variant="h5" color="text.secondary" textAlign="center" sx={{ mt: 10 }}>
          No games found.
        </Typography>
      ) : (
        <>
        <GameGrid games={games}
        />
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Pagination 
              count={10} 
              page={currentPage} 
              onChange={handlePageChange} 
              color="primary" 
              size="large" 
            />
          </Box>
        </>


      )}

    </Container>
  );
}