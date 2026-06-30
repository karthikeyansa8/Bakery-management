import { useEffect, useState } from "react";
import api from "../services/api";

const Dashboard = () => {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await api.get('dashboard/');
            
            const data = response.data

            setDashboard(data);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <h2 className="text-center text-xl">

                Loading...

            </h2>

        );

    }

    return (

        <div>

            <h1 className="text-3xl font-bold mb-8">

                Dashboard

            </h1>

            <div className="grid grid-cols-3 gap-6">

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-gray-500">

                        Total Orders

                    </h2>

                    <h1 className="text-4xl font-bold mt-3">

                        {dashboard.total_orders}

                    </h1>

                </div>

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-gray-500">

                        Pending Orders

                    </h2>

                    <h1 className="text-4xl font-bold text-yellow-500 mt-3">

                        {dashboard.pending_orders}

                    </h1>

                </div>

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-gray-500">

                        Completed Orders

                    </h2>

                    <h1 className="text-4xl font-bold text-green-500 mt-3">

                        {dashboard.completed_orders}

                    </h1>

                </div>

            </div>

            <div className="bg-white rounded-xl shadow mt-8">

                <div className="p-5 border-b">

                    <h2 className="text-2xl font-bold">

                        Recent Orders

                    </h2>

                </div>

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-4 text-left">

                                Order ID

                            </th>

                            <th className="text-left">

                                Customer

                            </th>

                            <th className="text-left">

                                Total

                            </th>

                            <th className="text-left">

                                Status

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            dashboard.recent_orders.map(order => (

                                <tr
                                    key={order.id}
                                    className="border-b"
                                >

                                    <td className="p-4">

                                        #{order.id}

                                    </td>

                                    <td>

                                        {order.customer}

                                    </td>

                                    <td>

                                        ₹{order.total}

                                    </td>

                                    <td>

                                        <span
                                            className={`px-3 py-1 rounded-full text-white

                                                ${order.status === "Pending" ? "bg-yellow-500" : ""}

                                                ${order.status === "Completed" ? "bg-green-500" : ""}

                                                ${order.status === "Preparing" ? "bg-blue-500" : ""}

                                                ${order.status === "Cancelled" ? "bg-red-500" : ""}

                                            `}
                                        >

                                            {order.status}

                                        </span>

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

export default Dashboard;