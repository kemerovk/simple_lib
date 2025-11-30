export async function fetchAuthors() {
    try {
        const res = await fetch("/api/authors");
        if (!res.ok) throw new Error("Ошибка при получении авторов");
        return await res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}

export async function createAuthor(data) {
    const res = await fetch("/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Ошибка при создании автора");
    return res.json();
}
