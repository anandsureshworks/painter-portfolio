"use client";

import { useEffect, useState, useRef } from "react";

interface Painting {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  likes: number;
}

export default function AdminPage() {
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchPaintings();
  }, []);

  async function fetchPaintings() {
    const res = await fetch("/api/paintings");
    if (res.ok) setPaintings(await res.json());
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    if (selected) {
      const url = URL.createObjectURL(selected);
      setPreview(url);
    } else {
      setPreview(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !title || !description || !category) {
      setMessage({ type: "error", text: "All fields are required." });
      return;
    }

    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);

    const res = await fetch("/api/paintings", { method: "POST", body: formData });

    if (res.ok) {
      setMessage({ type: "success", text: "Painting uploaded successfully!" });
      setTitle("");
      setDescription("");
      setCategory("");
      setFile(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchPaintings();
    } else {
      const data = await res.json();
      setMessage({ type: "error", text: data.error || "Upload failed." });
    }

    setUploading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this painting?")) return;

    const res = await fetch(`/api/paintings/${id}`, { method: "DELETE" });

    if (res.ok) {
      setMessage({ type: "success", text: "Painting deleted." });
      fetchPaintings();
    } else {
      setMessage({ type: "error", text: "Failed to delete painting." });
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin — Manage Paintings</h1>

      {message && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
            message.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Upload form */}
      <section className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload New Painting</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 max-h-48 rounded-lg border border-gray-200"
              />
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              placeholder="e.g. landscape, floral, urban"
            />
          </div>
          <button
            type="submit"
            disabled={uploading}
            className="bg-gray-900 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {uploading ? "Uploading..." : "Upload Painting"}
          </button>
        </form>
      </section>

      {/* Existing paintings */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Existing Paintings ({paintings.length})
        </h2>
        {paintings.length === 0 ? (
          <p className="text-gray-500 text-sm">No paintings yet.</p>
        ) : (
          <div className="grid gap-4">
            {paintings.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-4"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">{p.title}</h3>
                  <p className="text-sm text-gray-500 truncate">{p.description}</p>
                  <span className="inline-block mt-1 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                    {p.category}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="flex-shrink-0 text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
