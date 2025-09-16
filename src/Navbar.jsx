import { useNavigate } from "react-router-dom";

function Navbar({ addToCart }) {
    const navigate = useNavigate();

    const goToCart = () => {
        navigate("/Cart");
    };

    return <header className="fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 bg-white shadow-md z-50">
        <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
            Elite Cart
        </h1>
        <button
            className="flex items-center gap-2 border border-gray-300 text-gray-800 px-5 py-2 rounded-xl hover:bg-gray-100 transition duration-200"
            onClick={goToCart}
        >
            🛒 Cart
            <span className="ml-1 bg-blue-600 text-white text-sm font-semibold px-2 py-0.5 rounded-full">
                {addToCart}
            </span>
        </button>
    </header>

}

export default Navbar