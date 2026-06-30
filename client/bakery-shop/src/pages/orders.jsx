import { useEffect, useState } from "react";
import api from "../services/api";

const Orders = () => {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const response = await api.get("admin-order/");

            const data = response.data

            setOrders(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const updateStatus = async (id, status) => {

        try {

            await api.patch(`admin-order/${id}/`, {

                status: status

            });

            fetchOrders();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">

                Orders

            </h1>

            <div className="bg-white shadow rounded-xl overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-4">Order ID</th>

                            <th>Customer</th>

                            <th>Products</th>

                            <th>Total</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map((order) => (

                                <tr
                                    key={order.id}
                                    className="border-b"
                                >

                                    <td className="p-4">

                                        #{order.id}

                                    </td>

                                    <td>

                                        {order.customer_name}

                                    </td>

                                    <td>

                                        {

                                            order.items.map((item) => (

                                                <div key={item.id}>

                                                    {item.product_name}

                                                    {" x "}

                                                    {item.quantity}

                                                </div>

                                            ))

                                        }

                                    </td>

                                    <td>

                                        ₹{order.total}

                                    </td>

                                    <td>

                                        <select

                                            defaultValue={order.status}

                                            onChange={(e) => {

                                                order.status = e.target.value;

                                            }}

                                            className="border rounded px-3 py-2"

                                        >

                                            <option>Pending</option>

                                            <option>Preparing</option>

                                            <option>Completed</option>

                                            <option>Cancelled</option>

                                        </select>

                                    </td>

                                    <td>

                                        <button

                                            onClick={() => updateStatus(

                                                order.id,

                                                order.status

                                            )}

                                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded"

                                        >

                                            Update

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default Orders;