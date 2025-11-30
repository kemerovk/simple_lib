export async function fetchGenres() {
    try {
        const res = await fetch("/api/genres");
        if (!res.ok) throw new Error("Ошибка при получении жанров");
        return await res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}

export async function createGenre(data) {
    const res = await fetch("/api/genres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Ошибка при создании жанра");
    return res.json();
}
