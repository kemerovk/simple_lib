import axios from "axios";

export async function fetchBooks() {
    const res = await fetch("/api/books");
    const data = await res.json();
    console.log(data); // <- добавь для отладки
    return data;
}




export async function createBook(title, publishedAt, description, selectedAuthorId, selectedGenres) {
    // Формируем payload
    const payload = {
        title,
        publishedAt,
        description,
        authorId: selectedAuthorId ?? null,          // если не выбрали автора, null
        genreIds: Array.from(selectedGenres ?? [])   // если ничего не выбрали, пустой массив
    };

    console.log("Payload для отправки:", {
        title,
        publishedAt,
        description,
        authorId: selectedAuthorId,
        genreIds: Array.from(selectedGenres),
    });
    return axios.post("/api/books", payload)
        .then(res => {
            console.log("Ответ от сервера:", res.data);
            return res.data;
        })
        .catch(err => {
            console.error("Ошибка при создании книги:", err.response?.data || err.message);
            throw err;
        });
}

// === Добавляем для редактирования книги ===
export async function getBook(id) {
    const res = await fetch(`/api/books/${id}`);
    if (!res.ok) throw new Error("Книга не найдена");
    return res.json();
}

export async function updateBook(id, data) {
    const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Ошибка при обновлении книги");
    return res.json();
}
