import React from 'react'
import { Link } from 'react-router-dom'
import { Logo, Container } from '../index'

function Footer() {
    return (
        <footer className='bg-gray-950 text-gray-400 mt-auto'>
            <Container>
                <div className='py-12 grid grid-cols-1 md:grid-cols-4 gap-10'>
                    <div className='md:col-span-2 space-y-4'>
                        <Logo width='130px' />
                        <p className='text-sm text-gray-500 leading-relaxed max-w-xs'>
                            A platform for writers and readers. Share your thoughts, stories, and ideas with the world.
                        </p>
                    </div>

                    <div>
                        <h4 className='text-white text-sm font-semibold mb-4'>Platform</h4>
                        <ul className='space-y-2.5'>
                            {[['Home', '/'], ['Write a Post', '/add-post'], ['All Posts', '/all-posts']].map(([label, to]) => (
                                <li key={to}>
                                    <Link to={to} className='text-sm text-gray-500 hover:text-white transition-colors duration-200'>
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className='text-white text-sm font-semibold mb-4'>Account</h4>
                        <ul className='space-y-2.5'>
                            {[['Sign In', '/login'], ['Create Account', '/signup']].map(([label, to]) => (
                                <li key={to}>
                                    <Link to={to} className='text-sm text-gray-500 hover:text-white transition-colors duration-200'>
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className='py-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3'>
                    <p className='text-xs text-gray-600'>
                        &copy; {new Date().getFullYear()} Inkwell. Built with React & Appwrite.
                    </p>
                    <div className='flex items-center gap-1.5'>
                        <div className='w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse' />
                        <span className='text-xs text-gray-600'>All systems operational</span>
                    </div>
                </div>
            </Container>
        </footer>
    )
}

export default Footer