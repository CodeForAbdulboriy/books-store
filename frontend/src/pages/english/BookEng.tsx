import HeaderEng from "../../components/english/HeadersEng"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ShoppingCart, BookOpen, ArrowLeft } from "lucide-react"

const Book = () => {
    const { id } = useParams()

    const navigate = useNavigate()

    type dataType = {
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

    const [data, setData] = useState<dataType>()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://localhost:8000/api/get/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Book not found")
                }
                return response.json()
            })
            .then((response) => setData(response))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) {
        return (
            <div className="min-h-screen bg-[#1C1C1C]">
                <HeaderEng />
                <div className="flex justify-center items-center min-h-[70vh]">
                    <div className="w-10 h-10 border-4 border-gray-600 border-t-white rounded-full animate-spin" />
                </div>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="min-h-screen bg-[#1C1C1C]">
                <HeaderEng />
                <div className="min-h-[70vh] flex flex-col items-center justify-center text-gray-300 gap-4">
                    <BookOpen size={48} className="text-gray-500" />
                    <h1 className="text-2xl font-bold">Book not found</h1>
                    <p className="text-gray-500">This book may have been deleted or never existed.</p>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="min-h-screen bg-[#1C1C1C] text-white">
                <HeaderEng />

                <main className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-8 md:py-12">

                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-10">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 hover:text-white transition"
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>
                        <span>/</span>
                        <span className="text-gray-300 truncate">{data.name}</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_390px] gap-10 lg:gap-16">

                        <section>
                            <div className="grid grid-cols-1 sm:grid-cols-[minmax(240px,340px)_1fr] gap-9 lg:gap-12">

                                <div className="relative">
                                    <div className="bg-[#252525] border border-white/[0.06] rounded-xl p-5 sm:p-6">
                                        <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[#303030]">
                                            <img
                                                src={data.image}
                                                alt={data.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-center text-xs text-gray-600 mt-4 tracking-wide">
                                        BOOKSTORE COLLECTION
                                    </p>
                                </div>

                                <div className="flex flex-col pt-1">

                                    <div className="flex items-center gap-3 mb-5">
                                        <span className="text-xs uppercase tracking-[0.18em] text-gray-400">
                                            {data.category}
                                        </span>
                                    </div>

                                    <h1 className="text-3xl sm:text-4xl xl:text-5xl font-semibold leading-tight tracking-tight">
                                        {data.name}
                                    </h1>

                                    <p className="text-lg text-gray-400 mt-4">
                                        {data.author}
                                    </p>

                                    <div className="h-px bg-white/[0.08] my-8" />

                                    <div>
                                        <h2 className="text-sm uppercase tracking-[0.15em] text-gray-500 font-semibold mb-4">
                                            About the Book
                                        </h2>

                                        <p className="text-gray-300 leading-8 text-[15px]">
                                            {data.description}
                                        </p>
                                    </div>

                                    {data.value && (
                                        <div className="mt-8">
                                            <h2 className="text-sm uppercase tracking-[0.15em] text-gray-500 font-semibold mb-3">
                                                Details
                                            </h2>
                                            <p className="text-gray-400 leading-7 text-sm">
                                                {data.value}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </section>

                        <aside className="lg:sticky lg:top-28 h-fit">
                            <div className="bg-[#252525] border border-white/[0.08] rounded-xl p-6 sm:p-7">

                                <div className="flex items-center justify-between mb-7">
                                    <span className="text-sm text-gray-400">Book price</span>
                                    <span className="text-xs text-gray-500">ID: {data.id.slice(0, 8)}</span>
                                </div>

                                <div className="text-4xl font-semibold tracking-tight">
                                    {data.price.toLocaleString("en-US")} ₽
                                </div>

                                <div className="h-px bg-white/[0.08] my-7" />

                                <div className="flex items-center gap-3 mb-6">
                                    <div className={`w-2 h-2 rounded-full ${
                                        data.isAvailable ? "bg-gray-200" : "bg-red-400"
                                    }`} />
                                    <span className="text-sm text-gray-300">
                                        {data.isAvailable
                                            ? "Available for purchase"
                                            : "Currently unavailable"}
                                    </span>
                                </div>

                                <button
                                    disabled={!data.isAvailable}
                                    className="w-full flex items-center justify-center gap-3 py-4 rounded-lg bg-white text-[#171717] font-semibold hover:bg-gray-200 transition disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed"
                                >
                                    <ShoppingCart size={19} />
                                    Add to Cart
                                </button>

                                <p className="text-xs text-gray-500 text-center mt-6 leading-6">
                                    Discover new stories, explore different worlds, and immerse yourself in books.
                                </p>
                            </div>

                            <div className="mt-5 px-2">
                                <p className="text-xs text-gray-600 leading-6 text-center">
                                    BookStore — A World of Books.
                                </p>
                            </div>
                        </aside>

                    </div>
                </main>
            </div>
        </div>
    )
}

export default Book