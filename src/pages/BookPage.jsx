import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Book from "../Components/Book/Book.jsx";


const BookPage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    const getBooks = async () => {
        try {
            const response = await axios.get("https://localhost:7003/api/Book/ListAllBooks");
            setBooks(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching books:", error);
        }
    }

    useEffect(() => {
        getBooks();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <div className="flex justify-between">
                <h1 className="text-3xl font-bold mb-4 text-gray-900">Books</h1>
                <Link to="/create" className="inline-block mt-4 shadow-md bg-blue-700 text-white rounded-lg px-4 py-2 font-bold hover:bg-blue-500 hover:cursor-pointer">Adiconar Livro</Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm-grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {books.data.map((book) => (
                    <div key={book.id}>
                        <Book id={book.id} title={book.title} author={book.author.name + ' ' + book.author.lastName} image={book.image} />
                    </div>
                ))}
            </div>

        </div>
    );
}

export default BookPage;