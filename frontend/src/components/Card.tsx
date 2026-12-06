import { Link } from "react-router-dom"

type propsType = {
    id: string,
    name: string,
    author: string,
    category: string,
    price: number,
    available: boolean,
    image: string,
    description: string
}

const Card = (props: propsType) => {
    return (
        <article
            key={props.id}
            className="
                group
                bg-[#252525]
                border border-white/[0.07]
                rounded-2xl
                overflow-hidden
                hover:-translate-y-2
                hover:border-white/20
                transition-all duration-300
                flex flex-col
            "
        >

            <div className="
                bg-[#303030]
                h-[280px]
                flex items-center justify-center
                p-6
                overflow-hidden
            ">
                <img
                    src={props.image}
                    alt={`Обложка книги ${props.name}`}
                    className="
                        h-full
                        max-w-full
                        object-contain
                        shadow-2xl
                        group-hover:scale-105
                        transition-transform duration-500
                    "
                />
            </div>

            <div className="p-5 flex flex-col flex-1">

                <p className="
                    text-gray-500
                    text-xs
                    tracking-widest
                    uppercase
                ">
                    {props.category}
                </p>

                <h3 className="
                    text-xl
                    font-bold
                    mt-2
                    text-gray-100
                    group-hover:text-white
                    transition
                ">
                    {props.name}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                    {props.author}
                </p>

                <p className="
                    text-gray-400
                    text-sm
                    leading-relaxed
                    mt-5
                    line-clamp-4
                ">
                    {props.description}
                </p>

                <div className="mt-5 flex items-center gap-2">
                    <span className={`
                        w-2 h-2 rounded-full
                        ${props.available ? "bg-gray-200" : "bg-gray-600"}
                    `}></span>

                    <span className={`
                        text-xs
                        ${props.available ? "text-gray-300" : "text-gray-500"}
                    `}>
                        {props.available ? "В наличии" : "Нет в наличии"}
                    </span>
                </div>

                <div className="
                    mt-auto
                    pt-5
                    border-t border-white/10
                    flex items-center justify-between
                ">
                    <span className="text-2xl font-bold text-gray-100">
                        {props.price.toLocaleString("ru-RU")} ₽
                    </span>

                    <Link
                        to="/catalog"
                        className="
                            bg-[#E5E5E5]
                            text-[#171717]
                            px-4 py-2
                            rounded-lg
                            text-sm
                            font-semibold
                            hover:bg-white
                            transition
                        "
                    >
                        Подробнее
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default Card