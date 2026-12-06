import HeaderEng from "../../components/english/HeadersEng"
import { Link } from "react-router-dom"
import Card from "../../components/Card"

const HomeEng = () => {
    return (
        <div>
            <HeaderEng />

        <div>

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

                {/* About books */}
                <div className="relative z-10 max-w-5xl mb-20">
                    <p className="
                        text-gray-500
                        tracking-[0.4em]
                        text-xs md:text-sm
                        mb-8
                    ">
                        BOOKSTORE — A WORLD OF STORIES
                    </p>

                    <h1 className="
                        text-4xl sm:text-5xl md:text-7xl
                        font-bold
                        tracking-wide
                        leading-tight
                    ">
                        DIVE INTO THE WORLD OF
                        <span className="block text-gray-400">
                            READING
                        </span>
                    </h1>

                    <p className="
                        mt-6
                        text-gray-500
                        text-lg md:text-xl
                        tracking-wider
                    ">
                        TOGETHER WITH BOOKSTORE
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
                        EVERY BOOK IS A NEW UNIVERSE
                    </h2>

                    <p className="
                        mt-5
                        text-gray-400
                        text-base md:text-lg
                        leading-loose
                    ">
                        Reading allows you to see the world through
                        other people's eyes, experience thousands
                        of stories, and discover things you never
                        even knew existed.
                    </p>

                    <p className="
                        mt-4
                        text-gray-500
                        text-base md:text-lg
                        leading-loose
                    ">
                        Find a story that captures your attention,
                        inspires new ideas, and stays with you
                        long after you finish reading.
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
                        Explore the Catalog
                        <span className="text-2xl">→</span>
                    </Link>
                </div>

                {/* Popular Books */}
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
                            POPULAR BOOKS
                        </h2>

                        <p className="text-gray-500 mt-4 text-base md:text-lg">
                            Stories worth reading at least once.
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
                            author="George Orwell"
                            genre="Dystopian Fiction"
                            price={850}
                            available={true}
                            image="https://content.img-gorod.ru/pim/products/images/b4/6f/0199e97e-a531-7a22-bfdd-9336a20fb46f.jpg"
                            description="A dark world where the government controls every aspect of people's lives. Winston Smith struggles to preserve his own thoughts and feelings in a society of total surveillance. This is a gripping story about freedom, truth, and power."
                        />

                        <Card
                            id="2"
                            name="The Great Gatsby"
                            author="F. Scott Fitzgerald"
                            genre="Classic Literature"
                            price={720}
                            available={true}
                            image="https://ndc.book24.ru/resize/820x1180/pim/products/images/9c/48/0199e93b-8333-77a0-a8ba-93d4839a9c48.jpg"
                            description="The story of the mysterious millionaire Jay Gatsby and his great love. Behind the luxurious parties lie loneliness, dreams, and disappointment. The novel takes you into the atmosphere of 1920s America."
                        />

                        <Card
                            id="3"
                            name="The Hobbit"
                            author="J. R. R. Tolkien"
                            genre="Fantasy"
                            price={1100}
                            available={false}
                            image="https://avatars.mds.yandex.net/get-mpic/12235261/2a00000193d4a11e476dbf792267dd420116/orig"
                            description="Bilbo Baggins unexpectedly embarks on a dangerous journey with a group of dwarves. They encounter dragons, riddles, treasures, and incredible adventures. It is a story about courage, friendship, and unexpected changes."
                        />

                        <Card
                            id="4"
                            name="To Kill a Mockingbird"
                            author="Harper Lee"
                            genre="Novel"
                            price={950}
                            available={true}
                            image="https://avatars.mds.yandex.net/i?id=b3774c56ba72e5ef2b84896ddf8693b6_l-4010549-images-thumbs&n=13"
                            description="Told through the eyes of a young girl observing the complicated adult world. Her father defends a man who has become a victim of prejudice and injustice. The book explores kindness, conscience, and human dignity."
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
                            View Full Catalog →
                        </Link>
                    </div>
                </section>

            </main>

        </div>
    
        </div>
    )
}

export default HomeEng