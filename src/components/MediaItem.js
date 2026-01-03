import React from 'react';
import './MediaItem.css';

function MediaItem({
  type,
  src,
  alt,
  title,
  onClick,
  whatsappNumber,
  whatsappMessage
}) {
  const isClickable = !!onClick;

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage || 'Hola, estoy interesado en este anuncio'
      )}`
    : null;

  return (
    <div
      className={`media-item ${isClickable ? 'clickable' : ''}`}
      onClick={isClickable ? onClick : null}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      {type === 'image' && (
        <img src={src} alt={alt} className="media-thumbnail" />
      )}

      {type === 'video' && (
        <iframe
          className="media-thumbnail"
          src={src}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      )}

      {title && <p className="media-title">{title}</p>}

      {whatsappNumber && (
        <a
          href={whatsappLink}
          className="whatsapp-button"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          💬 WhatsApp
        </a>
      )}
    </div>
  );
}

export default MediaItem;
