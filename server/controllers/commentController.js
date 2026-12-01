import Comment from '../models/Comment.js';
import Post from '../models/Post.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

export const getPostComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId, approved: true })
    .populate('user', 'name avatar')
    .sort('-createdAt');
  res.json(comments);
});

export const addComment = asyncHandler(async (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) {
    res.status(400);
    throw new Error('Comment cannot be empty');
  }
  if (!(await Post.exists({ _id: req.params.postId }))) {
    res.status(404);
    throw new Error('Post not found');
  }
  const comment = await Comment.create({
    post: req.params.postId,
    user: req.user._id,
    content,
  });
  await comment.populate('user', 'name avatar');
  res.status(201).json(comment);
});

export const getAllComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find()
    .populate('user', 'name email')
    .populate('post', 'title slug')
    .sort('-createdAt');
  res.json(comments);
});

export const toggleApproval = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    res.status(404);
    throw new Error('Comment not found');
  }
  comment.approved = !comment.approved;
  await comment.save();
  res.json(comment);
});

export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) {
    res.status(404);
    throw new Error('Comment not found');
  }
  const isOwner = String(comment.user) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not allowed to delete this comment');
  }
  await comment.deleteOne();
  res.json({ message: 'Comment deleted' });
});
