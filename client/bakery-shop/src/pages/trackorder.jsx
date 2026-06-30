import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const TrackOrder = () => {

    const navigate = useNavigate()

    const [phone, setPhone] = useState("");

    const [orders, setOrders] = useState([]);

    const [error, setError] = useState("");

    const trackOrder = async () => {

        try {

            setError("");

            const response = await api.post("track-order/", {

                phone: phone

            });

            setOrders(response.data);

        }

        catch (err) {

            setOrders([]);

            setError("No Orders Found");

        }

    };

    return (

        <div className="max-w-4xl mx-auto mt-10">

            <div className="bg-white shadow rounded-xl p-6">

                <div className="flex justify-between items-center mb-6">

                    <h1 className="text-3xl font-bold">

                        Track Your Orders

                    </h1>

                    <button

                        onClick={() => navigate("/home")}

                        className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg"

                    >

                        ← Home

                    </button>

                </div>

                <div className="flex gap-3">

                    <input

                        type="text"

                        placeholder="Enter Phone Number"

                        value={phone}

                        onChange={(e) => setPhone(e.target.value)}

                        className="flex-1 border rounded-lg p-3"

                    />

                    <button

                        onClick={trackOrder}

                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-lg"

                    >

                        Track

                    </button>

                </div>

                {

                    error &&

                    <p className="text-red-500 mt-4">

                        {error}

                    </p>

                }

            </div>

            {

                orders.map((order) => (

                    <div

                        key={order.id}

                        className="bg-white shadow rounded-xl p-6 mt-8"

                    >

                        <div className="flex justify-between">

                            <div>

                                <h2 className="text-2xl font-bold">

                                    Order #{order.id}

                                </h2>

                                <p>

                                    <strong>Customer :</strong> {order.customer}

                                </p>

                                <p>

                                    <strong>Phone :</strong> {order.phone}

                                </p>

                            </div>

                            <div className="text-right">

                                <p>

                                    <strong>Status</strong>

                                </p>

                                <span className="text-orange-600 font-bold">

                                    {order.status}

                                </span>

                            </div>

                        </div>

                        <hr className="my-5" />

                        <table className="w-full">

                            <thead>

                                <tr className="border-b">

                                    <th className="text-left p-2">

                                        Product

                                    </th>

                                    <th className="text-left">

                                        Quantity

                                    </th>

                                    <th className="text-left">

                                        Price

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    order.items.map((item) => (

                                        <tr

                                            key={item.id}

                                            className="border-b"

                                        >

                                            <td className="p-2">

                                                {item.product_name}

                                            </td>

                                            <td>

                                                {item.quantity}

                                            </td>

                                            <td>

                                                ₹{item.price}

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                        <div className="text-right mt-5">

                            <h2 className="text-2xl font-bold">

                                Total : ₹{order.total}

                            </h2>

                        </div>

                    </div>

                ))

            }

        </div>

    );

};

export default TrackOrder;