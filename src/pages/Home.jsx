import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import appwriteService from "../appwrite/config"
import { Container, PostCard } from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) setPosts(posts.documents)
            setLoading(false)
        })
    }, [])

    if (loading) {
        return (
            <div className='min-h-[60vh] flex items-center justify-center'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin' />
                    <p className='text-sm text-gray-500 font-medium'>Loading...</p>
                </div>
            </div>
        )
    }

    if (!authStatus) {
        return (
            <div className='min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-purple-50/30'>
                <Container>
                    <div className='flex flex-col items-center justify-center min-h-[80vh] text-center px-4'>
                        <div className='inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase'>
                            <div className='w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse' />
                            A Modern Blogging Platform
                        </div>

                        <h1 className='text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-3xl'>
                            Write, Share &{' '}
                            <span className='text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600'>
                                Inspire
                            </span>
                        </h1>

                        <p className='mt-6 text-lg text-gray-500 max-w-xl leading-relaxed'>
                            Inkwell is a clean, distraction-free platform for writers who care about their craft. Start reading or share your own story today.
                        </p>

                        <div className='mt-10 flex items-center gap-4'>
                            <Link
                                to='/signup'
                                className='px-7 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5'
                            >
                                Start writing free
                            </Link>
                            <Link
                                to='/login'
                                className='px-7 py-3 bg-white hover:bg-gray-50 text-gray-800 font-semibold rounded-xl border border-gray-200 shadow-sm transition-all duration-200'
                            >
                                Sign in
                            </Link>
                        </div>

                        <div className='mt-16 grid grid-cols-3 gap-8 text-center'>
                            {[
                                { label: 'Clean Editor', icon: '✍️' },
                                { label: 'Instant Publish', icon: '🚀' },
                                { label: 'Your Stories', icon: '📖' },
                            ].map(({ label, icon }) => (
                                <div key={label} className='flex flex-col items-center gap-2'>
                                    <span className='text-2xl'>{icon}</span>
                                    <span className='text-sm font-medium text-gray-600'>{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <div className='min-h-screen bg-gray-50/50'>
                <Container>
                    <div className='py-10'>
                        <div className='mb-8'>
                            <h1 className='text-3xl font-bold text-gray-900 tracking-tight'>Latest Posts</h1>
                        </div>
                        <div className='flex flex-col items-center justify-center py-24 text-center'>
                            <div className='w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4'>
                                <svg className='w-8 h-8 text-indigo-300' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' />
                                </svg>
                            </div>
                            <h3 className='text-lg font-semibold text-gray-900'>No posts yet</h3>
                            <p className='mt-1 text-sm text-gray-500 mb-6'>Be the first to share something.</p>
                            <Link
                                to='/add-post'
                                className='px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-all duration-200'
                            >
                                Write first post
                            </Link>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-gray-50/50'>
            <Container>
                <div className='py-10'>
                    <div className='flex items-center justify-between mb-8'>
                        <div>
                            <h1 className='text-3xl font-bold text-gray-900 tracking-tight'>Latest Posts</h1>
                            <p className='mt-1 text-sm text-gray-500'>{posts.length} stories to read</p>
                        </div>
                        <Link
                            to='/add-post'
                            className='hidden sm:flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-all duration-200'
                        >
                            <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                            </svg>
                            Write Post
                        </Link>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                        {posts.map((post) => (
                            <PostCard key={post.$id} {...post} />
                        ))}
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Home