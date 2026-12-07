import HeaderEng from "../../components/english/HeadersEng"
import { Link } from "react-router-dom"
import { useState } from "react"
import { User, Lock, ArrowRight, LogIn } from "lucide-react"

const RegisterEng = () => {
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
                    throw new Error(data || "Registration failed")
                }

                return data
            })
            .then((response) => setFetchStatus(response))
            .catch((error) => setFetchStatus(error))
    }

    return (
        <>
            <HeaderEng />

            <main className="min-h-screen bg-[#202020] text-white flex items-center justify-center px-5 py-16">

                <div className="w-full max-w-md">

                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold">
                            Registration
                        </h1>
                        <p className="text-gray-400 mt-2 text-sm">
                            Enter your details
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-[#292929] border border-[#3a3a3a] rounded-xl p-6 sm:p-8 space-y-5"
                    >

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Username
                            </label>

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    required
                                    type="text"
                                    placeholder="Enter your username"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full h-12 bg-[#202020] border border-[#404040] rounded-lg pl-10 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-gray-300 transition"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                />

                                <input
                                    required
                                    type="password"
                                    placeholder="Enter your password"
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
                            Create Account
                            <ArrowRight size={18} />
                        </button>

                        {fetchStatus && (
                            <Link to={"/log-eng"} className="grid text-sm text-gray-300 text-center">
                                {fetchStatus}
                                <span className="hover:underline">Sign in to your account</span>
                            </Link>
                        )}
                    </form>

                    <div className="flex items-center justify-center gap-2 mt-6 text-sm">
                        <span className="text-gray-500">
                            Already have an account?
                        </span>

                        <Link
                            to="/log-eng"
                            className="text-white hover:text-gray-300 transition flex items-center gap-1"
                        >
                            <LogIn size={15} />
                            Sign in
                        </Link>
                    </div>

                </div>
            </main>
        </>
    )
}

export default RegisterEng