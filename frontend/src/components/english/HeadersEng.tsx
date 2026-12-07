import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { User, ChartBarDecreasing, Languages } from "lucide-react"

const Header = () => {
    type apiDataType = {
        id: string,
        image: string,
        author: string,
        name: string,
        description: string,
        isAvailable: boolean,
        price: number,
        value: string
    }

    const api = "http://localhost:8000/api/get/"
    const [apiData, setApiData] = useState<apiDataType[]>([])

    useEffect(() => {
        fetch(api)
            .then((value) => value.json())
            .then((response) => setApiData(response))
            .catch((error) => console.error(error))
    }, [])

    const [searchText, setSearchText] = useState<string>("")

    const [showed, setShowed] = useState<apiDataType[]>([])
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const filteredBooks = apiData.filter((book) => {
            return book.name.toLowerCase().includes(searchText.toLowerCase())
        })

        setShowed(filteredBooks)
    }

    const showedStatus = searchText.length > 0

    return (
        <header className="w-full bg-[#171717] text-white">
            <div className="
                mx-auto max-w-7xl px-4 py-4
                flex flex-col gap-5
                md:flex-row md:items-center md:justify-between
                md:gap-6 md:h-25
            ">

                <div className="text-center shrink-0">
                    <Link to="/eng">
                        <h1 className="font-bold tracking-wider text-2xl">
                            BOOKSTORE
                        </h1>
                    </Link>

                    <p className="text-[#A3A3A3]">
                        online store
                    </p>
                </div>

                <div className="relative w-full md:flex-1 md:max-w-xl">
                    <form onSubmit={handleSubmit}>
                        <div className="relative">
                            <input
                                className="
                                    w-full h-11 px-4 pr-12
                                    border border-white rounded-xl
                                    bg-transparent
                                    focus:outline-none
                                "
                                type="text"
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                placeholder="Find the book you need"
                            />
                        </div>
                    </form>

                    {showedStatus ? (
                        <div className="
                            absolute top-full left-0 z-50
                            mt-2 w-full max-h-60 overflow-y-auto
                            rounded-xl bg-white text-black shadow-xl
                        ">
                            {showed.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/book-eng/${item.id}`}
                                    className="
                                        block px-4 py-3
                                        hover:bg-gray-100
                                        transition-colors
                                    "
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    ) : (<div></div>)}
                </div>

                <div className="
                    flex justify-center gap-20
                    md:gap-10 shrink-0
                ">
                    <Link to="/reg-eng" className="text-center">
                        <User className="mx-auto" />
                        <h1 className="text-sm">Registration</h1>
                    </Link>

                    <Link to="/catalog" className="text-center">
                        <ChartBarDecreasing className="mx-auto" />
                        <h1 className="text-sm">Catalog</h1>
                    </Link>

                    <Link to="/" className="text-center">
                        <Languages className="mx-auto" />
                        <h1 className="text-sm">Русская версия</h1>
                    </Link>
                </div>

            </div>
        </header>
    )

}

export default Header