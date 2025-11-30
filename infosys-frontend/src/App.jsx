import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import BooksPage from "./pages/Books/BooksPage.jsx";
import CreateBookPage from "./pages/Books/CreateBookPage.jsx";
import EditBookPage from "./pages/Books/EditBookPage.jsx";

import AuthorsPage from "./pages/Authors/AuthorsPage.jsx";
import CreateAuthorPage from "./pages/Authors/CreateAuthorPage.jsx";

import GenresPage from "./pages/Genres/GenresPage.jsx";
import CreateGenrePage from "./pages/Genres/CreateGenrePage.jsx";

// Navbar
import Navbar from "./components/Navbar.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <div className="max-w-5xl mx-auto p-4">
                {/* Навигация */}
                <Navbar />

                <Routes>
                    <Route path="/" element={<Navigate to="/books" />} />

                    {/* Books */}
                    <Route path="/books" element={<BooksPage />} />
                    <Route path="/books/new" element={<CreateBookPage />} />
                    <Route path="/books/:id" element={<EditBookPage />} />

                    {/* Authors */}
                    <Route path="/authors" element={<AuthorsPage />} />
                    <Route path="/authors/new" element={<CreateAuthorPage />} />

                    {/* Genres */}
                    <Route path="/genres" element={<GenresPage />} />
                    <Route path="/genres/new" element={<CreateGenrePage />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
