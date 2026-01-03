import React from 'react';
import MediaItem from './MediaItem'; // Reutilizamos MediaItem
import Lightbox from './Lightbox'; // Para usar el lightbox dentro de la subgalería
import './SubGallery.css'; // Nuevo CSS para SubGallery

// Asegúrate de que SubGallery recibe todas estas props
function SubGallery({ collection, onClose, openLightbox, closeLightbox, navigateLightbox, lightboxOpen, currentImage }) {
  if (!collection) return null; // No renderizar si no hay colección

  // Filtra solo las imágenes de la colección actual para la navegación del Lightbox
  const subGalleryImages = collection.subItems.filter(item => item.type === 'image');

  // Función de navegación específica para esta sub-galería
  const handleSubGalleryNavigate = (direction) => {
    navigateLightbox(direction, subGalleryImages);
  };

  return (
    <div className="sub-gallery-container">
      <button className="back-button" onClick={onClose}>← selecciona otra lechera</button>
      <h2>{collection.title}</h2>
      <p>{collection.description}</p>
      <div className="media-grid"> {/* Reutilizamos la clase de CSS de MediaGrid */}
        {collection.subItems.map(item => (
          <MediaItem
            key={item.id}
            type={item.type}
            src={item.src}
            alt={item.alt}
            title={item.title}
            // El Lightbox solo se abre para imágenes dentro de esta sub-galería
            onClick={item.type === 'image' ? () => openLightbox(item.fullSrc) : null}
          />
        ))}
      </div>
      {/* Lightbox para las imágenes DENTRO de la subgalería */}
      {lightboxOpen && (
        <Lightbox
          imageSrc={currentImage}
          onClose={closeLightbox}
          onNavigate={handleSubGalleryNavigate} // Usamos la navegación específica para esta subgalería
        />
      )}
    </div>
  );
}

export default SubGallery;