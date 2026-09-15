import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Image as ImageIcon } from "lucide-react";
import { CategoryAPI, AdminAPI } from "../../api/services";

const artTypes = ["giftbox", "mug", "frame", "cushion", "lamp", "keychain", "diary", "dome"];
const emptyForm = { id: "", name: "", tagline: "", image_url: "", art_type: "giftbox", sort_order: 0 };

export default function AdminCategories() {
  const [categories, setCategories] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  const load = () => CategoryAPI.list().then((res) => setCategories(res.data));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(emptyForm); setEditingId(null); setSelectedFile(null); setShowForm(true); setError(""); };
  const openEdit = (c) => { setForm({ id: c.id, name: c.name, tagline: c.tagline || "", image_url: c.image_url || "", art_type: c.type, sort_order: 0 }); setEditingId(c.id); setSelectedFile(null); setShowForm(true); setError(""); };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      let categoryId = editingId || form.id;

      if (editingId) {
        await AdminAPI.categories.update(editingId, {
          name: form.name,
          tagline: form.tagline,
          image_url: form.image_url,
          art_type: form.art_type,
        });
      } else {
        const created = await AdminAPI.categories.create({ ...form, image_url: form.image_url || undefined });
        categoryId = created?.data?.id || form.id;
      }

      if (selectedFile) {
        const formData = new FormData();
        formData.append("image", selectedFile);
        await AdminAPI.categories.upload(categoryId, formData);
      }

      setShowForm(false);
      setSelectedFile(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  const onDelete = async (id) => {
    if (!confirm("Deactivate this category?")) return;
    await AdminAPI.categories.remove(id);
    load();
  };

  const onRemoveImage = async (id) => {
    if (!confirm("Remove this category image?")) return;
    await AdminAPI.categories.removeImage(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Categories</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-rosewood-900 text-white px-4 py-2 rounded-lg text-sm hover:bg-gold-600 transition-colors">
          <Plus size={16} /> Add Category
        </button>
      </div>

      {categories === null ? (
        <div className="h-48 rounded-xl bg-gray-100 animate-pulse" />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {categories.map((c) => (
            <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-4 flex justify-between items-start gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {c.image_url ? (
                  <img src={`${(import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, "")}${c.image_url}`} alt={c.name} className="w-14 h-14 object-cover rounded-lg border border-gray-200 bg-gray-50" />
                ) : (
                  <div className="w-14 h-14 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-400">
                    <ImageIcon size={18} />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-medium truncate">{c.name}</p>
                  <p className="text-sm text-gray-500 truncate">{c.tagline}</p>
                  <p className="text-xs text-gray-400 mt-1">art_type: {c.type} · id: {c.id}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(c)} className="text-gray-500 hover:text-rosewood-900"><Pencil size={15} /></button>
                {c.image_url && <button onClick={() => onRemoveImage(c.id)} className="text-gray-500 hover:text-red-600" title="Remove image"><Trash2 size={15} /></button>}
                <button onClick={() => onDelete(c.id)} className="text-gray-500 hover:text-red-600"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">{editingId ? "Edit Category" : "New Category"}</h3>
              <button onClick={() => setShowForm(false)}><X size={20} /></button>
            </div>
            {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
            <form onSubmit={onSubmit} className="space-y-3">
              {!editingId && <input name="id" required placeholder="Category ID (e.g. anklets)" value={form.id} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />}
              <input name="name" required placeholder="Display name" value={form.name} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              <input name="tagline" placeholder="Tagline" value={form.tagline} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              <input name="image_url" placeholder="Or paste image URL" value={form.image_url} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              <label className="block">
                <span className="text-sm text-gray-600 mb-1 block">Upload image</span>
                <input type="file" accept="image/*" onChange={(e) => setSelectedFile(e.target.files?.[0] || null)} className="w-full text-sm" />
              </label>
              {(form.image_url || selectedFile) && (
                <div className="rounded-lg border border-gray-200 p-2 bg-gray-50 flex items-center justify-center">
                  <img
                    src={selectedFile ? URL.createObjectURL(selectedFile) : (form.image_url.startsWith("http") ? form.image_url : `${(import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, "")}${form.image_url}`)}
                    alt="Category preview"
                    className="h-24 w-24 object-cover rounded-lg"
                  />
                </div>
              )}
              <select name="art_type" value={form.art_type} onChange={onChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                {artTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <button type="submit" className="w-full bg-rosewood-900 text-white py-2.5 rounded-lg text-sm hover:bg-gold-600 transition-colors">
                {editingId ? "Save Changes" : "Create Category"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
