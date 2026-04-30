import React, { useId } from 'react'

const Input = React.forwardRef(function Input({
    label,
    type = "text",
    className = "",
    error = "",
    hint = "",
    icon: Icon,
    ...props
}, ref) {
    const id = useId()

    return (
        <div className='w-full space-y-1.5'>
            {label && (
                <label
                    htmlFor={id}
                    className='block text-sm font-medium text-gray-700'
                >
                    {label}
                </label>
            )}
            <div className='relative'>
                {Icon && (
                    <div className='absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none'>
                        <Icon className='w-4 h-4 text-gray-400' />
                    </div>
                )}
                <input
                    type={type}
                    id={id}
                    ref={ref}
                    className={`
                        w-full px-4 py-2.5 rounded-xl text-sm
                        bg-gray-50 border transition-all duration-200
                        text-gray-900 placeholder-gray-400
                        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white
                        ${error ? 'border-red-400 bg-red-50 focus:ring-red-400' : 'border-gray-200'}
                        ${Icon ? 'pl-10' : ''}
                        ${className}
                    `}
                    {...props}
                />
            </div>
            {error && <p className='text-xs text-red-500 font-medium'>{error}</p>}
            {hint && !error && <p className='text-xs text-gray-400'>{hint}</p>}
        </div>
    )
})

export default Input