import React from 'react';
import './Lightbox.css';

function Lightbox({ imageSrc, onClose, onNavigate }) {
  // useEffect para añadir y quitar el event listener para las teclas de navegación
  const handleKeyDown = React.useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowLeft') {
      onNavigate(-1); // Navegar a la izquierda
    } else if (e.key === 'ArrowRight') {
      onNavigate(1); // Navegar a la derecha
    }
  }, [onClose, onNavigate]); // Dependencias del callback

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]); // Dependencia del useEffect

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}> {/* Evita que el clic en la imagen cierre el lightbox */}
        <button className="lightbox-close" onClick={onClose}>&times;</button>
        <button className="lightbox-nav-left" onClick={() => onNavigate(-1)}>&lt;</button>
        <img src={imageSrc} alt="Imagen en galería" className="lightbox-image" />
        <button className="lightbox-nav-right" onClick={() => onNavigate(1)}>&gt;</button>
      </div>
    </div>
  );
}

export default Lightbox;