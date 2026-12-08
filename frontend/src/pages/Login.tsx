import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import React, { useState } from "react"

const Login = () => {
    const navigate = useNavigate()

    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [error, setError] = useState<string>("")

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setError("")

        fetch(`http://localhost:8000/api/user/get/${username}/${password}`)
            .then(async (data) => {
                const response = await data.json()

                if (!data.ok) {
                    throw new Error(response.message || "Неверное имя пользователя или пароль")
                }

                return response
            })
            .then((response) => {
                fetch("http://localhost:8000/api/user/profile", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${response}`
                    }
                })
                    .then(async (data) => {
                        const response = await data.json()

                        if (!data.ok) {
                            throw new Error(response.message || "Не удалось получить профиль")
                        }

                        return response
                    })
                    .then((response) => {
                        sessionStorage.setItem("user", JSON.stringify(response))
                        navigate("/profile")
                    })
                    .catch((error) => {
                        setError(error.message || "Ошибка при получении профиля")
                    })
            })
            .catch((error) => {
                setError(error.message || "Не удалось подключиться к серверу")
            })
    }

    return (
        <>
            <Header />

            <main className="min-h-screen bg-[#1C1C1C] flex items-center justify-center px-5 py-16">
                <div className="w-full max-w-sm">

                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold text-white tracking-tight">
                            Вход
                        </h1>
                        <p className="text-sm text-gray-500 mt-2">
                            Войдите в свой аккаунт
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-[#252525] border border-white/[0.08] rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
                    >
                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Имя пользователя
                            </label>

                            <input
                                required
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                    setError("")
                                }}
                                placeholder="Введите имя"
                                className="w-full h-12 bg-[#1C1C1C] border border-white/10 rounded-lg px-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-400 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Пароль
                            </label>

                            <input
                                required
                                type="password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value)
                                    setError("")
                                }}
                                placeholder="Введите пароль"
                                className="w-full h-12 bg-[#1C1C1C] border border-white/10 rounded-lg px-4 text-sm text-white placeholder:text-gray-600 outline-none focus:border-gray-400 transition"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                                <p className="text-sm text-red-400">
                                    {error}
                                </p>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full h-12 mt-2 bg-white text-black rounded-lg text-sm font-semibold hover:bg-gray-200 active:scale-[0.98] transition"
                        >
                            Войти
                        </button>
                    </form>

                    <p className="text-center text-xs text-gray-600 mt-6">
                        Безопасный вход в аккаунт
                    </p>

                </div>
            </main>
        </>
    )
}

export default Login