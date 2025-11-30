import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGenres } from "../../api/genres.js";

export default function GenresPage() {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        fetchGenres().then(setGenres);
    }, []);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Жанры</h1>
                <Link
                    to="/genres/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    + Добавить жанр
                </Link>
            </div>
            <table className="w-full border border-gray-300">
                <thead>
                <tr className="bg-gray-100">
                    <th className="border p-2">ID</th>
                    <th className="border p-2">Название</th>
                </tr>
                </thead>
                <tbody>
                {genres.map((g) => (
                    <tr key={g.id}>
                        <td className="border p-2">{g.id}</td>
                        <td className="border p-2">{g.name}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
