import React from 'react';
import './App.css';

import Header from './components/Header';
import MediaGrid from './components/MediaGrid';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton'; // Importa el botón

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <MediaGrid />
      </main>
      <Footer />
      {/* Botón flotante global */}
      <WhatsappButton 
        number="51936615158" 
        message="Hola, quiero información sobre tu web " 
      />
    </div>
  );
}

export default App;
