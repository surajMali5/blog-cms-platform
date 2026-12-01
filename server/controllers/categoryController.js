import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Post from '../models/Post.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';
import { uniqueSlug } from '../utils/slug.js';

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('name').lean();
  const counts = await Post.aggregate([
    { $match: { status: 'published' } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
  ]);
  const map = Object.fromEntries(counts.map((c) => [String(c._id), c.count]));
  res.json(categories.map((c) => ({ ...c, postCount: map[String(c._id)] || 0 })));
});

export const getCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const category = mongoose.isValidObjectId(id)
    ? await Category.findById(id)
    : await Category.findOne({ slug: id });
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  res.json(category);
});

export const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    res.status(400);
    throw new Error('Category name is required');
  }
  const slug = await uniqueSlug(Category, name);
  const category = await Category.create({ name, description, slug });
  res.status(201).json(category);
});

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  const { name, description } = req.body;
  if (name && name !== category.name) {
    category.name = name;
    category.slug = await uniqueSlug(Category, name, category._id);
  }
  if (description !== undefined) category.description = description;
  await category.save();
  res.json(category);
});

export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    res.status(404);
    throw new Error('Category not found');
  }
  if (await Post.exists({ category: category._id })) {
    res.status(400);
    throw new Error('Cannot delete a category that still has posts');
  }
  await category.deleteOne();
  res.json({ message: 'Category deleted' });
});
