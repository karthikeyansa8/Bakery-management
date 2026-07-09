import { useState } from "react";
import axios from "axios";
import api from "../services/api";

const AddProductModal = ({ close, refresh }) => {

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState(null);
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        if (name) formData.append("name", name);
        if (category) formData.append("category", category);
        if (description) formData.append("description", description);
        if (price) formData.append("price", price);
        if (stock) formData.append("stock", stock);
        if (image) formData.append("image", image);

        try {
            setLoading(true)

            const response = await api.post("admin-product/", formData,

                {
                    withCredentials: true,
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }

            );

            const data = await response.data

            setSuccess(data)

            setTimeout(() => {
                refresh();
                close();
                
            }, 1000);

        }

        catch (error) {

            console.log(error);
            setError(error.response.data)
            setLoading(false)

        }finally{
            setLoading(false)
        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">

            <div className="bg-white w-125 rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-6">

                    Add Product

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        placeholder="Product Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Cake">Cake</option>
                        <option value="Bread">Bread</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Cookie">Cookie</option>
                        <option value="Drink">Drink</option>
                    </select>

                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="number"
                        placeholder="Stock"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                        className="w-full"
                    />


                     <div>
                        {success && (
                        <p className="text-green-600">{success.message}</p>
                    )}

                    {error && (
                        <p className="text-red-600">{error.error}</p>
                    )}

                    </div>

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
                            className="bg-orange-500 text-white px-5 py-2 rounded-lg"
                            disabled = {loading}
                        >
                            {loading ? "Loading..." : "Save"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default AddProductModal;