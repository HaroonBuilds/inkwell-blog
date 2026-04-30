import React from "react";

export default function Button({
    children,
    type = "button",
    bgColor = "bg-indigo-600",
    textColor = "text-white",
    className = "",
    variant = "primary",
    ...props
}) {
    const variants = {
        primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40",
        secondary: "bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 shadow-sm",
        danger: "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/25",
        ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
    };

    return (
        <button
            type={type}
            className={`
                inline-flex items-center justify-center gap-2
                px-5 py-2.5 rounded-xl font-semibold text-sm
                transition-all duration-200 ease-out
                focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                disabled:opacity-50 disabled:cursor-not-allowed
                active:scale-[0.98]
                ${variants[variant] || `${bgColor} ${textColor}`}
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}