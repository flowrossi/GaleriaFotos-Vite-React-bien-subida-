import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function AlertaAñadir({ onAgregarFoto, onAgregarAlbum }) {
  const [open, setOpen] = React.useState(false);
  const [titulo, setTitulo] = React.useState('');
  const [descripcion, setDescripcion] = React.useState('');
  const [url, setUrl] = React.useState('');
  const [error, setError] = React.useState('');

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setError('');
    setTitulo('');
    setDescripcion('');
    setUrl('');
  };

  const handleGuardarFoto = () => {
    if (!titulo || !url) {
      setError('Título y URL/Archivo son obligatorios');
      return;
    }

    onAgregarFoto({
      id: Date.now(),
      titulo,
      descripcion,
      url,
      favorito: false
    });

    handleClose();
  };

  const handleAgregarAlbum = () => {
    const nombre = prompt("Nombre del nuevo álbum:");
    if (nombre) onAgregarAlbum(nombre);
  };

  return (
    <>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          Añadir Foto
        </Button>
        <Button variant="contained" color="secondary" onClick={handleAgregarAlbum}>
          Nuevo Álbum
        </Button>
      </div>

      <Dialog open={open} TransitionComponent={Transition} keepMounted onClose={handleClose}>
        <DialogTitle>Añadir Foto</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Completa los datos para añadir una foto al álbum.
          </DialogContentText>

          {error && <Alert severity="error" sx={{ mt: 1 }}>{error}</Alert>}

          <TextField label="Título" fullWidth margin="dense" value={titulo} onChange={e => setTitulo(e.target.value)}/>
          <TextField label="Descripción" fullWidth margin="dense" value={descripcion} onChange={e => setDescripcion(e.target.value)}/>
          <TextField label="URL de imagen" fullWidth margin="dense" value={url.startsWith('data:') ? '' : url} onChange={e => setUrl(e.target.value)}/>

          <input type="file" accept="image/*" onChange={e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => setUrl(reader.result);
            reader.readAsDataURL(file);
          }} style={{ marginTop: '8px' }}/>

          {url && <img src={url} alt="previsualización" style={{ width: '100%', marginTop: '10px', borderRadius: '8px' }}/>}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleGuardarFoto} disabled={!titulo || !url}>Guardar</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
