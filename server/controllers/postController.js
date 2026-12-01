import mongoose from 'mongoose';
import Post from '../models/Post.js';
import Category from '../models/Category.js';
import User from '../models/User.js';
import Comment from '../models/Comment.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';
import { uniqueSlug } from '../utils/slug.js';
import { uploadImage } from '../services/firebaseUpload.js';

const stripHtml = (html = '') => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const readingTimeOf = (html) => Math.max(1, Math.ceil(stripHtml(html).split(' ').length / 200));
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const toTags = (t) =>
  Array.isArray(t) ? t : String(t || '').split(',').map((x) => x.trim()).filter(Boolean);

const listPosts = async (req, res, baseFilter = {}) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 9, 50);
  const { search, category, tag, status } = req.query;
  const filter = { ...baseFilter };

  if (status && !baseFilter.status) filter.status = status;
  if (tag) filter.tags = String(tag).toLowerCase();
  if (search) {
    const rx = { $regex: escapeRegex(search), $options: 'i' };
    filter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
  }
  if (category) {
    const cat = mongoose.isValidObjectId(category)
      ? await Category.findById(category)
      : await Category.findOne({ slug: category });
    if (!cat) return res.json({ posts: [], page, pages: 0, total: 0 });
    filter.category = cat._id;
  }

  const total = await Post.countDocuments(filter);
  const posts = await Post.find(filter)
    .select('-content')
    .populate('category', 'name slug')
    .populate('author', 'name avatar')
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({ posts, page, pages: Math.ceil(total / limit), total });
};

export const getPosts = asyncHandler((req, res) => listPosts(req, res, { status: 'published' }));
export const getManagePosts = asyncHandler((req, res) => listPosts(req, res, {}));

export const getPostBySlug = asyncHandler(async (req, res) => {
  const post = await Post.findOneAndUpdate(
    { slug: req.params.slug, status: 'published' },
    { $inc: { views: 1 } },
    { new: true }
  )
    .populate('category', 'name slug')
    .populate('author', 'name avatar bio');
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  res.json(post);
});

export const getPostById = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).populate('category', 'name slug');
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  res.json(post);
});

export const getRelatedPosts = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) return res.json([]);
  const related = await Post.find({
    _id: { $ne: post._id },
    status: 'published',
    $or: [{ category: post.category }, { tags: { $in: post.tags } }],
  })
    .select('-content')
    .populate('category', 'name slug')
    .populate('author', 'name avatar')
    .sort('-createdAt')
    .limit(3);
  res.json(related);
});

export const createPost = asyncHandler(async (req, res) => {
  const { title, content, excerpt, coverImage, category, tags, status } = req.body;
  if (!title || !content || !category) {
    res.status(400);
    throw new Error('Title, content and category are required');
  }
  const post = await Post.create({
    title,
    content,
    category,
    coverImage: coverImage || '',
    excerpt: excerpt || stripHtml(content).slice(0, 160),
    tags: toTags(tags),
    status: status || 'published',
    slug: await uniqueSlug(Post, title),
    readingTime: readingTimeOf(content),
    author: req.user._id,
  });
  res.status(201).json(post);
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  const { title, content, excerpt, coverImage, category, tags, status } = req.body;
  if (title && title !== post.title) {
    post.title = title;
    post.slug = await uniqueSlug(Post, title, post._id);
  }
  if (content) {
    post.content = content;
    post.readingTime = readingTimeOf(content);
  }
  if (excerpt !== undefined) post.excerpt = excerpt || stripHtml(post.content).slice(0, 160);
  if (coverImage !== undefined) post.coverImage = coverImage;
  if (category) post.category = category;
  if (tags !== undefined) post.tags = toTags(tags);
  if (status) post.status = status;
  await post.save();
  res.json(post);
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error('Post not found');
  }
  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
});

export const uploadPostImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('No image uploaded');
  }
  const url = await uploadImage(req.file);
  res.status(201).json({ url });
});

export const getStats = asyncHandler(async (req, res) => {
  const [posts, published, users, comments, categories, viewsAgg, perCategory, topPosts, recent] =
    await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: 'published' }),
      User.countDocuments(),
      Comment.countDocuments(),
      Category.countDocuments(),
      Post.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
      Post.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'cat' } },
        { $unwind: { path: '$cat', preserveNullAndEmptyArrays: true } },
        { $project: { _id: 0, name: { $ifNull: ['$cat.name', 'Uncategorized'] }, count: 1 } },
      ]),
      Post.find().sort('-views').limit(5).select('title slug views'),
      Post.find().sort('-createdAt').limit(5).select('title slug status createdAt'),
    ]);

  res.json({
    totals: {
      posts,
      published,
      drafts: posts - published,
      users,
      comments,
      categories,
      views: viewsAgg[0]?.total || 0,
    },
    perCategory,
    topPosts,
    recent,
  });
});
