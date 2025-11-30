import { useEffect, useState } from "react";
import { getBook, updateBook } from "../../api/books";
import { useNavigate, useParams } from "react-router-dom";
import BookForm from "../../components/BookForm";

export default function EditBookPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [book, setBook] = useState(null);

    useEffect(() => {
        getBook(id).then(r =>
            setBook({
                ...r.data,
                authorId: r.data.authorId,
                genreIds: r.data.genreNamesIds ?? [] // если добавишь id в DTO
            })
        );
    }, [id]);

    const submit = async data => {
        await updateBook(id, data);
        navigate("/books");
    };

    if (!book) return <div className="p-6">Загрузка...</div>;

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Редактировать книгу</h1>
            <BookForm initial={book} onSubmit={submit} />
        </div>
    );
}
