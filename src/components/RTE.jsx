import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

export default function RTE({ name, control, label, defaultValue = "" }) {
    return (
        <div className='w-full space-y-1.5'>
            {label && (
                <label className='block text-sm font-medium text-gray-700'>{label}</label>
            )}
            <div className='rounded-xl overflow-hidden border border-gray-200 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all duration-200'>
                <Controller
                    name={name || "content"}
                    control={control}
                    render={({ field: { onChange } }) => (
                        <Editor
                            apiKey={import.meta.env.VITE_TINYMCE_API_KEY}  // ✅ ADD THIS
                            initialValue={defaultValue}
                            init={{
                                height: 480,
                                menubar: true,
                                skin: 'oxide',
                                plugins: [
                                    "image", "advlist", "autolink", "lists", "link",
                                    "charmap", "preview", "anchor", "searchreplace",
                                    "visualblocks", "code", "fullscreen", "insertdatetime",
                                    "media", "table", "help", "wordcount",
                                ],
                                toolbar: "undo redo | styles | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image | removeformat",
                                content_style: `
                                    body {
                                        font-family: 'Georgia', serif;
                                        font-size: 16px;
                                        line-height: 1.8;
                                        color: #1f2937;
                                        max-width: 100%;
                                        padding: 16px;
                                    }
                                `,
                                branding: false,
                                resize: false,
                            }}
                            onEditorChange={onChange}
                        />
                    )}
                />
            </div>
        </div>
    )
}