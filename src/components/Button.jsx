import PropTypes from 'prop-types';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
    const baseStyles = "px-6 py-2 rounded-lg font-medium transition duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-primary text-white hover:bg-indigo-700 focus:ring-indigo-500",
        secondary: "bg-secondary text-white hover:bg-amber-600 focus:ring-amber-500",
        outline: "border-2 border-primary text-primary bg-transparent hover:bg-indigo-50 focus:ring-indigo-500",
        ghost: "text-gray-600 hover:bg-gray-100",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost']),
    className: PropTypes.string,
};
