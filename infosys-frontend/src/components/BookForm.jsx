import { useState, useEffect } from "react";
import axios from "axios";

export default function BookForm({ onSuccess }) {
    // State logic...
    const [title, setTitle] = useState("");
    const [publishedAt, setPublishedAt] = useState("");
    const [description, setDescription] = useState("");
    const [authors, setAuthors] = useState([]);
    const [selectedAuthorId, setSelectedAuthorId] = useState("");
    const [genres, setGenres] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState(new Set());

    useEffect(() => {
        axios.get("/api/authors").then(res => setAuthors(res.data));
        axios.get("/api/genres").then(res => setGenres(res.data));
    }, []);

    const handleGenreToggle = (id) => {
        const newSet = new Set(selectedGenres);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedGenres(newSet);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            title,
            publishedAt: publishedAt || null,
            description,
            authorId: selectedAuthorId ? parseInt(selectedAuthorId) : null,
            genreIds: Array.from(selectedGenres),
        };
        try {
            await axios.post("/api/books", payload);
            if (onSuccess) onSuccess();
        } catch (err) {
            console.error(err);
            alert("Ошибка сохранения");
        }
    };

    // --- СТИЛИ ДЛЯ ФОРМЫ ---
    const styles = {
        formContainer: {
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "30px",
            maxWidth: "500px",
            margin: "0 auto", // Центрирование формы
            backgroundColor: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
        },
        group: {
            marginBottom: "20px" // Отступ между полями
        },
        label: {
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
            color: "#333"
        },
        input: {
            width: "100%",
            padding: "10px",
            fontSize: "14px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            boxSizing: "border-box" // Важно, чтобы padding не ломал ширину
        },
        genreBox: {
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "10px",
            maxHeight: "150px",
            overflowY: "auto",
            backgroundColor: "#fafafa"
        },
        checkboxLabel: {
            display: "block",
            marginBottom: "5px",
            cursor: "pointer"
        },
        btn: {
            width: "100%",
            padding: "12px",
            backgroundColor: "#28a745", // Зеленая кнопка
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold"
        }
    };

    return (
        <form onSubmit={handleSubmit} style={styles.formContainer}>
            <h2 style={{marginTop: 0, marginBottom: "20px", textAlign: "center"}}>Новая книга</h2>

            <div style={styles.group}>
                <label style={styles.label}>Название книги</label>
                <input
                    type="text"
                    style={styles.input}
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    placeholder="Введите название..."
                />
            </div>

            <div style={styles.group}>
                <label style={styles.label}>Дата публикации</label>
                <input
                    type="date"
                    style={styles.input}
                    value={publishedAt}
                    onChange={e => setPublishedAt(e.target.value)}
                />
            </div>

            <div style={styles.group}>
                <label style={styles.label}>Автор</label>
                <select
                    style={styles.input}
                    value={selectedAuthorId}
                    onChange={e => setSelectedAuthorId(e.target.value)}
                    required
                >
                    <option value="">-- Выберите автора --</option>
                    {authors.map(a => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                </select>
            </div>

            <div style={styles.group}>
                <label style={styles.label}>Жанры</label>
                <div style={styles.genreBox}>
                    {genres.map(g => (
                        <label key={g.id} style={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={selectedGenres.has(g.id)}
                                onChange={() => handleGenreToggle(g.id)}
                                style={{marginRight: "10px"}}
                            />
                            {g.name}
                        </label>
                    ))}
                </div>
            </div>

            <div style={styles.group}>
                <label style={styles.label}>Описание</label>
                <textarea
                    style={{...styles.input, height: "80px", resize: "vertical"}}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />
            </div>

            <button type="submit" style={styles.btn}>
                Сохранить книгу
            </button>
        </form>
    );
}