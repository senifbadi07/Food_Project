import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "./cartSlice";
import logo from "./assets/logo.png"
import Footer from "./footer";
import back from "./assets/p-3.jpg"
import { HandThumbDownIcon } from "@heroicons/react/24/solid";
export default function PaymentFormPage() {
    const cartItems = useSelector((state) => state.carts.items || []);
    // Line 9 - REPLACE WITH:
    const total = Array.isArray(cartItems)
        ? cartItems.reduce((sum, item) => sum + (item?.price * item?.quantity || 0), 0)
        : 0;

    const dispatch = useDispatch();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        country: "",
        city: "",
        postalCode: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const emptyField = Object.entries(form).find(([key, value]) => !value);
        if (emptyField) {
            alert(`Please fill out ${emptyField[0]}`);
            return;
        }

        alert(`Payment Successful! Total: ₹${total + 30}`);
        dispatch(clearCart());
    };

    return (
        <div>
            <section
                className="relative h-[200px] md:h-[260px] w-full bg-center bg-cover opacity-50"
                style={{ backgroundImage: `url(${back})` }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 flex items-center h-full">
                    <div className="max-w-7xl mx-auto px-6 text-left">
                        <h1 className="text-4xl md:text-5xl font-bold text-white">Checkout</h1>
                    </div>
                </div>
            </section>
            {/* Main Container */}
            <div className="max-w-7xl mx-auto px-6 py-12 lg:flex lg:gap-12">

                {/* Left: Form */}
                <div className="lg:w-2/3 bg-white p-8">
                    <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {["name", "email", "phone", "country", "city", "postalCode"].map((field) => (
                            <input
                                key={field}
                                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                                name={field}
                                placeholder={`Enter your ${field}`}
                                value={form[field]}
                                onChange={handleChange}
                                className="w-full border-b p-2 focus:outline-none focus:border-red-600 transition"
                                required
                            />
                        ))}
                        <button
                            type="submit"
                            className="bg-red-600 text-white px-6 py-2 rounded mt-4 hover:bg-red-700 transition"
                        >
                            Payment
                        </button>
                    </form>
                </div>

                {/* Right: Total Card */}
                <div className="sm:w-70 h-40 sm:flex sm:justify-end mt-4 sm:mt-10 p-3">
                    <div className="bg-red-100 p-5 shadow w-70 md:w-120">
                        <p className="flex justify-between text-sm mb-0.5">
                            <span>Subtotal:         </span> <span>                       ₹{total}</span>
                        </p>
                        <p className="flex justify-between text-sm mb-0.5">
                            <span>Shipping:        </span> <span>                       ₹30</span>
                        </p>
                        <hr className="my-1 border-gray-300" />
                        <p className="flex justify-between font-semibold text-sm mt-1">
                            <span>Total:</span> <span>₹{total + 30}</span>
                        </p>
                    </div>


                </div>

            </div>

            <Footer />
        </div>

    );
}
