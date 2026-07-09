import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const OrderModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate()
    const [message, setMessage] = useState(true)
    const { total, cartItems ,setCartItems} = useCart()
    // const [formData, setFormData] = useState({
    //     name: "",
    //     phone: "",
    //     address: ""
    // });
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [success, setSuccess] = useState('')
    const [error, setError] = useState()

    // const handleChange = (e) => {

    //     setFormData({
    //         ...formData,
    //         [e.target.name]: e.target.value
    //     });

    // };

    const handleSubmit = async (e) => {

        e.preventDefault();


        const payload = {
            "customer": {
                "name": name,
                "phone": phone,
                "address": address
            },
            "items": cartItems.map(items => ({
                'product': items['id'],
                'quantity': items['quantity']
            })),
            "total": total
        }

        console.log(payload)
        try {
            const response = await api.post('orders/', payload)

            const data = await response.data
            console.log(data.message, data.order_id)
            setSuccess(data)
            // console.log(data)

            setMessage(false)

            setName("")
            setPhone("")
            setAddress("")

            setCartItems([])
            
            setTimeout(() => {
                onClose()
            }, 1000);
            
            navigate("/home")
        } catch (error) {
            console.error(`Order Error => ${error}`)
            setError(error.response.data.insuffcient_stock ?
                `${error.response.data.insuffcient_stock} -> InSufficent Stock`: 
                "Order Failed" )
        } finally {
            // setFormData({})

        }
    };

    if (!isOpen) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">

                {/* Header */}

                <div className="flex justify-between items-center border-b px-6 py-4">

                    <h2 className="text-2xl font-bold"> Customer Details </h2>

                    <button onClick={onClose} className="text-2xl" > × </button>

                </div>

                {/* Body */}

                <form onSubmit={handleSubmit} className="p-6 space-y-5" >
                    <div>
                        <label className="font-semibold"> Customer Name </label>

                        <input

                            type="text"

                            name="name"

                            value={name}

                            onChange={(e) => setName(e.target.value)}

                            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"

                            placeholder="Enter your name"

                            required

                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Phone Number

                        </label>

                        <input

                            type="tel"

                            name="phone"

                            value={phone}

                            onChange={(e) => setPhone(e.target.value)}

                            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"

                            placeholder="9876543210"

                            required

                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Address

                        </label>

                        <textarea

                            rows="4"

                            name="address"

                            value={address}

                            onChange={(e) => setAddress(e.target.value)}

                            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"

                            placeholder="Optional"

                        />

                    </div>

                    {success && (
                        <p className="text-green-600">{success.message}</p>
                    )}

                    {error && (
                        <p className="text-red-600">{error}</p>
                    )}

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={onClose}

                            className="px-5 py-2 rounded-lg border"

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg"

                        >

                            Confirm Order

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default OrderModal;