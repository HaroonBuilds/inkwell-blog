import React, { useState, useEffect } from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config"

function AllPosts() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) setPosts(posts.documents)
            setLoading(false)
        })
    }, [])

    if (loading) {
        return (
            <div className='min-h-[60vh] flex items-center justify-center'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin' />
                    <p className='text-sm text-gray-500 font-medium'>Loading posts...</p>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-gray-50/50'>
            <Container>
                <div className='py-10'>
                    <div className='mb-8'>
                        <h1 className='text-3xl font-bold text-gray-900 tracking-tight'>All Posts</h1>
                        <p className='mt-1.5 text-gray-500 text-sm'>
                            {posts.length} {posts.length === 1 ? 'post' : 'posts'} published
                        </p>
                    </div>

                    {posts.length === 0 ? (
                        <div className='flex flex-col items-center justify-center py-24 text-center'>
                            <div className='w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4'>
                                <svg className='w-8 h-8 text-indigo-300' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                </svg>
                            </div>
                            <h3 className='text-lg font-semibold text-gray-900'>No posts yet</h3>
                            <p className='mt-1 text-sm text-gray-500'>Be the first to write something.</p>
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                            {posts.map((post) => (
                                <PostCard key={post.$id} {...post} />
                            ))}
                        </div>
                    )}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts