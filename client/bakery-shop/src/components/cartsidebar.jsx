import { useCart } from "../context/cartcontext";
import { NavLink } from "react-router-dom";
const CartSidebar = ({ openOrderModal }) => {

    const {
        cartItems,
        increase,
        decrease,
        removeItem,
        total
    } = useCart();

    return (
        

        <div className="bg-white rounded-xl shadow-lg p-5 sticky top-6">
                <NavLink to = "/trackorder">Track your order</NavLink>

            <h2 className="text-2xl font-bold mb-5">
                🛒 Your Cart
            </h2>

            {cartItems.length === 0 ? (

                <div className="text-gray-500 text-center py-10">
                    Your cart is empty
                </div>

            ) : (

                <>
                    <div className="space-y-5">

                        {cartItems.map((item) => (

                            <div key={item.id} className="border-b pb-4">

                                <h3 className="font-semibold">
                                    {item.name}
                                </h3>

                                <p className="text-orange-500 font-bold">
                                    ₹{item.price}
                                </p>

                                <div className="flex items-center justify-between mt-3">

                                    <div className="flex items-center gap-3">

                                        <button
                                            onClick={() => decrease(item.id)}
                                            className="bg-gray-200 px-3 rounded"
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() => increase(item.id)}
                                            className="bg-gray-200 px-3 rounded"
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-red-500"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="mt-8 border-t pt-4">

                        <h3 className="text-lg font-bold">
                            Total
                        </h3>

                        <h2 className="text-2xl text-orange-500 font-bold">
                            ₹{total}
                        </h2>
                    


                        <button
                            onClick={openOrderModal}
                            className="w-full mt-5 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
                        >
                            Place Order
                        </button>

                    </div>

                </>

            )}

        </div>

    );

};

export default CartSidebar;