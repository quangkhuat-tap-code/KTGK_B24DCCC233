import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { Post } from '../types/post';

interface PostFormProps {
  post?: Post;
  isEdit?: boolean;
}

const PostForm: React.FC<PostFormProps> = ({ post, isEdit = false }) => {
  const { addPost, updatePost, posts } = usePosts();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [formData, setFormData] = useState<Omit<Post, 'id' | 'date'>>({
    title: '',
    author: '',
    thumbnail: '',
    content: '',
    category: 'Công nghệ',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (post) {
      setFormData({
        title: post.title,
        author: post.author,
        thumbnail: post.thumbnail,
        content: post.content,
        category: post.category,
      });
    }
  }, [post]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.title || formData.title.length < 10) newErrors.title = 'Tiêu đề bắt buộc và phải ít nhất 10 ký tự';
    if (!formData.author || formData.author.length < 3) newErrors.author = 'Tác giả bắt buộc và phải ít nhất 3 ký tự';
    if (!formData.content || formData.content.length < 50) newErrors.content = 'Nội dung bắt buộc và phải ít nhất 50 ký tự';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (isEdit && id) {
      updatePost(Number(id), formData);
      alert('Cập nhật thành công!');
      navigate(`/posts/${id}`);
    } else {
      addPost(formData);
      alert('Đăng bài thành công!');
      navigate('/');
    }
  };

  const handleCancel = () => {
    if (isEdit && id) {
      navigate(`/posts/${id}`);
    } else {
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem' }}>
      <h2>{isEdit ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>
      <div style={{ marginBottom: '1rem' }}>
        <label>Tiêu đề:</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        {errors.title && <p style={{ color: 'red' }}>{errors.title}</p>}
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>Tác giả:</label>
        <input
          type="text"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        {errors.author && <p style={{ color: 'red' }}>{errors.author}</p>}
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>URL ảnh thumbnail:</label>
        <input
          type="text"
          value={formData.thumbnail}
          onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
        />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>Nội dung:</label>
        <textarea
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          rows={10}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        {errors.content && <p style={{ color: 'red' }}>{errors.content}</p>}
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label>Thể loại:</label>
        <select
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
        >
          <option value="Công nghệ">Công nghệ</option>
          <option value="Du lịch">Du lịch</option>
          <option value="Ẩm thực">Ẩm thực</option>
          <option value="Đời sống">Đời sống</option>
          <option value="Khác">Khác</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          {isEdit ? 'Cập nhật' : 'Đăng bài'}
        </button>
        <button type="button" onClick={handleCancel} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>
          Hủy
        </button>
      </div>
    </form>
  );
};

export default PostForm;