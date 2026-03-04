import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Musics from './pages/Musics';
import Albums from './pages/Albums';
import AlbumDetail from './pages/AlbumDetail';
import UploadMusic from './pages/UploadMusic';
import CreateAlbum from './pages/CreateAlbum';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            <Route
              path="musics"
              element={
                <PrivateRoute>
                  <Musics />
                </PrivateRoute>
              }
            />
            
            <Route
              path="albums"
              element={
                <PrivateRoute>
                  <Albums />
                </PrivateRoute>
              }
            />
            
            <Route
              path="album/:albumId"
              element={
                <PrivateRoute>
                  <AlbumDetail />
                </PrivateRoute>
              }
            />
            
            <Route
              path="upload"
              element={
                <PrivateRoute requireArtist>
                  <UploadMusic />
                </PrivateRoute>
              }
            />
            
            <Route
              path="create-album"
              element={
                <PrivateRoute requireArtist>
                  <CreateAlbum />
                </PrivateRoute>
              }
            />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;