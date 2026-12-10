import HeaderEng from "../../components/english/HeadersEng"
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

const CatalogEng = () => {
    type bookType = {
        id: string,
        image: string,
        author: string,
        name: string,
        description: string,
        isAvailable: boolean,
        price: number,
        value: string,
        category: string
    }

    const [books, setBooks] = useState<bookType[]>([])
    const [search, setSearch] = useState<string>("")

    useEffect(() => {
        fetch("http://localhost:8000/api/get/")
            .then((data) => data.json())
            .then((response) => setBooks(response))
            .catch((error) => console.error(error))
    }, [])


    const filteredBooks = books.filter((book) =>
        book.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <>
            <HeaderEng />

            <main className="min-h-screen bg-[#1C1C1C] text-white px-6 md:px-16 py-12">

                <h1 className="text-3xl font-bold mb-8">
                    Catalog of books
                </h1>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Find the book..."
                    className="
                        w-full max-w-md h-12 px-4 mb-10
                        bg-[#2A2A2A] border border-white/10
                        rounded-xl outline-none
                        focus:border-blue-500 transition
                    "
                />

                <div className="
                    grid grid-cols-1 sm:grid-cols-2
                    lg:grid-cols-3 xl:grid-cols-4
                    gap-6
                ">
                    {filteredBooks.map((book) => (
                        <div
                            key={book.id}
                            className="
                                bg-[#252525] rounded-2xl
                                border border-white/10
                                overflow-hidden shadow-lg
                                hover:-translate-y-1
                                transition duration-300
                            "
                        >
                            <img
                                src={book.image}
                                alt={book.name}
                                className="w-full h-64 object-cover"
                            />

                            <div className="p-5">
                                <h2 className="text-xl font-semibold">
                                    {book.name}
                                </h2>

                                <p className="text-gray-400 mt-1">
                                    {book.author}
                                </p>

                                <p className="text-blue-400 font-bold mt-4">
                                    {book.price} som
                                </p>

                                <div className="flex gap-3 mt-5">
                                    <Link
                                        to={`/book-eng/${book.id}`}
                                        className="
                                            flex-1 py-2 rounded-lg
                                            bg-white/10 hover:bg-white/20
                                            text-center transition
                                        "
                                    >
                                        Read
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </main>
        </>
    )
}

export default CatalogEng