import { useEffect, useState } from "react";
import axios from "axios";
import api from "../services/api";
import AddProductModal from "../components/AddProductModal";
import EditProductModal from "../components/EditProductModal";

const Products = () => {

    const [products, setProducts] = useState([]);

    const [showAdd, setShowAdd] = useState(false);

    const [showEdit, setShowEdit] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const response = await api.get("admin-product/");

            setProducts(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const deleteProduct = async (id) => {

        const confirmDelete = window.confirm("Delete this product?");

        if (!confirmDelete) return;

        try {

            await api.delete(`admin-product/${id}/`);

            fetchProducts();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">

                    Product Management

                </h1>

                <button

                    onClick={() => setShowAdd(true)}

                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg"

                >

                    + Add Product

                </button>

            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-4">Image</th>

                            <th>Name</th>

                            <th>Category</th>

                            <th>Price</th>

                            <th>Stock</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            products.map((product) => (

                                <tr

                                    key={product.id}

                                    className="border-b"

                                >

                                    <td className="p-3">

                                        <img

                                            src={`http://127.0.0.1:8000${product.image}`}

                                            alt={product.name}

                                            className="w-16 h-16 rounded object-cover"

                                        />

                                    </td>

                                    <td>{product.name}</td>

                                    <td>{product.category}</td>

                                    <td>₹{product.price}</td>

                                    <td>{product.stock}</td>

                                    <td>

                                        <button

                                            onClick={() => {

                                                setSelectedProduct(product);

                                                setShowEdit(true);

                                            }}

                                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"

                                        >

                                            Edit

                                        </button>

                                        <button

                                            onClick={() => deleteProduct(product.id)}

                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"

                                        >

                                            Delete

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {

                showAdd &&

                <AddProductModal

                    close={() => setShowAdd(false)}

                    refresh={fetchProducts}

                />

            }

            {

                showEdit &&

                <EditProductModal

                    product={selectedProduct}

                    close={() => setShowEdit(false)}

                    refresh={fetchProducts}

                />

            }

        </div>

    );

};

export default Products;