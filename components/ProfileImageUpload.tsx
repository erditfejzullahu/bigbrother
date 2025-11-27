"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Camera, Upload, X } from "lucide-react";
import Image from "next/image";
import { useDialog } from "@/context/DialogContext";

export default function ProfileImageUpload() {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const session = authClient.useSession();
    const { showAlert } = useDialog();

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Client-side validation
        const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
        if (!validTypes.includes(file.type)) {
            showAlert("Vetëm JPEG, PNG, GIF, dhe WebP janë të lejuara");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showAlert("Madhësia e skedarit nuk duhet të kalojë 5MB");
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("image", file);
            formData.append("type", "profile");

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || "Upload failed");
            }

            const data = await response.json();

            // Refresh session to get updated image
            window.location.reload();
        } catch (error: any) {
            showAlert(error.message || "Dështoi ngarkimi i imazhit");
            setPreview(null);
        } finally {
            setUploading(false);
        }
    };

    const currentImage = session.data?.user?.image;

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative">
                <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border-4 border-zinc-700">
                    {preview || currentImage ? (
                        <img
                            src={preview || currentImage || ""}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <Camera className="w-12 h-12 text-zinc-500" />
                    )}
                </div>

                <label
                    htmlFor="profile-upload"
                    className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer transition-colors"
                >
                    {uploading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Upload className="w-5 h-5" />
                    )}
                </label>

                <input
                    id="profile-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleFileSelect}
                    disabled={uploading}
                    className="hidden"
                />
            </div>

            <div className="text-center">
                <p className="text-sm text-zinc-400">
                    Kliko për të ngarkuar foto profili
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                    JPEG, PNG, GIF, WebP (Max 5MB)
                </p>
            </div>
        </div>
    );
}
