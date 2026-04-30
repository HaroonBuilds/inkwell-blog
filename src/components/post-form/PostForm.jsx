import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues, formState: { isSubmitting, errors } } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const [imagePreview, setImagePreview] = useState(
        post?.featuredImage ? appwriteService.getFilePreview(post.featuredImage) : null
    );
    const [submitError, setSubmitError] = useState("");

    const submit = async (data) => {
        setSubmitError("");
        try {
            if (post) {
                const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;
                if (file) appwriteService.deleteFile(post.featuredImage);

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : undefined,
                });
                if (dbPost) navigate(`/post/${dbPost.$id}`);
            } else {
                const file = await appwriteService.uploadFile(data.image[0]);
                if (file) {
                    data.featuredImage = file.$id;
                    const dbPost = await appwriteService.createPost({ ...data, userId: userData.$id });
                    if (dbPost) navigate(`/post/${dbPost.$id}`);
                }
            }
        } catch (error) {
            setSubmitError(error.message)
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value.trim().toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
            if (name === "image" && value.image?.[0]) {
                const reader = new FileReader();
                reader.onloadend = () => setImagePreview(reader.result);
                reader.readAsDataURL(value.image[0]);
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                        {post ? "Edit Post" : "Write a New Post"}
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        {post ? "Update your post content and settings" : "Share your story with the world"}
                    </p>
                </div>

                {submitError && (
                    <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {submitError}
                    </div>
                )}

                <form onSubmit={handleSubmit(submit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
                            <Input
                                label="Post Title"
                                placeholder="Enter an engaging title..."
                                error={errors.title?.message}
                                {...register("title", { required: "Title is required" })}
                            />
                            <div className="relative">
                                <Input
                                    label="URL Slug"
                                    placeholder="post-url-slug"
                                    error={errors.slug?.message}
                                    hint="Auto-generated from title. You can customize it."
                                    {...register("slug", { required: "Slug is required" })}
                                    onInput={(e) => {
                                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                                    }}
                                />
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <RTE
                                label="Post Content"
                                name="content"
                                control={control}
                                defaultValue={getValues("content")}
                            />
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
                            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Publish Settings</h2>

                            <Select
                                options={["active", "inactive"]}
                                label="Visibility Status"
                                {...register("status", { required: true })}
                            />

                            <Button
                                type="submit"
                                className="w-full py-3"
                                variant={post ? "secondary" : "primary"}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        {post ? "Updating..." : "Publishing..."}
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={post ? "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" : "M12 19l9 2-9-18-9 18 9-2zm0 0v-8"} />
                                        </svg>
                                        {post ? "Update Post" : "Publish Post"}
                                    </>
                                )}
                            </Button>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
                            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Featured Image</h2>

                            <label className={`
                                block w-full border-2 border-dashed rounded-xl cursor-pointer
                                transition-all duration-200 group
                                ${errors.image ? 'border-red-300 bg-red-50' : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30'}
                            `}>
                                <input
                                    type="file"
                                    accept="image/png, image/jpg, image/jpeg, image/gif"
                                    className="sr-only"
                                    {...register("image", { required: !post })}
                                />
                                {imagePreview ? (
                                    <div className="relative">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-full rounded-xl object-cover max-h-48"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                                            <span className="text-white text-xs font-semibold bg-black/50 px-3 py-1.5 rounded-lg">
                                                Click to change
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="py-8 flex flex-col items-center gap-2 text-gray-400 group-hover:text-indigo-500 transition-colors">
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <div className="text-center">
                                            <p className="text-sm font-medium">Click to upload image</p>
                                            <p className="text-xs mt-0.5">PNG, JPG, GIF supported</p>
                                        </div>
                                    </div>
                                )}
                            </label>

                            {errors.image && (
                                <p className="text-xs text-red-500 font-medium">Featured image is required</p>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}