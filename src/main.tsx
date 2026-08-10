import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.tsx';
import './index.css';

import { CarritoProvider } from './pages/Carrito/Carrito';
import { AuthProvider } from './context/AuthContext';
import "leaflet/dist/leaflet.css";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>

    <QueryClientProvider client={queryClient}>

      <AuthProvider>

        <CarritoProvider>

          <BrowserRouter>
            <App />
          </BrowserRouter>

        </CarritoProvider>

      </AuthProvider>

    </QueryClientProvider>

  </React.StrictMode>,
);