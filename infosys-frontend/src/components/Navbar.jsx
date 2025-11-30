import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    // Объект со стилями
    const styles = {
        nav: {
            backgroundColor: "#333", // Темно-серый фон
            color: "white",
            padding: "0 20px",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "40px", // Отступ снизу от меню
            boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
        },
        brand: {
            color: "white",
            textDecoration: "none",
            fontSize: "1.2rem",
            fontWeight: "bold"
        },
        links: {
            display: "flex",
            gap: "20px"
        },
        linkItem: {
            color: "#ddd",
            textDecoration: "none",
            fontSize: "1rem"
        }
    };

    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.brand}>
                📚 LibraryAdmin
            </Link>
            <div style={styles.links}>
                <Link to="/books" style={styles.linkItem}>Книги</Link>
                <Link to="/authors" style={styles.linkItem}>Авторы</Link>
                <Link to="/genres" style={styles.linkItem}>Жанры</Link>
            </div>
        </nav>
    );
}