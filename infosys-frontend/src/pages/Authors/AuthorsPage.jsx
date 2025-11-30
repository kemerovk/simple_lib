import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAuthors } from "../../api/authors.js";

export default function AuthorsPage() {
    const [authors, setAuthors] = useState([]);

    useEffect(() => {
        fetchAuthors().then(setAuthors);
    }, []);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Авторы</h1>
                <Link
                    to="/authors/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    + Добавить автора
                </Link>
            </div>
            <table className="w-full border border-gray-300">
                <thead>
                <tr className="bg-gray-100">
                    <th className="border p-2">ID</th>
                    <th className="border p-2">Имя</th>
                    <th className="border p-2">Год рождения</th>
                </tr>
                </thead>
                <tbody>
                {authors.map((a) => (
                    <tr key={a.id}>
                        <td className="border p-2">{a.id}</td>
                        <td className="border p-2">{a.name}</td>
                        <td className="border p-2">{a.birthYear ?? "-"}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
