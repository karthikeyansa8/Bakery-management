import { useCart } from "../context/cartcontext";

const ProductCard = ({ product }) => {

    const {addItem} = useCart()

    return (

        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

            <img
                src={`http://127.0.0.1:8000/${product.image}`}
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

                <div className="flex justify-between items-center mt-5">

                    <h3 className="text-orange-500 text-2xl font-bold">

                        ₹ {product.price}

                    </h3>

                    <button
                        onClick={() => addItem(product)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
                    >

                        Add

                    </button>

                </div>

            </div>

        </div>

    );

};

export default ProductCard;