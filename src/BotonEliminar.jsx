import * as React from 'react';
import Button from '@mui/material/Button';

export default function BotonEliminar({ onEliminar }) {
  return (
    <Button
      color="error"
      variant="outlined"
      onClick={onEliminar}
      size="small"
    >
      Eliminar
    </Button>
  );
}
