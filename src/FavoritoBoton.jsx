import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

export default function FavoritoBoton({ favorito, onClick }) {
  return (
    <IconButton
      onClick={onClick}
      color={favorito ? 'warning' : 'default'}
      size="small"
      aria-label={favorito ? 'Eliminar de favoritos' : 'Marcar como favorito'}
      sx={{
        transition: 'transform 0.2s',
        '&:active': { transform: 'scale(1.3)' },
        '&:hover': { bgcolor: favorito ? 'rgba(255,152,0,0.1)' : 'rgba(0,0,0,0.04)' },
      }}
    >
      {favorito ? <StarIcon /> : <StarBorderIcon />}
    </IconButton>
  );
}
