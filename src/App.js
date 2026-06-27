import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import WriteArticle from './pages/WriteArticle';
import ArticleDetail from './pages/ArticleDetail';
import ProtectedRoute from './components/ProtectedRoute';
import EditArticle from './pages/EditArticle';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/write" element={
          <ProtectedRoute>
            <WriteArticle />
          </ProtectedRoute>
        } />
        <Route path="/article/:slug" element={
          <ProtectedRoute>
            <ArticleDetail />
          </ProtectedRoute>
        } />
        <Route path="/edit/:id" element={
          <ProtectedRoute>
            <EditArticle />
          </ProtectedRoute>
} />
      </Routes>
    </Router>
  );
}

export default App;