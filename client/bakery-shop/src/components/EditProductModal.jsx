import { useState } from "react";
import axios from "axios";
import api from "../services/api";

const EditProductModal = ({ product, close, refresh }) => {

    const [name, setName] = useState(product.name);
    const [category, setCategory] = useState(product.category);
    const [description, setDescription] = useState(product.description);
    const [price, setPrice] = useState(product.price);
    const [stock, setStock] = useState(product.stock);
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        if (name) formData.append("name", name);
        if (category) formData.append("category", category);
        if (description) formData.append("description", description);
        if (price) formData.append("price", price);
        if (stock) formData.append("stock", stock);
        if (image) formData.append("image", image);

        // if (image) {

        //     formData.append("image", image);

        // }

        try {

            await api.put(`admin-product/${product.id}/`, formData,
                {
                    withCredentials: true,
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )

            refresh();

            close();

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

            <div className="bg-white w-125 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-6">

                    Edit Product

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    >
                        <option value="Cake">Cake</option>
                        <option value="Bread">Bread</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Cookie">Cookie</option>
                        <option value="Drink">Drink</option>
                    </select>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                    />

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={close}
                            className="bg-gray-500 text-white px-5 py-2 rounded-lg"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg"
                        >
                            Update
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default EditProductModal;