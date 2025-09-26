import './App.css';
import * as React from 'react';
import AlertaAñadir from './AlertaAñadir';
import AlertaEditar from './AlertaEditar';
import AlertaEliminar from './AlertaEliminar';
import BotonEliminar from './BotonEliminar';
import FavoritoBoton from './FavoritoBoton';
import IconButton from '@mui/material/IconButton';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

export default function App() {
  const [albumes, setAlbumes] = React.useState([
    { id: 1, nombre: 'Vacaciones', fotos: [] },
    { id: 2, nombre: 'Favoritos', fotos: [] } // Álbum permanente
  ]);
  const [albumActualId, setAlbumActualId] = React.useState(1);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [menuAlbumId, setMenuAlbumId] = React.useState(null);

  // Menú 3 puntos
  const handleMenuOpen = (event, albumId) => {
    setAnchorEl(event.currentTarget);
    setMenuAlbumId(albumId);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuAlbumId(null);
  };

  // CRUD álbumes
  const agregarAlbum = (nombre) => {
    const nuevo = { id: Date.now(), nombre, fotos: [] };
    setAlbumes([...albumes, nuevo]);
  };
  const editarAlbum = (albumId) => {
    const album = albumes.find(a => a.id === albumId);
    const nuevoNombre = prompt('Nuevo nombre del álbum:', album.nombre);
    if (!nuevoNombre) return;
    setAlbumes(albumes.map(a =>
      a.id === albumId ? { ...a, nombre: nuevoNombre } : a
    ));
  };
  const eliminarAlbum = (albumId) => {
    if (albumId === 2) return; // Favoritos no se elimina
    setAlbumes(albumes.filter(a => a.id !== albumId));
  };

  // CRUD fotos
  const agregarFoto = (foto) => {
    setAlbumes(prev => prev.map(a =>
      a.id === albumActualId ? { ...a, fotos: [...a.fotos, foto] } : a
    ));
  };
  const editarFoto = (fotoId, cambios) => {
    setAlbumes(prevAlbumes => prevAlbumes.map(album => ({
      ...album,
      fotos: album.fotos.map(f =>
        f.id === fotoId ? { ...f, ...cambios } : f
      )
    })));
  };
  const eliminarFoto = (fotoId) => {
    setAlbumes(prev => prev.map(a => ({
      ...a,
      fotos: a.fotos.filter(f => f.id !== fotoId)
    })));
  };

const toggleFavorito = (fotoId) => {
  setAlbumes(prevAlbumes => {
    // 1️⃣ Cambiar favorito en todos los álbumes
    const nuevosAlbumes = prevAlbumes.map(album => ({
      ...album,
      fotos: album.fotos.map(f => 
        f.id === fotoId ? { ...f, favorito: !f.favorito } : f
      )
    }));

    // 2️⃣ Reconstruir álbum Favoritos
    return nuevosAlbumes.map(album => {
      if (album.id === 2) {
        const favoritas = nuevosAlbumes
          .filter(a => a.id !== 2) // todos los álbumes menos Favoritos
          .flatMap(a => a.fotos)
          .filter(f => f.favorito); // solo fotos con favorito = true
        return { ...album, fotos: favoritas };
      }
      return album;
    });
  });
};

  const albumActual = albumes.find(a => a.id === albumActualId);

  return (
    <div id="app-container">
      <div className="header">
        <h1>Mi Galería</h1>
        <AlertaAñadir albumId={albumActualId} onAgregarFoto={agregarFoto} onAgregarAlbum={agregarAlbum}/>
      </div>

      <div className="album-selector">
        {albumes.map(album => (
          <div key={album.id} className="album-item">
            <h3 onClick={() => setAlbumActualId(album.id)}>{album.nombre}</h3>
            {album.id !== 2 && (
              <>
                <IconButton size="small" onClick={(e) => handleMenuOpen(e, album.id)}>
                  <MoreVertIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={menuAlbumId === album.id && Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={() => { editarAlbum(album.id); handleMenuClose(); }}>Editar</MenuItem>
                  <MenuItem onClick={() => { eliminarAlbum(album.id); handleMenuClose(); }}>Eliminar</MenuItem>
                </Menu>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="galeria">
        {albumActual?.fotos.map(foto => (
          <div key={foto.id} className="foto-card">
            <img src={foto.url} alt={foto.titulo} />
            <div className="foto-info">
              <h3>{foto.titulo}</h3>
              <p>{foto.descripcion}</p>
              <div className="foto-botones">
                <FavoritoBoton favorito={foto.favorito} onClick={() => toggleFavorito(foto.id)}/>
                <AlertaEditar foto={foto} onEditar={editarFoto}/>
                <AlertaEliminar onEliminar={() => eliminarFoto(foto.id)}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
