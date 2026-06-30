import Header from "../components/header"
import Footer from "../components/footer"
import ProductCard from "../components/productcard"
import CartSidebar from "../components/cartsidebar"
import { useState, useEffect } from "react"
import OrderModal from "../components/orderform"
import api from "../services/api"
import TrackOrder from "./trackorder"
import { NavLink } from "react-router-dom"

const CustomerHome = () => {
    const [openModal, setOpenModal] = useState(false);

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        loadProducts();

    }, []);

    const loadProducts = async () => {

        try {
            setLoading(true)
            const response = await api.get("products/")

            setProducts(response.data);
        }

        catch (error) {
            console.log(error);
        }

        finally {
            setLoading(false);
        }

    };

    const addToCart = (id) => {
        console.log("Product:", id);
    };

    return (

        <>
            <Header />

            <main className="max-w-7xl mx-auto px-6 py-8">

                <div className="grid lg:grid-cols-4 gap-8">

                    <div className="lg:col-span-3">

                        <div className="flex justify-between items-center bg-orange-50 border border-orange-200 rounded-xl p-5 mb-8">

                            <div>

                                <h1 className="text-3xl font-bold text-gray-800">

                                    Fresh Bakery Products

                                </h1>

                                <p className="text-gray-600 mt-1">

                                    Order your favorite bakery items and track your orders anytime.

                                </p>

                            </div>

                            <NavLink

                                to="/trackorder"

                                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition"

                            >

                                📦 Track Your Order

                            </NavLink>

                        </div>

                        {
                            loading ?
                                (
                                    <div className="text-center text-xl">
                                        Loading Products...
                                    </div>
                                ) : (
                                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {
                                            products.map(product => (
                                                <ProductCard
                                                    key={product.id}
                                                    product={product}
                                                />
                                            ))
                                        }
                                    </div>
                                )
                        }
                    </div>
                    <div>

                        <CartSidebar openOrderModal={() => setOpenModal(true)} />

                    </div>


                    <div>
                        <OrderModal
                            isOpen={openModal}
                            onClose={() => setOpenModal(false)}
                        />
                    </div>

                </div>

            </main>

            <Footer />

        </>

    );
}

export default CustomerHome