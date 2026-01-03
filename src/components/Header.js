 import React from 'react';
    import './Header.css';
    import miLogo from '../imagenes/vaquita logo.png'; // <--- Nueva línea: Importa tu logo
   import miLogoExtra from '../imagenes/vaquita logo 2.png'; // Nuevo logo

    function Header() {
      return (
        <header className="header-container">
          <div className="header-content">
            <div className="title-wrapper">
      {/* Aquí pega las dos líneas que cortaste */}
      <img src={miLogo} alt="Logo de mi Galería" className="header-logo" />
      <img src={miLogoExtra} alt="Logo Extra" className="header-logo-extra" />
      
      <h1 className="header-title">Lecheras</h1>
    </div>
            {/* Aquí podrías añadir un menú de navegación si lo necesitas */}
          </div>
        </header>
      );
    }

    export default Header;