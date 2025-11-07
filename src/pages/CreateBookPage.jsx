import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const CreateBookPage = () => {
    const [title, setTitle] = useState("");
    const [authorId, setAuthorId] = useState("");
    const [image, setImage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const createBook = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (!title || !authorId || !image) {
            toast.error("Por favor, preencha todos os campos.");
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            await axios.post("https://localhost:7003/api/Book/CreateBook", {
                title,
                authorId,
                image
            });
            toast.success("Livro criado com sucesso!");
            setLoading(false);
            navigate(`/`);
        } catch (error) {
            console.error("Erro ao criar o livro:", error);
            toast.error("Erro ao criar o livro.");
            setLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <h1 className="text-3xl font-bold mb-4 text-gray-900">Create Book</h1>
            <form onSubmit={createBook} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Titulo</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Id do autor</label>
                    <input
                        type="text"
                        value={authorId}
                        onChange={(e) => setAuthorId(Number(e.target.value))}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">URL da imagem</label>
                    <input
                        type="text"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        required
                    />
                </div>
                <div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Book"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateBookPage;
