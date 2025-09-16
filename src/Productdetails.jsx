
function Productdetails({ products, handleAddToCart }) {
    return <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-8 bg-gray-50 min-h-screen mt-15">
        {products.map((data) => (
            <div
                key={data.id}
                className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
                <div className="relative w-full h-48">
                    <img
                        src={data.image}
                        alt={data.title}
                        className="w-full h-full object-contain rounded-lg p-4 mt-5"
                    />
                </div>
                <h2 className="mt-4 text-base font-semibold text-gray-800 line-clamp-2 h-14">
                    {data.title}
                </h2>
                <p className="mt-2 text-lg font-bold text-gray-900">₹{data.price}</p>
                <button
                    className={`mt-4 px-4 py-2 rounded-xl w-full font-medium transition-colors duration-300
          ${data.isInCart
                            ? "bg-rose-500 hover:bg-rose-600 text-white"
                            : "bg-blue-600 hover:bg-blue-700 text-white"
                        }`}
                    onClick={() => handleAddToCart(data)}
                >
                    {data.isInCart ? "Remove from Cart" : "Add to Cart"}
                </button>
            </div>
        ))}
    </div>
}

export default Productdetails