import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchBooks } from "../../api/books.js";

export default function BooksPage() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        fetchBooks().then(setBooks).catch(console.error);
    }, []);

    // --- СТИЛИ (прямо внутри файла) ---
    const styles = {
        container: {
            maxWidth: "1000px",
            margin: "0 auto",
            fontFamily: "Arial, sans-serif"
        },
        // Белая карточка-прямоугольник
        card: {
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "30px",
            backgroundColor: "#fff",
            boxShadow: "0 4px 8px rgba(0,0,0,0.05)" // Легкая тень
        },
        header: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            borderBottom: "1px solid #eee",
            paddingBottom: "15px"
        },
        btn: {
            backgroundColor: "#007BFF",
            color: "white",
            padding: "10px 20px",
            textDecoration: "none",
            borderRadius: "5px",
            fontSize: "14px"
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "10px"
        },
        th: {
            textAlign: "left",
            padding: "12px",
            backgroundColor: "#f9f9f9",
            borderBottom: "2px solid #ddd",
            color: "#555"
        },
        td: {
            padding: "12px",
            borderBottom: "1px solid #eee",
            color: "#333"
        },
        badge: {
            display: "inline-block",
            backgroundColor: "#eef",
            color: "#007BFF",
            padding: "3px 8px",
            borderRadius: "4px",
            fontSize: "12px",
            marginRight: "5px"
        }
    };

    return (
        <div style={styles.container}>
            {/* Оборачиваем все в рамку (карточку) */}
            <div style={styles.card}>

                <div style={styles.header}>
                    <h1 style={{margin: 0, fontSize: "24px"}}>Список книг</h1>
                    <Link to="/books/new" style={styles.btn}>
                        + Добавить книгу
                    </Link>
                </div>

                <table style={styles.table}>
                    <thead>
                    <tr>
                        <th style={styles.th}>ID</th>
                        <th style={styles.th}>Название</th>
                        <th style={styles.th}>Дата</th>
                        <th style={styles.th}>Автор</th>
                        <th style={styles.th}>Жанры</th>
                    </tr>
                    </thead>
                    <tbody>
                    {books.map((book) => (
                        <tr key={book.id}>
                            <td style={styles.td}>{book.id}</td>
                            <td style={{...styles.td, fontWeight: "bold"}}>{book.title}</td>
                            <td style={styles.td}>{book.publishedAt || "-"}</td>
                            <td style={styles.td}>{book.author ? book.author.name : "-"}</td>
                            <td style={styles.td}>
                                {book.genres && book.genres.length > 0
                                    ? book.genres.map(g => (
                                        <span key={g.id} style={styles.badge}>{g.name}</span>
                                    ))
                                    : <span style={{color: "#999"}}>-</span>}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {books.length === 0 && (
                    <div style={{padding: "20px", textAlign: "center", color: "#888"}}>
                        Книг пока нет.
                    </div>
                )}
            </div>
        </div>
    );
}