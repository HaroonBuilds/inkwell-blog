import React from 'react'
import appwriteService from "../appwrite/config"
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage, author, $createdAt }) {
    const formattedDate = $createdAt
        ? new Date($createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : null

    return (
        <Link to={`/post/${$id}`} className='group block'>
            <article className='
                bg-white rounded-2xl overflow-hidden
                border border-gray-100
                shadow-sm hover:shadow-xl hover:shadow-gray-200/60
                transition-all duration-300 ease-out
                hover:-translate-y-1
            '>
                <div className='aspect-[16/9] overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50'>
                    {featuredImage ? (
                        <img
                            src={appwriteService.getFilePreview(featuredImage)}
                            alt={title}
                            className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                        />
                    ) : (
                        <div className='w-full h-full flex items-center justify-center'>
                            <svg className='w-12 h-12 text-indigo-200' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
                            </svg>
                        </div>
                    )}
                </div>

                <div className='p-5'>
                    <h2 className='
                        text-base font-semibold text-gray-900 leading-snug
                        group-hover:text-indigo-600 transition-colors duration-200
                        line-clamp-2 mb-3
                    '>
                        {title}
                    </h2>

                    <div className='flex items-center justify-between'>
                        {author && (
                            <div className='flex items-center gap-2'>
                                <div className='w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold'>
                                    {author.charAt(0).toUpperCase()}
                                </div>
                                <span className='text-xs text-gray-500 font-medium'>{author}</span>
                            </div>
                        )}
                        {formattedDate && (
                            <span className='text-xs text-gray-400'>{formattedDate}</span>
                        )}
                    </div>
                </div>
            </article>
        </Link>
    )
}

export default PostCard