import React, { useCallback, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        control,
        getValues,
        formState: { isSubmitting, errors },
    } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status ?? true,
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const [imagePreview, setImagePreview] = useState(null);
    const [submitError, setSubmitError] = useState("");

    const statusValue = watch("status");

    // ✅ FIX: load existing image properly
    useEffect(() => {
        if (post?.featuredImage) {
            const url = appwriteService.getFilePreview(post.featuredImage);
            setImagePreview(url);
        } else {
            setImagePreview(null);
        }
    }, [post]);

    const submit = async (data) => {
        setSubmitError("");

        try {
            data.status = data.status === true || data.status === "true";

            const imageFile = data.image?.[0];

            if (!imageFile && !post) {
                throw new Error("Featured image is required");
            }

            let file = null;

            if (imageFile) {
                file = await appwriteService.uploadFile(imageFile);
            }

            if (post) {
                if (file) {
                    await appwriteService.deleteFile(post.featuredImage);
                }

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : post.featuredImage,
                });

                if (dbPost) navigate(`/post/${dbPost.$id}`);
            } else {
                if (file) {
                    const dbPost = await appwriteService.createPost({
                        ...data,
                        featuredImage: file.$id,
                        userId: userData.$id,
                    });

                    if (dbPost) navigate(`/post/${dbPost.$id}`);
                }
            }
        } catch (error) {
            setSubmitError(error.message);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-")
                .slice(0, 36);
        return "";
    }, []);

    // ✅ FIX: better file preview + slug handling
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), {
                    shouldValidate: true,
                });
            }

            if (name === "image" && value.image?.[0]) {
                const file = value.image[0];
                const url = URL.createObjectURL(file);
                setImagePreview(url);
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <div className="min-h-screen bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-4 py-10">

                {/* Error */}
                {submitError && (
                    <div className="mb-4 text-red-600 text-sm">
                        {submitError}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit(submit)}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >

                    {/* LEFT */}
                    <div className="lg:col-span-2 space-y-4">

                        <Input
                            label="Title"
                            {...register("title", { required: "Title required" })}
                            error={errors.title?.message}
                        />

                        <Input
                            label="Slug"
                            {...register("slug", { required: "Slug required" })}
                            onInput={(e) =>
                                setValue(
                                    "slug",
                                    slugTransform(e.target.value),
                                    { shouldValidate: true }
                                )
                            }
                        />

                        <RTE
                            label="Content"
                            name="content"
                            control={control}
                            defaultValue={getValues("content")}
                        />
                    </div>

                    {/* RIGHT */}
                    <div className="space-y-4">

                        {/* STATUS */}
                        <div>
                            <button
                                type="button"
                                onClick={() => setValue("status", true)}
                                className={`p-2 w-full ${statusValue ? "bg-green-500 text-white" : "bg-gray-200"}`}
                            >
                                Active
                            </button>

                            <button
                                type="button"
                                onClick={() => setValue("status", false)}
                                className={`p-2 w-full mt-2 ${!statusValue ? "bg-gray-600 text-white" : "bg-gray-200"}`}
                            >
                                Draft
                            </button>
                        </div>

                        {/* IMAGE */}
                        <div>
                            <input
                                type="file"
                                accept="image/*"
                                {...register("image", { required: !post })}
                            />

                            {imagePreview && (
                                <img
                                    src={imagePreview}
                                    alt="preview"
                                    className="mt-3 rounded-lg w-full object-cover"
                                />
                            )}
                        </div>

                        {/* SUBMIT */}
                        <Button type="submit" disabled={isSubmitting}>
                            {post ? "Update" : "Publish"}
                        </Button>

                    </div>
                </form>
            </div>
        </div>
    );
}