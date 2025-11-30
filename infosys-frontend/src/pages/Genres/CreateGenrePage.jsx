import GenreForm from "../../components/GenreForm";
import { createGenre } from "../../api/genres";
import { useNavigate } from "react-router-dom";

export default function CreateGenrePage() {
    const nav = useNavigate();
    const handle = async (data) => {
        await createGenre(data);
        nav("/genres");
    };
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Добавить жанр</h1>
            <GenreForm onSubmit={handle} />
        </div>
    );
}
