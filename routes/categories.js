const express = require('express');
const router = express.Router();
const categories = require('../data/categories');
const products = require('../data/products');

// GET /api/v1/categories?name=xxx
router.get('/', (req, res) => {
  const { name } = req.query;
  let result = categories;

  if (name) {
    const q = name.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(q));
  }

  res.json(result);
});

// GET /api/v1/categories/:id
// GET /api/v1/categories/slug/:slug
router.get('/slug/:slug', (req, res) => {
  const slug = req.params.slug;
  const category = categories.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }
  res.json(category);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Category id must be number' });
  }

  const category = categories.find((c) => c.id === id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  res.json(category);
});

// GET /api/v1/categories/:id/products
router.get('/:id/products', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Category id must be number' });
  }

  const category = categories.find((c) => c.id === id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  const result = products.filter((p) => p.categoryId === id);
  res.json(result);
});

// POST /api/v1/categories
router.post('/', (req, res) => {
  const { name, slug, image } = req.body;
  if (!name || !slug) {
    return res.status(400).json({ message: 'Missing required fields name and slug' });
  }

  const exists = categories.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: 'Slug already in use' });
  }

  const id = categories.reduce((max, c) => Math.max(max, c.id), 0) + 1;
  const now = new Date().toISOString();

  const newCategory = {
    id,
    name,
    slug,
    image: image || '',
    creationAt: now,
    updatedAt: now
  };

  categories.push(newCategory);
  res.status(201).json(newCategory);
});

// PUT /api/v1/categories/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Category id must be number' });
  }

  const category = categories.find((c) => c.id === id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }

  const { name, slug, image } = req.body;
  if (name) category.name = name;
  if (slug) category.slug = slug;
  if (image) category.image = image;
  category.updatedAt = new Date().toISOString();

  res.json(category);
});

// DELETE /api/v1/categories/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Category id must be number' });
  }

  const idx = categories.findIndex((c) => c.id === id);
  if (idx === -1) {
    return res.status(404).json({ message: 'Category not found' });
  }

  const removed = categories.splice(idx, 1)[0];
  res.json(removed);
});

module.exports = router;
