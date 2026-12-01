import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

import Home from './pages/Home/Home';
import Blogs from './pages/Blogs/Blogs';
import SingleBlog from './pages/SingleBlog/SingleBlog';
import Categories from './pages/Categories/Categories';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Search from './pages/Search/Search';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Profile from './pages/Profile/Profile';
import NotFound from './pages/NotFound/NotFound';

import Dashboard from './dashboard/Dashboard';
import AllPosts from './dashboard/Posts/AllPosts';
import CreatePost from './dashboard/Posts/CreatePost';
import EditPost from './dashboard/Posts/EditPost';
import CategoryList from './dashboard/Categories/CategoryList';
import CreateCategory from './dashboard/Categories/CreateCategory';
import EditCategory from './dashboard/Categories/EditCategory';
import Users from './dashboard/Users/Users';
import Comments from './dashboard/Comments/Comments';
import Analytics from './dashboard/Analytics/Analytics';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="blogs/:slug" element={<SingleBlog />} />
        <Route path="categories" element={<Categories />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="search" element={<Search />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route
        path="/dashboard"
        element={<ProtectedRoute adminOnly><DashboardLayout /></ProtectedRoute>}
      >
        <Route index element={<Dashboard />} />
        <Route path="posts" element={<AllPosts />} />
        <Route path="posts/create" element={<CreatePost />} />
        <Route path="posts/edit/:id" element={<EditPost />} />
        <Route path="categories" element={<CategoryList />} />
        <Route path="categories/create" element={<CreateCategory />} />
        <Route path="categories/edit/:id" element={<EditCategory />} />
        <Route path="users" element={<Users />} />
        <Route path="comments" element={<Comments />} />
        <Route path="analytics" element={<Analytics />} />
      </Route>
    </Routes>
  );
}
