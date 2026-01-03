
import React, { useState } from 'react';
import MediaItem from './MediaItem';
import './MediaGrid.css';
import Lightbox from './Lightbox';
import SubGallery from './SubGallery'; // Importamos el nuevo componente SubGallery

// IMPORTS DE TUS IMÁGENES Y VIDEOS INDIVIDUALES
// Asegúrate de que estas rutas y nombres de archivo coincidan con lo que tienes en src/imagenes/
import foto1 from '../imagenes/vaca lola 1.jpg';
import foto2 from '../imagenes/vaca lola 2.jpg';
import foto3 from '../imagenes/vaca lola 3.jpg';
import foto4 from '../imagenes/vaca lola 4.jpg';
import foto5 from '../imagenes/vaca lola 5.jpg';
import foto6 from '../imagenes/vaca lola 6.jpg';
import foto7 from '../imagenes/vaca lola 7.jpg';
import foto8 from '../imagenes/vaca lola 8.jpg';
import foto9 from '../imagenes/vaca lola 9.jpg';
import foto10 from '../imagenes/vaca lola 10.jpg';
import foto11 from '../imagenes/vaca lola 11.jpg';
import foto12 from '../imagenes/vaca lola 12.jpg';
import foto13 from '../imagenes/vaca lola 13.jpg';
import foto14 from '../imagenes/vaca lola 14.jpg';
import foto15 from '../imagenes/vaca lola 15.jpg';
import foto16 from '../imagenes/vaca lola 16.jpg';
import foto17 from '../imagenes/vaca lola 17.jpg';
import foto18 from '../imagenes/vaca lola 18.jpg';
import foto19 from '../imagenes/vaca lola 19.jpg';
import foto20 from '../imagenes/vaca lola 20.jpg';
import foto21 from '../imagenes/vaca lola 21.jpg';
import foto22 from '../imagenes/vaca lola 22.jpg';
import foto23 from '../imagenes/vaca lola 23.jpg';
import foto24 from '../imagenes/vaca lola 24.jpg';
import foto25 from '../imagenes/vaca lola 25.jpg';
import foto26 from '../imagenes/vaca lola 26.jpg';
import foto27 from '../imagenes/vaca lola 27.jpg';
import foto28 from '../imagenes/vaca lola 28.jpg';
import foto29 from '../imagenes/vaca lola 29.jpg';
import foto30 from '../imagenes/vaca lola 30.jpg';
import foto31 from '../imagenes/vaca lola 31.jpg';
import foto32 from '../imagenes/vaca lola 32.jpg';
import foto33 from '../imagenes/vaca lola 33.jpg';
import foto34 from '../imagenes/vaca lola 34.jpg';
import foto35 from '../imagenes/vaca lola 35.jpg';
import foto36 from '../imagenes/vaca lola 36.jpg';
import foto37 from '../imagenes/vaca lola 37.jpg';
import foto38 from '../imagenes/vaca lola 38.jpg';
import foto39 from '../imagenes/vaca lola 39.jpg';
import foto40 from '../imagenes/vaca lola 40.jpg';
import foto41 from '../imagenes/vaca lola 41.jpg';
import foto42 from '../imagenes/vaca lola 42.jpg';
import foto43 from '../imagenes/vaca lola 43.jpg';
import foto44 from '../imagenes/vaca lola 44.jpg';
import foto45 from '../imagenes/vaca lola 45.jpg';
import foto46 from '../imagenes/vaca lola 46.jpg';
import foto47 from '../imagenes/vaca lola 47.jpg';
import foto48 from '../imagenes/vaca lola 48.jpg';
import foto49 from '../imagenes/vaca lola 49.jpg';
import foto50 from '../imagenes/vaca lola 50.jpg';



