import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditBookPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState({
        id: "",
        title: "",
        authorId: "",
        image: ""
    });
    const [loading, setLoading] = useState(true);

    const getBook = async () => {
        try {
            const response = await axios.get(`https://localhost:7003/api/Book/GetBookById/${id}`);
            setBook({
                id: response.data.data.id,
                title: response.data.data.title,
                authorId: response.data.data.author.id,
                image: response.data.data.image
            });
            
            setLoading(false);
        } catch (error) {
            console.error("Error fetching book:", error);
        }
    }

    const updateBook = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.put(`https://localhost:7003/api/Book/UpdateBook`, book);
            setLoading(false);
            navigate(`/`);
        } catch (error) {
            console.error("Error updating book:", error);
            setLoading(false);
        }
    }

    useEffect(() => {
        getBook();
    }, []);

    return (
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <h1 className="text-3xl font-bold mb-4 text-gray-900">Editar Livro</h1>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <form onSubmit={updateBook} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Titulo</label>
                        <input
                            type="text"
                            value={book.title}
                            onChange={(e) => setBook({ ...book, title: e.target.value })}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Id do autor</label>
                        <input
                            type="text"
                            value={book.authorId}
                            onChange={(e) => setBook({ ...book, authorId: e.target.value })}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">URL da imagem</label>
                        <input
                            type="text"
                            value={book.image}
                            onChange={(e) => setBook({ ...book, image: e.target.value })}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            required
                        />
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            Atualizar
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

export default EditBookPage;