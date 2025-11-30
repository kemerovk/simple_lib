import AuthorForm from "../../components/AuthorForm";
import { createAuthor } from "../../api/authors";
import { useNavigate } from "react-router-dom";

export default function CreateAuthorPage() {
    const nav = useNavigate();
    const handle = async (data) => {
        await createAuthor(data);
        nav("/authors");
    };
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Добавить автора</h1>
            <AuthorForm onSubmit={handle} />
        </div>
    );
}
