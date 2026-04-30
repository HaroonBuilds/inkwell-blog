import React, { useId } from 'react'

function Select({
    options,
    label,
    className = "",
    error = "",
    ...props
}, ref) {
    const id = useId()

    return (
        <div className='w-full space-y-1.5'>
            {label && (
                <label htmlFor={id} className='block text-sm font-medium text-gray-700'>
                    {label}
                </label>
            )}
            <div className='relative'>
                <select
                    id={id}
                    ref={ref}
                    className={`
                        w-full px-4 py-2.5 rounded-xl text-sm appearance-none
                        bg-gray-50 border transition-all duration-200
                        text-gray-900
                        focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white
                        ${error ? 'border-red-400' : 'border-gray-200'}
                        ${className}
                    `}
                    {...props}
                >
                    {options?.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
                <div className='absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none'>
                    <svg className='w-4 h-4 text-gray-400' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                    </svg>
                </div>
            </div>
            {error && <p className='text-xs text-red-500 font-medium'>{error}</p>}
        </div>
    )
}

export default React.forwardRef(Select)