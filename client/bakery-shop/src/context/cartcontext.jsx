import { createContext, useContext, useState , useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {

        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];

    });


     useEffect(() => {

        localStorage.setItem(
            "cart",
            JSON.stringify(cartItems)
        );

    }, [cartItems]);

    const addItem = (product) => {

        const exists = cartItems.find(item => item.id === product.id);

        if (exists) {

            setCartItems(prev => 

                prev.map(item =>

                    item.id === product.id

                        ? { ...item, quantity: item.quantity + 1 }

                        : item

                )

            );

        }

        else {

            setCartItems([

                ...cartItems,

                {

                    ...product,

                    quantity: 1

                }

            ]);

        }

    };

    const increase = (id) => {

        setCartItems(prev => 

            prev.map(item =>

                item.id === id

                    ? {

                        ...item,

                        quantity: item.quantity + 1

                    }

                    : item

            )

        );

    };

    const decrease = (id) => {

        setCartItems(prev => 

            prev.map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        } : item

                ).filter(item => item.quantity > 0)

        );

    };

    const removeItem = (id) => {

        setCartItems(prev =>

            prev.filter(item => item.id !== id)

        );

    };

    const total = cartItems.reduce(

        (sum, item) => sum + item.price * item.quantity,

        0

    );

    return (

        <CartContext.Provider

            value={{

                cartItems,

                setCartItems,

                addItem,

                increase,

                decrease,

                removeItem,

                total

            }}

        >

            {children}

        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);