// Asegúrate de que los IDs sean únicos en toda la aplicación
function MediaGrid() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null); // Estado para la colección seleccionada

  // Define tus elementos de medios principales
  const mainGalleryItems = [
    {
      id: 1, // ID único para esta colección
      type: 'collection', // Esto indica que es una colección
      src: foto1, // Miniatura para representar la colección en la vista principal
      alt: 'Colección Eli',
      title: 'ELI-VIP-VERIFICADA-51947356451 ',
      description: 'HOLA, es un placer conocerte, mi nombre es ELISA soy una scort educada, con bello rostro y cuerpo sexy que sera tu vicio, disfrutemos juntos un momento de placer y buena compañia, tengo un derrier bien paradito, cintura estrecha, bonitos pechos, movimientos ardientes y un caracter dulce que te cautivara.',
      whatsappNumber: '51947356451', // 👈 SOLO ESTA LÍNEA

      subItems: [ // Aquí van los elementos específicos de esta colección
        { id: 101, type: 'image', src: foto1, fullSrc: foto1, alt: 'Vaca Lola 1', title: 'Eli de espaldas' },
        { id: 102, type: 'image', src: foto2, fullSrc: foto2, alt: 'Vaca Lola 2', title: 'Eli apoyada en la pared' },
        { id: 103, type: 'image', src: foto3, fullSrc: foto3, alt: 'Vaca Lola 3', title: 'Eli de rodillas mirandote' },
        { id: 104, type: 'image', src: foto4, fullSrc: foto4, alt: 'Vaca Lola 4', title: 'Eli mirando tu juguete' },
        { id: 105, type: 'image', src: foto5, fullSrc: foto5, alt: 'Vaca Lola 5', title: 'Eli provocandote' },
        { id: 106, type: 'image', src: foto6, fullSrc: foto6, alt: 'Vaca Lola 6', title: 'Eli en perrito ' },
        { id: 107, type: 'image', src: foto7, fullSrc: foto7, alt: 'Vaca Lola 7', title: 'Eli sacando lenguita' },
        { id: 108, type: 'image', src: foto8, fullSrc: foto8, alt: 'Vaca Lola 8', title: 'Eli atrevida' },
        { id: 109, type: 'image', src: foto9, fullSrc: foto9, alt: 'Vaca Lola 9', title: 'Eli abierta de piernas' },
        { id: 109, type: 'image', src: foto10, fullSrc: foto10, alt: 'Vaca Lola 10', title: 'Eli seduciendo de costado ' },
        // Puedes añadir videos de YouTube directamente aquí, si quieres que estén en esta colección
        { id: 110, type: 'video', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', alt: 'Video Vaca Lola', title: 'proximamente video de Eli' },
      ]
    },
    {
        id: 2, // ID único para esta colección
        type: 'collection',
        src: foto11, // Miniatura para esta segunda colección
        alt: 'Colección Anuncios',
        title: 'lechera Anuncia gratis',
        description: 'Próximos lanzamientos, eventos y noticias importantes de nuestra comunidad.',
        whatsappNumber: '51999999999', // 👈 SOLO ESTA LÍNEA
        subItems: [
          { id: 201, type: 'image', src: foto11, fullSrc: foto11, alt: 'Anuncio 1', title: 'Lechera publica gratis hasta fin de año' },
          { id: 202, type: 'image', src: foto12, fullSrc: foto12, alt: 'Anuncio 2', title: 'Próximas Ofertas Especiales' },
          { id: 203, type: 'image', src: foto13, fullSrc: foto13, alt: 'Anuncio 3', title: 'Evento Ganadero 2026' },
          { id: 204, type: 'image', src: foto14, fullSrc: foto14, alt: 'Anuncio 4', title: 'Concurso de Lecheras' },
          { id: 205, type: 'image', src: foto15, fullSrc: foto15, alt: 'Anuncio 5', title: 'Beneficios para Socios' },
          { id: 206, type: 'image', src: foto16, fullSrc: foto16, alt: 'Anuncio 6', title: 'Nuevos Productos Lácteos' },
          { id: 207, type: 'image', src: foto17, fullSrc: foto17, alt: 'Anuncio 7', title: 'Nuevos Productos Lácteos' },
          { id: 208, type: 'image', src: foto18, fullSrc: foto18, alt: 'Anuncio 8', title: 'Nuevos Productos Lácteos' },
          { id: 209, type: 'image', src: foto19, fullSrc: foto19, alt: 'Anuncio 9', title: 'Nuevos Productos Lácteos' },
          { id: 210, type: 'image', src: foto20, fullSrc: foto20, alt: 'Anuncio 10', title: 'Nuevos Productos Lácteos' },
          // Este es el video original que tenías, puesto en esta colección
          { id: 211, type: 'video', src: 'https://www.youtube.com/embed/OTn72S9B35U', alt: 'Anuncio General', title: 'Próximos Anuncios 2026' }
        ]
    },
    {
        id: 3, // ID único para esta colección
        type: 'collection',
        src: foto11, // Miniatura para esta segunda colección
        alt: 'Colección Anuncios',
        title: 'lechera Anuncia gratis',
        description: 'Próximos lanzamientos, eventos y noticias importantes de nuestra comunidad.',
        whatsappNumber: '51999999999', // 👈 SOLO ESTA LÍNEA
        subItems: [
          { id: 301, type: 'image', src: foto21, fullSrc: foto21, alt: 'Anuncio 1', title: 'Lechera publica gratis hasta fin de año' },
          { id: 302, type: 'image', src: foto22, fullSrc: foto22, alt: 'Anuncio 2', title: 'Próximas Ofertas Especiales' },
          { id: 303, type: 'image', src: foto23, fullSrc: foto23, alt: 'Anuncio 3', title: 'Evento Ganadero 2026' },
          { id: 304, type: 'image', src: foto24, fullSrc: foto24, alt: 'Anuncio 4', title: 'Concurso de Lecheras' },
          { id: 305, type: 'image', src: foto25, fullSrc: foto25, alt: 'Anuncio 5', title: 'Beneficios para Socios' },
          { id: 306, type: 'image', src: foto26, fullSrc: foto26, alt: 'Anuncio 6', title: 'Nuevos Productos Lácteos' },
          { id: 307, type: 'image', src: foto27, fullSrc: foto27, alt: 'Anuncio 7', title: 'Nuevos Productos Lácteos' },
          { id: 308, type: 'image', src: foto28, fullSrc: foto28, alt: 'Anuncio 8', title: 'Nuevos Productos Lácteos' },
          { id: 309, type: 'image', src: foto29, fullSrc: foto29, alt: 'Anuncio 9', title: 'Nuevos Productos Lácteos' },
          { id: 310, type: 'image', src: foto30, fullSrc: foto30, alt: 'Anuncio 10', title: 'Nuevos Productos Lácteos' },
          // Este es el video original que tenías, puesto en esta colección
          { id: 311, type: 'video', src: 'https://www.youtube.com/embed/OTn72S9B35U', alt: 'Anuncio General', title: 'Próximos Anuncios 2026' }
        ]
    },
    {
        id: 4, // ID único para esta colección
        type: 'collection',
        src: foto11, // Miniatura para esta segunda colección
        alt: 'Colección Anuncios',
        title: 'lechera Anuncia gratis',
        description: 'Próximos lanzamientos, eventos y noticias importantes de nuestra comunidad.',
        whatsappNumber: '51999999999', // 👈 SOLO ESTA LÍNEA
        subItems: [
          { id: 401, type: 'image', src: foto31, fullSrc: foto31, alt: 'Anuncio 1', title: 'Lechera publica gratis hasta fin de año' },
          { id: 402, type: 'image', src: foto32, fullSrc: foto32, alt: 'Anuncio 2', title: 'Próximas Ofertas Especiales' },
          { id: 403, type: 'image', src: foto33, fullSrc: foto33, alt: 'Anuncio 3', title: 'Evento Ganadero 2026' },
          { id: 404, type: 'image', src: foto34, fullSrc: foto34, alt: 'Anuncio 4', title: 'Concurso de Lecheras' },
          { id: 405, type: 'image', src: foto35, fullSrc: foto35, alt: 'Anuncio 5', title: 'Beneficios para Socios' },
          { id: 406, type: 'image', src: foto36, fullSrc: foto36, alt: 'Anuncio 6', title: 'Nuevos Productos Lácteos' },
          { id: 407, type: 'image', src: foto37, fullSrc: foto37, alt: 'Anuncio 7', title: 'Nuevos Productos Lácteos' },
          { id: 408, type: 'image', src: foto38, fullSrc: foto38, alt: 'Anuncio 8', title: 'Nuevos Productos Lácteos' },
          { id: 409, type: 'image', src: foto39, fullSrc: foto39, alt: 'Anuncio 9', title: 'Nuevos Productos Lácteos' },
          { id: 410, type: 'image', src: foto40, fullSrc: foto40, alt: 'Anuncio 10', title: 'Nuevos Productos Lácteos' },
          // Este es el video original que tenías, puesto en esta colección
          { id: 411, type: 'video', src: 'https://www.youtube.com/embed/OTn72S9B35U', alt: 'Anuncio General', title: 'Próximos Anuncios 2026' }
        ]
    },
     {
        id: 5, // ID único para esta colección
        type: 'collection',
        src: foto11, // Miniatura para esta segunda colección
        alt: 'Colección Anuncios',
        title: 'lechera Anuncia gratis',
        description: 'Próximos lanzamientos, eventos y noticias importantes de nuestra comunidad.',
        whatsappNumber: '51999999999', // 👈 SOLO ESTA LÍNEA
        subItems: [
          { id: 501, type: 'image', src: foto41, fullSrc: foto41, alt: 'Anuncio 1', title: 'Lechera publica gratis hasta fin de año' },
          { id: 502, type: 'image', src: foto42, fullSrc: foto42, alt: 'Anuncio 2', title: 'Próximas Ofertas Especiales' },
          { id: 503, type: 'image', src: foto43, fullSrc: foto43, alt: 'Anuncio 3', title: 'Evento Ganadero 2026' },
          { id: 504, type: 'image', src: foto44, fullSrc: foto44, alt: 'Anuncio 4', title: 'Concurso de Lecheras' },
          { id: 505, type: 'image', src: foto45, fullSrc: foto45, alt: 'Anuncio 5', title: 'Beneficios para Socios' },
          { id: 506, type: 'image', src: foto46, fullSrc: foto46, alt: 'Anuncio 6', title: 'Nuevos Productos Lácteos' },
          { id: 507, type: 'image', src: foto47, fullSrc: foto47, alt: 'Anuncio 7', title: 'Nuevos Productos Lácteos' },
          { id: 508, type: 'image', src: foto48, fullSrc: foto48, alt: 'Anuncio 8', title: 'Nuevos Productos Lácteos' },
          { id: 509, type: 'image', src: foto49, fullSrc: foto49, alt: 'Anuncio 9', title: 'Nuevos Productos Lácteos' },
          { id: 510, type: 'image', src: foto50, fullSrc: foto50, alt: 'Anuncio 10', title: 'Nuevos Productos Lácteos' },
          // Este es el video original que tenías, puesto en esta colección
          { id: 511, type: 'video', src: 'https://www.youtube.com/embed/OTn72S9B35U', alt: 'Anuncio General', title: 'Próximos Anuncios 2026' }
        ]
    },

    // Si quisieras un elemento que no fuera una colección en la galería principal (por ejemplo, un video suelto),
    // lo pondrías aquí con type: 'video'
  ];

  // Función para abrir el Lightbox (puede ser llamada desde MediaGrid o SubGallery)
  const openLightbox = (imageSrc) => {
    setCurrentImage(imageSrc);
    setLightboxOpen(true);
  };

  // Función para cerrar el Lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentImage(null);
  };

  // Función para navegar en el Lightbox (recibe la lista actual de imágenes para navegar)
  const navigateLightbox = (direction, imageList) => {
    const currentImageIndex = imageList.findIndex(item => item.fullSrc === currentImage);
    if (currentImageIndex === -1) return; // No se encontró la imagen actual

    let nextIndex = currentImageIndex + direction;
    if (nextIndex < 0) {
      nextIndex = imageList.length - 1; // Volver al final
    } else if (nextIndex >= imageList.length) {
      nextIndex = 0; // Volver al principio
    }
    setCurrentImage(imageList[nextIndex].fullSrc);
  };

  // Manejador de clics para los ítems de la galería principal
  const handleMainItemClick = (item) => {
    if (item.type === 'collection') {
      setSelectedCollection(item); // Si es una colección, la seleccionamos para mostrar la sub-galería
    } else if (item.type === 'image') {
      // Si fuera una imagen individual en la galería principal, abriría el lightbox directamente
      // No tenemos imágenes individuales en la galería principal con esta estructura
      openLightbox(item.fullSrc);
    }
  };

  // Función para volver a la galería principal desde una sub-galería
  const closeCollection = () => {
    setSelectedCollection(null); // Resetea la colección seleccionada
  };

  return (
    <section className="media-grid-container">
      {selectedCollection ? (
        // Si hay una colección seleccionada, muestra el componente SubGallery
        <SubGallery
          collection={selectedCollection}
          onClose={closeCollection}
          openLightbox={openLightbox}
          closeLightbox={closeLightbox}
          navigateLightbox={navigateLightbox}
          lightboxOpen={lightboxOpen}
          currentImage={currentImage}
        />
      ) : (
        // Si no hay colección seleccionada, muestra la galería principal
        <>
          <h2>vips verificadas de lima </h2> {/* Tu título principal de la galería */}
          <div className="media-grid">
            {mainGalleryItems.map(item => (
              <MediaItem
                key={item.id}
                type={'image'} // Las colecciones se muestran visualmente como imágenes
                src={item.src} // La miniatura de la colección
                alt={item.alt}
                title={item.title}
                whatsappNumber={item.whatsappNumber}   // 👈 AÑADIR
    whatsappMessage={`Hola, vi tu publicidad en https://lecheras-e4597.web.app/ quiero informacion de tus servicios `} // 👈 AÑADIR
                onClick={() => handleMainItemClick(item)} // Maneja el clic para abrir colección o lightbox
              />
            ))}
          </div>
          {/* El lightbox para imágenes individuales (si las hubiera) en la galería principal */}
          {lightboxOpen && (
            <Lightbox
              imageSrc={currentImage}
              onClose={closeLightbox}
              onNavigate={(direction) => navigateLightbox(direction, mainGalleryItems.filter(i => i.type === 'image'))}
            />
          )}
        </>
      )}
    </section>
  );
}

export default MediaGrid;