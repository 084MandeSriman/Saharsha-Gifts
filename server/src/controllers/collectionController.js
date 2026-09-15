import pool from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// GET /api/collections - public, used for the "Seasonal Collections" homepage section
export const listCollections = asyncHandler(async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM collections WHERE is_active = 1 ORDER BY sort_order");
  res.json({
    success: true,
    data: rows.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      tagLabel: c.tag_label,
      description: c.description,
      artType: c.art_type,
      theme: c.theme,
    })),
  });
});

// GET /api/collections/:slug/products - products tagged with this collection/occasion
export const getCollectionProducts = asyncHandler(async (req, res) => {
  const [collectionRows] = await pool.query("SELECT id FROM collections WHERE slug = ? AND is_active = 1", [req.params.slug]);
  if (collectionRows.length === 0) return res.json({ success: true, data: [] });

  const [rows] = await pool.query(
    `SELECT p.*, c.art_type,
       (SELECT image_url FROM product_images pi WHERE pi.product_id = p.id
          ORDER BY pi.is_primary DESC, pi.sort_order ASC LIMIT 1) as primary_image
     FROM products p JOIN categories c ON c.id = p.category_id
     WHERE p.collection_id = ? AND p.is_active = 1`,
    [collectionRows[0].id]
  );
  res.json({
    success: true,
    data: rows.map((r) => ({
      id: r.id, name: r.name, category: r.category_id, categoryType: r.art_type, image: r.primary_image || null,
      price: Number(r.price), mrp: Number(r.mrp), theme: r.theme, rating: Number(r.rating), reviews: r.review_count, badge: r.badge || undefined,
    })),
  });
});

// ---------- Admin ----------
export const adminListCollections = asyncHandler(async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM collections ORDER BY sort_order");
  res.json({ success: true, data: rows });
});

export const adminCreateCollection = asyncHandler(async (req, res) => {
  const { slug, name, tag_label, description, art_type, theme, sort_order } = req.body;
  if (!slug || !name) return res.status(400).json({ success: false, message: "slug and name are required" });
  const [result] = await pool.query(
    "INSERT INTO collections (slug, name, tag_label, description, art_type, theme, sort_order) VALUES (?,?,?,?,?,?,?)",
    [slug, name, tag_label || null, description || null, art_type || "giftbox", theme || "rose", sort_order || 0]
  );
  res.status(201).json({ success: true, data: { id: result.insertId } });
});

export const adminUpdateCollection = asyncHandler(async (req, res) => {
  const fields = ["name", "tag_label", "description", "art_type", "theme", "sort_order", "is_active"];
  const updates = [];
  const values = [];
  for (const f of fields) {
    if (req.body[f] !== undefined) {
      updates.push(`${f} = ?`);
      values.push(req.body[f]);
    }
  }
  if (updates.length === 0) return res.status(400).json({ success: false, message: "No fields to update" });
  values.push(req.params.id);
  await pool.query(`UPDATE collections SET ${updates.join(", ")} WHERE id = ?`, values);
  res.json({ success: true });
});

export const adminDeleteCollection = asyncHandler(async (req, res) => {
  await pool.query("DELETE FROM collections WHERE id = ?", [req.params.id]);
  res.json({ success: true });
});
