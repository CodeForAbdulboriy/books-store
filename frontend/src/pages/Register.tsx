import Header from "../components/Header"
import { Link } from "react-router-dom"
import { useState } from "react"
import { User, Lock, ArrowRight, LogIn } from "lucide-react"

const Register = () => {
    const [name, setName] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    const [fetchStatus, setFetchStatus] = useState<string>("")

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        fetch("http://localhost:8000/api/user/post/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: name,
                password: password
            })
        })
            .then(async (response) => {
                const data = await response.json()

                if (!response.ok) {
                    throw new Error(data || "Ошибка регистрации")
                }

                return data
            })
            .then((response) => setFetchStatus(response))
            .catch((error) => setFetchStatus(error))
    }
    return (
        <>
            <Header />

            <main className="min-h-screen bg-[#202020] text-white flex items-center justify-center px-5 py-16">

                <div className="w-full max-w-md">

                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold">
                            Регистрация
                        </h1>
                        <p className="text-gray-400 mt-2 text-sm">
                            Введите свои данные
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-[#292929] border border-[#3a3a3a] rounded-xl p-6 sm:p-8 space-y-5"
                    >

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Имя
                            </label>

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    required
                                    type="text"
                                    placeholder="Введите имя"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full h-12 bg-[#202020] border border-[#404040] rounded-lg pl-10 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-gray-300 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Пароль
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    required
                                    type="password"
                                    placeholder="Введите пароль"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full h-12 bg-[#202020] border border-[#404040] rounded-lg pl-10 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-gray-300 transition"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full h-12 bg-white text-[#202020] rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition"
                        >
                            Создать
                            <ArrowRight size={18} />
                        </button>

                        {fetchStatus && (
                            <Link to={"/log"} className="grid text-sm text-gray-300 text-center">
                                {fetchStatus}
                                <span className="hover:underline">Войдите в аккаунт</span>
                            </Link>
                        )}
                    </form>

                    <div className="flex items-center justify-center gap-2 mt-6 text-sm">
                        <span className="text-gray-500">
                            Уже есть аккаунт?
                        </span>

                        <Link
                            to="/log"
                            className="text-white hover:text-gray-300 transition flex items-center gap-1"
                        >
                            <LogIn size={15} />
                            Войти
                        </Link>
                    </div>

                </div>
            </main>
        </>
    )
}

export default Register