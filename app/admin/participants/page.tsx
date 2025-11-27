"use client";

import { useState, useEffect } from "react";
import { Trash2, Edit2, Plus, Save, X, Upload } from "lucide-react";

interface Participant {
    id: string;
    name: string;
    image: string | null;
}

export default function ParticipantsPage() {
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Form states
    const [newName, setNewName] = useState("");
    const [newImage, setNewImage] = useState("");

    // Edit states
    const [editName, setEditName] = useState("");
    const [editImage, setEditImage] = useState("");

    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchParticipants();
    }, []);

    const fetchParticipants = async () => {
        try {
            const res = await fetch("/api/admin/participants");
            if (res.ok) {
                const data = await res.json();
                setParticipants(data);
            }
        } catch (error) {
            console.error("Failed to fetch participants", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean = false) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/admin/upload", {
                method: "POST",
                body: formData,
            });
            if (res.ok) {
                const data = await res.json();
                if (isEdit) {
                    setEditImage(data.url);
                } else {
                    setNewImage(data.url);
                }
            }
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch("/api/admin/participants", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newName, image: newImage }),
            });
            if (res.ok) {
                const created = await res.json();
                setParticipants([...participants, created]);
                setNewName("");
                setNewImage("");
            }
        } catch (error) {
            console.error("Failed to create participant", error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure? This will delete all votes and comments associated with this participant.")) return;

        try {
            const res = await fetch(`/api/admin/participants/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setParticipants(participants.filter(p => p.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete participant", error);
        }
    };

    const startEdit = (p: Participant) => {
        setEditingId(p.id);
        setEditName(p.name);
        setEditImage(p.image || "");
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditName("");
        setEditImage("");
    };

    const handleUpdate = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/participants/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: editName, image: editImage }),
            });
            if (res.ok) {
                const updated = await res.json();
                setParticipants(participants.map(p => p.id === id ? updated : p));
                setEditingId(null);
            }
        } catch (error) {
            console.error("Failed to update participant", error);
        }
    };

    if (loading) return <div>Loading participants...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Participants Management</h1>

            {/* Create Form */}
            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 mb-8">
                <h2 className="text-lg font-semibold mb-4">Add New Participant</h2>
                <form onSubmit={handleCreate} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="block text-sm text-zinc-400 mb-1">Name</label>
                        <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                            placeholder="Participant Name"
                            required
                        />
                    </div>
                    <div className="flex-1 w-full">
                        <label className="block text-sm text-zinc-400 mb-1">Image URL or Upload</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newImage}
                                onChange={(e) => setNewImage(e.target.value)}
                                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                                placeholder="/uploads/..."
                            />
                            <label className="bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-center">
                                <Upload className="w-5 h-5 text-zinc-400" />
                                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, false)} disabled={uploading} />
                            </label>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 w-full md:w-auto justify-center"
                        disabled={uploading}
                    >
                        <Plus className="w-4 h-4" /> Add
                    </button>
                </form>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {participants.map((p) => (
                    <div key={p.id} className="bg-zinc-900 rounded-xl border border-zinc-800 p-4 flex items-center gap-4">
                        {editingId === p.id ? (
                            <div className="flex-1 flex flex-col gap-2">
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-sm text-white w-full"
                                    placeholder="Name"
                                />
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={editImage}
                                        onChange={(e) => setEditImage(e.target.value)}
                                        className="bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-400 flex-1"
                                        placeholder="Image URL"
                                    />
                                    <label className="bg-zinc-800 hover:bg-zinc-700 px-2 py-1 rounded cursor-pointer transition-colors">
                                        <Upload className="w-3 h-3 text-zinc-400" />
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, true)} disabled={uploading} />
                                    </label>
                                </div>
                                <div className="flex gap-2 mt-1 justify-end">
                                    <button onClick={() => handleUpdate(p.id)} className="bg-green-600/20 text-green-400 p-1.5 rounded hover:bg-green-600/30">
                                        <Save className="w-4 h-4" />
                                    </button>
                                    <button onClick={cancelEdit} className="bg-zinc-800 text-zinc-400 p-1.5 rounded hover:bg-zinc-700">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 rounded-full bg-zinc-800 overflow-hidden shrink-0">
                                    {p.image && <img src={p.image} alt={p.name} className="w-full h-full object-cover" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold truncate">{p.name}</h3>
                                    <p className="text-xs text-zinc-500 truncate">{p.image}</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <button
                                        onClick={() => startEdit(p)}
                                        className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-blue-400 transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
