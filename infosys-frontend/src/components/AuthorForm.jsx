import React from "react";

/**
 * props:
 *  - initial: { name?: string, birthYear?: number } (optional)
 *  - onSubmit: function(data) -> Promise or void
 */
export default function AuthorForm({ initial = {}, onSubmit }) {
    const [name, setName] = React.useState(initial.name || "");
    const [birthYear, setBirthYear] = React.useState(
        initial.birthYear !== undefined && initial.birthYear !== null
            ? String(initial.birthYear)
            : ""
    );
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Имя обязательно");
            return;
        }

        const payload = {
            name: name.trim(),
            birthYear: birthYear === "" ? null : Number(birthYear),
        };

        try {
            setLoading(true);
            await onSubmit(payload);
        } catch (err) {
            console.error(err);
            setError(err?.message || "Ошибка при сохранении");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            {error && <div className="text-red-600">{error}</div>}

            <label className="block">
                <div className="text-sm font-medium mb-1">Имя</div>
                <input
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 w-full rounded"
                    placeholder="ФИО автора"
                    required
                />
            </label>

            <label className="block">
                <div className="text-sm font-medium mb-1">Год рождения</div>
                <input
                    name="birthYear"
                    type="number"
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    className="border p-2 w-full rounded"
                    placeholder="Например, 1978"
                />
            </label>

            <div>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
                >
                    {loading ? "Сохраняем..." : "Сохранить"}
                </button>
            </div>
        </form>
    );
}
