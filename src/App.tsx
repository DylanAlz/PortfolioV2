import React from 'react';
import Home from './pages/home.tsx';
import Header from './layout/header.tsx';
import Footer from './layout/footer.tsx';

const App: React.FC = () => {
  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  )
}

export default App
