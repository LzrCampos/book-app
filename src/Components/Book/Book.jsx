import axios from 'axios';
import React from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';

const Book = ({ id, title, author, image }) => {
    const deleteBook = async (id) => {
        const result = await Swal.fire({
            title: 'Tem certeza?',
            text: "Isso não pode ser revertido!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sim, delete!',
            cancelButtonText: 'Cancelar'
        });
        if (result.isConfirmed) {
            try {
                await axios.delete(`https://localhost:7003/api/Book/DeleteBook/${id}`);
                toast.success("Livro deletado com sucesso!");
                window.location.reload();
            } catch (error) {
                console.error("Erro ao deletar o livro:", error);
                toast.error("Erro ao deletar o livro.");
            }
        }
    }

    return (
        <div key={id} className="group relative">
            <img
                alt={title}
                src={image}
                className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
            />
            <div className="mt-4 flex justify-between">
                <div>
                    <h3 className="text-sm text-gray-700">
                        {title}
                    </h3>
                    <p className="mt-4 text-sm text-gray-500">by {author}</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Link
                        to={`/editBook/${id}`}
                        className="text-center shadow-md text-sm bg-gray-200 text-white rounded-lg px-4 py-1 font-bold hover:bg-blue-500 hover:cursor-pointer">
                        Editar
                    </Link>
                    <button
                        onClick={() => deleteBook(id)}
                        className='text-center shadow-md text-sm bg-gray-200 text-white rounded-lg px-4 py-1 font-bold hover:bg-red-500 hover:cursor-pointer'>
                        Remover
                    </button>
                </div>
            </div>
        </div >
    );
};

export default Book;