import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function AuthLayout({ children, authentication = true }) {
    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        if (authentication && authStatus !== authentication) {
            navigate("/login")
        } else if (!authentication && authStatus !== authentication) {
            navigate("/")
        }
        setLoader(false)
    }, [authStatus, navigate, authentication])

    if (loader) {
        return (
            <div className='min-h-screen flex items-center justify-center bg-gray-50'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin' />
                    <p className='text-sm text-gray-500 font-medium'>Loading...</p>
                </div>
            </div>
        )
    }

    return <>{children}</>
}