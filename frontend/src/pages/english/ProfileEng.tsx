import HeaderEng from "../../components/english/HeadersEng"
import { useState } from "react"

const ProfileEng = () => {
    type dataType = {
        id: number,
        username: string
    }

    const [data, setData] = useState<dataType>(() => {
        const user = sessionStorage.getItem("user")
        return user ? JSON.parse(user) : null
    })

    return (
        <>
            <HeaderEng />

            <main className="min-h-screen bg-[#1C1C1C] flex items-center justify-center px-6 py-12">
                <div className="w-full max-w-md bg-[#252525] border border-white/10 rounded-2xl shadow-2xl p-8">

                    <div className="flex flex-col items-center text-center">

                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="text-4xl font-bold text-white">
                                {data.username.charAt(0).toUpperCase()}
                            </span>
                        </div>

                        <h1 className="mt-5 text-2xl font-bold text-white">
                            {data.username}
                        </h1>

                        <p className="text-sm text-gray-400 mt-1">
                            User Profile
                        </p>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-6 space-y-4">

                        <div className="bg-[#303030] rounded-xl p-4">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">
                                Username
                            </p>
                            <p className="text-white font-medium mt-1">
                                {data.username}
                            </p>
                        </div>

                        <div className="bg-[#303030] rounded-xl p-4">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">
                                User ID
                            </p>
                            <p className="text-white font-medium mt-1">
                                #{data.id}
                            </p>
                        </div>

                    </div>
                </div>
            </main>
        </>
    )
}

export default ProfileEng