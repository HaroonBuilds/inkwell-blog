import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Logo, LogoutBtn, Container } from '../index'

function Header() {
    const authStatus = useSelector(state => state.auth.status)
    const navigate = useNavigate()
    const location = useLocation()
    const [mobileOpen, setMobileOpen] = useState(false)

    const navLinks = [
        { name: 'Home', slug: '/', always: true },
        { name: 'Login', slug: '/login', active: !authStatus },
        { name: 'Sign Up', slug: '/signup', active: !authStatus },
        { name: 'My Posts', slug: '/all-posts', active: authStatus },
        { name: 'Write', slug: '/add-post', active: authStatus },
    ]

    const isActive = (slug) => location.pathname === slug

    return (
        <header className='sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100'>
            <Container>
                <div className='flex items-center justify-between h-16'>
                    <Link to='/' className='flex-shrink-0'>
                        <Logo width='130px' />
                    </Link>

                    <nav className='hidden md:flex items-center gap-1'>
                        {navLinks.map((item) =>
                            (item.always || item.active) && (
                                <Link
                                    key={item.name}
                                    to={item.slug}
                                    className={`
                                        px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                                        ${isActive(item.slug)
                                            ? 'bg-indigo-50 text-indigo-600'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }
                                    `}
                                >
                                    {item.name}
                                </Link>
                            )
                        )}
                    </nav>

                    <div className='hidden md:flex items-center gap-2'>
                        {authStatus ? (
                            <LogoutBtn />
                        ) : (
                            <Link
                                to='/login'
                                className='px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-sm shadow-indigo-500/20'
                            >
                                Get started
                            </Link>
                        )}
                    </div>

                    <button
                        className='md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors'
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label='Toggle menu'
                    >
                        {mobileOpen ? (
                            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                            </svg>
                        ) : (
                            <svg className='w-5 h-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
                            </svg>
                        )}
                    </button>
                </div>

                {mobileOpen && (
                    <div className='md:hidden pb-4 space-y-1 border-t border-gray-100 pt-3'>
                        {navLinks.map((item) =>
                            (item.always || item.active) && (
                                <Link
                                    key={item.name}
                                    to={item.slug}
                                    onClick={() => setMobileOpen(false)}
                                    className={`
                                        block px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                                        ${isActive(item.slug)
                                            ? 'bg-indigo-50 text-indigo-600'
                                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                                        }
                                    `}
                                >
                                    {item.name}
                                </Link>
                            )
                        )}
                        {authStatus && (
                            <div className='pt-2 border-t border-gray-100'>
                                <LogoutBtn />
                            </div>
                        )}
                    </div>
                )}
            </Container>
        </header>
    )
}

export default Header