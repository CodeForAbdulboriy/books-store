import { Link } from "react-router-dom"
import Header from "../components/Header"
import Card from "../components/Card"

const Home = () => {
    return (
        <div>
            <Header />

            <main className="
                relative overflow-hidden
                min-h-screen
                bg-[#1C1C1C]
                flex flex-col justify-center
                px-6 md:px-16 lg:px-24
                py-24
                text-gray-200
            ">
                
                <div className="
                    absolute top-0 right-0
                    w-[500px] h-[500px]
                    bg-white/[0.04]
                    rounded-full blur-[150px]
                    pointer-events-none
                " />

                {/* О книгах */}
                <div className="relative z-10 max-w-5xl mb-20">
                    <p className="
                        text-gray-500
                        tracking-[0.4em]
                        text-xs md:text-sm
                        mb-8
                    ">
                        BOOKSTORE — МИР ИСТОРИЙ
                    </p>

                    <h1 className="
                        text-4xl sm:text-5xl md:text-7xl
                        font-bold
                        tracking-wide
                        leading-tight
                    ">
                        ОКУНИСЬ В МИР
                        <span className="block text-gray-400">
                            ЧТЕНИЯ
                        </span>
                    </h1>

                    <p className="
                        mt-6
                        text-gray-500
                        text-lg md:text-xl
                        tracking-wider
                    ">
                        ВМЕСТЕ С BOOKSTORE
                    </p>
                </div>
                <div className="
                    relative z-10
                    max-w-3xl
                    border-l-2 border-gray-600
                    pl-6 md:pl-10
                ">
                    <h2 className="
                        text-xl md:text-2xl
                        font-semibold
                        text-gray-200
                        leading-relaxed
                    ">
                        КАЖДАЯ КНИГА — ЭТО НОВАЯ ВСЕЛЕННАЯ
                    </h2>

                    <p className="
                        mt-5
                        text-gray-400
                        text-base md:text-lg
                        leading-loose
                    ">
                        Чтение позволяет увидеть мир глазами других людей,
                        пережить тысячи историй и открыть для себя то,
                        о чём ты даже не задумывался.
                    </p>

                    <p className="
                        mt-4
                        text-gray-500
                        text-base md:text-lg
                        leading-loose
                    ">
                        Найди историю, которая захватит твоё внимание,
                        вдохновит на новые идеи и останется в памяти
                        надолго.
                    </p>
                </div>
                <div className="relative z-10 mt-12">
                    <Link
                        to="/catalog"
                        className="
                            inline-flex items-center gap-4
                            bg-gray-200
                            text-[#171717]
                            px-9 py-4
                            rounded-xl
                            text-lg font-bold
                            hover:bg-white
                            hover:scale-105
                            transition duration-300
                            shadow-lg shadow-black/20
                        "
                    >
                        Перейти в каталог
                        <span className="text-2xl">→</span>
                    </Link>
                </div>

                {/* Популярные товары */}
                <section className="
                    bg-[#1C1C1C]
                    px-6 md:px-16 lg:px-24
                    py-24
                    text-gray-200
                ">

                    <div className="mb-12">
                        <p className="text-gray-500 text-xs tracking-[0.4em] mb-4">
                            BOOKSTORE — COLLECTION
                        </p>

                        <h2 className="text-3xl md:text-5xl font-bold tracking-wide">
                            ПОПУЛЯРНЫЕ КНИГИ
                        </h2>

                        <p className="text-gray-500 mt-4 text-base md:text-lg">
                            Истории, которые стоит прочитать хотя бы раз.
                        </p>
                    </div>

                    <div className="
                        grid grid-cols-1
                        sm:grid-cols-2
                        lg:grid-cols-4
                        gap-6
                    ">
                        <Card 
                            id="1"
                            name="1984"
                            author="Джордж Оруэлл"
                            genre="Антиутопия"
                            price={850}
                            available={true}
                            image="https://content.img-gorod.ru/pim/products/images/b4/6f/0199e97e-a531-7a22-bfdd-9336a20fb46f.jpg"
                            description=
                                "Мрачный мир, в котором государство контролирует каждый шаг человека. Уинстон Смит пытается сохранить собственные мысли и чувства в обществе тотального надзора. Это захватывающая история о свободе, правде и власти."
                        />
                        <Card 
                            id="2"
                            name="Великий Гэтсби"
                            author="Фрэнсис Скотт Фицджеральд"
                            genre="Классика"
                            price={720}
                            available={true}
                            image="https://ndc.book24.ru/resize/820x1180/pim/products/images/9c/48/0199e93b-8333-77a0-a8ba-93d4839a9c48.jpg"
                            description=
                                "История загадочного миллионера Джея Гэтсби и его большой любви. За роскошными вечеринками скрываются одиночество, мечты и разочарования. Роман погружает в атмосферу Америки двадцатых годов."
                        />
                        <Card 
                            id="3"
                            name="Хоббит"
                            author="Джон Рональд Руэл Толкин"
                            genre="Фэнтези"
                            price={1100}
                            available={false}
                            image="https://avatars.mds.yandex.net/get-mpic/12235261/2a00000193d4a11e476dbf792267dd420116/orig"
                            description=
                                "Бильбо Бэггинс неожиданно отправляется в опасное путешествие вместе с гномами. Их ждут драконы, загадки, сокровища и удивительные приключения. Это история о смелости, дружбе и неожиданных переменах."                            
                        />
                        <Card 
                            id="4"
                            name="Убить пересмешника"
                            author="Харпер Ли"
                            genre="Роман"
                            price={950}
                            available={true}
                            image="https://avatars.mds.yandex.net/i?id=b3774c56ba72e5ef2b84896ddf8693b6_l-4010549-images-thumbs&n=13"
                            description=
                                "История рассказана глазами девочки, которая наблюдает за сложным миром взрослых. Её отец защищает человека, ставшего жертвой предрассудков и несправедливости. Книга затрагивает темы добра, совести и человеческого достоинства."
                        />
                    </div>

                    <div className="flex justify-center mt-14">
                        <Link
                            to="/catalog"
                            className="
                                border border-gray-600
                                text-gray-300
                                px-8 py-3
                                rounded-xl
                                hover:bg-gray-200
                                hover:text-[#171717]
                                hover:border-gray-200
                                transition duration-300
                            "
                        >
                            Смотреть весь каталог →
                        </Link>
                    </div>
                </section>

            </main>

        </div>
    )
}

export default Home