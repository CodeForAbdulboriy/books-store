import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import { User, ChartBarDecreasing, Languages } from "lucide-react"

const Header = () => {
    type userType = {
        id: number,
        username: string
    }

    const [user, setUser] = useState<userType | null>(() => {
        const info = sessionStorage.getItem("user")
        return info ? JSON.parse(info) : null
    })

    const checkUser = typeof user?.id === "number"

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

    const showed = apiData.filter((book) =>
        book.name.toLowerCase().includes(searchText.toLowerCase())
    )

    const showedStatus = searchText.trim().length > 0

    return (
        <header className="w-full bg-[#171717] text-white">
            <div className="
                mx-auto max-w-7xl px-4 py-4
                flex flex-col gap-5
                lg:flex-row lg:items-center lg:justify-between
                lg:gap-8 lg:min-h-25
            ">

                {/* LOGO */}
                <div className="text-center shrink-0">
                    <Link to="/">
                        <h1 className="font-bold tracking-wider text-2xl">
                            BOOKSTORE
                        </h1>
                    </Link>

                    <p className="text-[#A3A3A3]">
                        интернет магазин
                    </p>
                </div>

                <div className="relative w-full lg:flex-1 lg:max-w-xl">
                    <input
                        className="
                            w-full h-11 px-4
                            border border-white/30 rounded-xl
                            bg-transparent
                            focus:outline-none focus:border-blue-500
                            transition
                        "
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Найдите нужную книгу"
                    />

                    {showedStatus && (
                        <div className="
                            absolute top-full left-0 z-50
                            mt-2 w-full max-h-60 overflow-y-auto
                            rounded-xl bg-white text-black shadow-xl
                        ">
                            {showed.length > 0 ? (
                                showed.map((item) => (
                                    <Link
                                        key={item.id}
                                        to={`/book/${item.id}`}
                                        onClick={() => setSearchText("")}
                                        className="
                                            block px-4 py-3
                                            hover:bg-gray-100
                                            transition-colors
                                        "
                                    >
                                        {item.name}
                                    </Link>
                                ))
                            ) : (
                                <p className="px-4 py-3 text-gray-500">
                                    Книги не найдены
                                </p>
                            )}
                        </div>
                    )}
                </div>

            <div className="
                flex items-center justify-center
                gap-6 sm:gap-8
                shrink-0
            ">
                {checkUser ? (
                    <Link
                        to="/profile-eng"
                        className="flex flex-col items-center justify-center gap-1 w-24"
                    >
                        <div className="
                            w-10 h-10 rounded-full
                            bg-blue-600
                            flex items-center justify-center
                            text-white font-bold text-lg
                            uppercase shadow-md
                        ">
                            {user?.username?.charAt(0)}
                        </div>
                        <span className="text-sm">Профиль</span>
                    </Link>
                ) : (
                    <Link
                        to="/reg"
                        className="flex flex-col items-center justify-center gap-1 w-24"
                    >
                        <User size={40} />
                        <span className="text-sm">Регистрация</span>
                    </Link>
                )}

                <Link
                    to="/catalog"
                    className="flex flex-col items-center justify-center gap-1 w-24"
                >
                    <ChartBarDecreasing size={40} />
                    <span className="text-sm">Каталог</span>
                </Link>

                <Link
                    to="/eng"
                    className="flex flex-col items-center justify-center gap-1 w-24"
                >
                    <Languages size={40} />
                    <span className="text-sm whitespace-nowrap">English version</span>
                </Link>
            </div>

            </div>
        </header>
    )
}

export default Header