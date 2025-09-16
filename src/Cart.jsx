import { useEffect, useState } from "react";

const Cart = ({ addToCart, handleDelete }) => {
    const [cart, setCart] = useState(addToCart);

    useEffect(() => {
        setCart(addToCart)
    }, [addToCart])

    const total = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

    const handleIncrease = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecrease = (prod) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === prod.id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-6 mt-15">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold mb-6 border-b pb-4">🛒 Cart Details</h2>

                {cart.length > 0 ? (
                    <div className="space-y-4">
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-sm"
                            >
                                <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-gray-600">₹{item.price}</p>
                                    <div className="flex items-center gap-4 mt-2">
                                        <button
                                            onClick={() => handleDecrease(item)}
                                            className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                                            disabled={item.quantity === 1}
                                        >
                                            −
                                        </button>
                                        <span className="text-sm font-semibold">{item.quantity}</span>
                                        <button
                                            onClick={() => handleIncrease(item.id)}
                                            className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end">
                                    <p className="font-bold">₹{(item.price * item.quantity).toFixed(2)}</p>
                                    <button
                                        onClick={() => handleDelete(item)}
                                        className="mt-2 px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500 text-lg">Your cart is empty 🛍️</p>
                )}
                {cart.length > 0 && (
                    <div className="mt-6 border-t pt-4 space-y-2">
                        <div className="flex justify-between text-lg font-medium">
                            <span>Total Products</span>
                            <span>{cart.length}</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium">
                            <span>Subtotal</span>
                            <span>₹{total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-medium text-green-600">
                            <span>Discount (10%)</span>
                            <span>- ₹{(total * 0.1).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold border-t pt-3">
                            <span>Final Total</span>
                            <span>₹{(total - total * 0.1).toFixed(2)}</span>
                        </div>
                    </div>
                )}
                <div className="mt-6 flex justify-end gap-4">
                    <button
                        className="px-5 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                        onClick={() => window.history.back()}
                    >
                        Continue Shopping
                    </button>
                    {cart.length > 0 && (
                        <button
                            onClick={() => alert("Proceeding to checkout...")}
                            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                            Checkout
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Cart