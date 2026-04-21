import { Box, Typography, Select, MenuItem, FormControl } from "@mui/material";
import { Link as RouterLink } from "react-router";
import type { Client_IGDBGame } from "~/types";


interface GameGridProps {
  games: Client_IGDBGame[];
}

export default function GameGrid({ games}: GameGridProps) {

  return (
    <Box sx={{ width: '100%' }}>
      
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
          gap: 2,
        }}
      >
        {games.map((game) => (
          <Box
            key={game.id}
            component={RouterLink}
            to={`/games/${game.id}`}
            sx={{
              display: 'block',
              position: 'relative',
              width: '100%',
              paddingTop: '133%', // 3:4 aspect ratio
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: 3,
              '&:hover .hover-overlay': {
                opacity: 1,
              },
            }}
          >
            <Box
              component="img"
              src={game.cover?.url || "https://via.placeholder.com/300x400"}
              alt={game.name}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.3s ease',
              }}
            />

            <Box
              className="hover-overlay"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                opacity: 0,
                transition: 'opacity 0.2s ease-in-out',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 2,
                textAlign: 'center',
                overflow: 'hidden',
              }}
            >
              <Typography 
                variant="subtitle1"
                sx={{ 
                  color: 'white', 
                  fontWeight: 'bold', 
                  textShadow: '0px 2px 4px rgba(0,0,0,0.8)',
                  
                }}
              >
                {game.name}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}