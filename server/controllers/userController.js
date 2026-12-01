import User from '../models/User.js';
import Post from '../models/Post.js';
import Comment from '../models/Comment.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

export const getUsers = asyncHandler(async (req, res) => {
  res.json(await User.find().sort('-createdAt'));
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Invalid role');
  }
  if (String(req.params.id) === String(req.user._id)) {
    res.status(400);
    throw new Error('You cannot change your own role');
  }
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.json(user);
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (String(req.params.id) === String(req.user._id)) {
    res.status(400);
    throw new Error('You cannot delete your own account');
  }
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  if (await Post.exists({ author: user._id })) {
    res.status(400);
    throw new Error('This user has posts. Delete or reassign them first');
  }
  await Comment.deleteMany({ user: user._id });
  await user.deleteOne();
  res.json({ message: 'User deleted' });
});
