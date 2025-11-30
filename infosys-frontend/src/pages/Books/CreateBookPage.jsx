import React from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../../components/BookForm.jsx";

export default function CreateBookPage() {
    const navigate = useNavigate();

    return (
        <div className="container">
            {/* Белая карточка для всей страницы */}
            <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}> {/* Ограничим ширину для красоты */}

                <div className="page-header">
                    <h1>Новая книга</h1>
                </div>

                <BookForm onSuccess={() => navigate("/books")} />
            </div>
        </div>
    );
}