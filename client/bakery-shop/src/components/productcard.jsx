import { useCart } from "../context/cartcontext";

const ProductCard = ({ product }) => {

    const { addItem } = useCart()
    console.log(product)

    return (

        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

            <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full object-cover"
            />

            <div className="p-5">

                <h2 className="text-xl font-bold">

                    {product.name}

                </h2>

                <p className="text-gray-500 mt-2 line-clamp-2">

                    {product.description}

                </p>

                <div className="mt-2">

                    {product.stock === 0 ? (

                        <span className="bg-red-600 text-white text-sm px-3 py-1 rounded-full">
                            Out of Stock
                        </span>

                    ) : product.stock <= 5 ? (

                        <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full">
                            Only {product.stock} left
                        </span>

                    ) : null}

                </div>

                <div className="flex justify-between items-center mt-5">

                    <h3 className="text-orange-500 text-2xl font-bold">

                        ₹ {product.price}

                    </h3>

                    <button
                        onClick={() => addItem(product)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
                    >

                        Add to Cart

                    </button>

                </div>

            </div>

        </div>

    );

};

export default ProductCard;