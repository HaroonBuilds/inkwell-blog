import React, { useState } from 'react'
import authService from '../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/authSlice'
import { Button, Input, Logo } from './index.js'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'

function Signup() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    const create = async (data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const currentUser = await authService.getCurrentUser()
                if (currentUser) dispatch(login(currentUser))
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20 flex items-center justify-center p-4'>
            <div className='w-full max-w-md'>
                <div className='bg-white rounded-3xl shadow-xl shadow-gray-200/60 border border-gray-100 p-8'>
                    <div className='flex flex-col items-center mb-8'>
                        <Logo width="140px" />
                        <h1 className='mt-6 text-2xl font-bold text-gray-900 tracking-tight'>Create your account</h1>
                        <p className='mt-1.5 text-sm text-gray-500'>Start writing and sharing your stories</p>
                    </div>

                    {error && (
                        <div className='mb-6 flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 text-sm font-medium px-4 py-3 rounded-xl'>
                            <svg className='w-4 h-4 flex-shrink-0' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(create)} className='space-y-4'>
                        <Input
                            label="Full name"
                            placeholder="John Doe"
                            error={errors.name?.message}
                            {...register("name", {
                                required: "Full name is required",
                                minLength: { value: 2, message: "Name must be at least 2 characters" }
                            })}
                        />

                        <Input
                            label="Email address"
                            placeholder="you@example.com"
                            type="email"
                            error={errors.email?.message}
                            {...register("email", {
                                required: "Email is required",
                                validate: {
                                    matchPattern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Please enter a valid email address",
                                }
                            })}
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Minimum 8 characters"
                            error={errors.password?.message}
                            hint="Use at least 8 characters with letters and numbers"
                            {...register("password", {
                                required: "Password is required",
                                minLength: { value: 8, message: "Password must be at least 8 characters" }
                            })}
                        />

                        <div className='pt-2'>
                            <Button
                                type="submit"
                                className="w-full py-3"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className='animate-spin w-4 h-4' fill='none' viewBox='0 0 24 24'>
                                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z' />
                                        </svg>
                                        Creating account...
                                    </>
                                ) : 'Create account'}
                            </Button>
                        </div>
                    </form>

                    <p className='mt-6 text-center text-sm text-gray-500'>
                        Already have an account?{' '}
                        <Link to="/login" className='font-semibold text-indigo-600 hover:text-indigo-700 transition-colors'>
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Signup