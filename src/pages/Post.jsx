import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import appwriteService from "../appwrite/config"
import { Button, Container } from "../components"
import parse from "html-react-parser"
import { useSelector } from "react-redux"

export default function Post() {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [deleting, setDeleting] = useState(false)
    const { slug } = useParams()
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    const isAuthor = post && userData ? post.userId === userData.$id : false

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post)
                else navigate("/")
                setLoading(false)
            })
        } else {
            navigate("/")
        }
    }, [slug, navigate])

    const deletePost = async () => {
        if (!window.confirm("Are you sure you want to delete this post?")) return
        setDeleting(true)
        try {
            const status = await appwriteService.deletePost(post.$id)
            if (status) {
                await appwriteService.deleteFile(post.featuredImage)
                navigate("/")
            }
        } catch {
            setDeleting(false)
        }
    }

    const formattedDate = post?.$createdAt
        ? new Date(post.$createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : null

    if (loading) {
        return (
            <div className='min-h-[60vh] flex items-center justify-center'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin' />
                    <p className='text-sm text-gray-500 font-medium'>Loading post...</p>
                </div>
            </div>
        )
    }

    return post ? (
        <div className='min-h-screen bg-gray-50/50'>
            <Container>
                <div className='max-w-3xl mx-auto py-12'>
                    <div className='mb-8'>
                        <Link
                            to='/'
                            className='inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors duration-200 mb-6 group'
                        >
                            <svg className='w-4 h-4 transition-transform group-hover:-translate-x-0.5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
                            </svg>
                            Back to posts
                        </Link>

                        <h1 className='text-4xl font-extrabold text-gray-900 tracking-tight leading-tight'>
                            {post.title}
                        </h1>

                        <div className='flex items-center justify-between mt-4'>
                            {formattedDate && (
                                <time className='text-sm text-gray-400'>{formattedDate}</time>
                            )}
                            {isAuthor && (
                                <div className='flex items-center gap-2'>
                                    <Link to={`/edit-post/${post.$id}`}>
                                        <Button variant='secondary' className='gap-1.5'>
                                            <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' />
                                            </svg>
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button
                                        variant='danger'
                                        onClick={deletePost}
                                        disabled={deleting}
                                        className='gap-1.5'
                                    >
                                        {deleting ? (
                                            <svg className='animate-spin w-3.5 h-3.5' fill='none' viewBox='0 0 24 24'>
                                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
                                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z' />
                                            </svg>
                                        ) : (
                                            <svg className='w-3.5 h-3.5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' />
                                            </svg>
                                        )}
                                        {deleting ? 'Deleting...' : 'Delete'}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    {post.featuredImage && (
                        <div className='mb-10 rounded-2xl overflow-hidden shadow-lg'>
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className='w-full object-cover max-h-[480px]'
                            />
                        </div>
                    )}

                    <article className='
                        prose prose-lg prose-gray max-w-none
                        prose-headings:font-bold prose-headings:tracking-tight
                        prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                        prose-img:rounded-xl prose-img:shadow-md
                        prose-blockquote:border-indigo-400 prose-blockquote:bg-indigo-50/50 prose-blockquote:rounded-r-xl prose-blockquote:py-1
                        prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-indigo-600
                    '>
                        {parse(post.content)}
                    </article>
                </div>
            </Container>
        </div>
    ) : null
}