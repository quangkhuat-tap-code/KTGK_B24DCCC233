// src/components/PostCard.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types/post';

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();
  const shortDesc = post.content.substring(0, 100) + '...';

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', margin: '1rem', borderRadius: '8px', width: '300px' }}>
      <img src={post.thumbnail} alt={post.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      <h3>{post.title}</h3>
      <p><strong>Tác giả:</strong> {post.author}</p>
      <p><strong>Ngày đăng:</strong> {post.date}</p>
      <p><strong>Thể loại:</strong> {post.category}</p>
      <p>{shortDesc}</p>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button onClick={() => navigate(`/posts/${post.id}`)} style={{ padding: '0.5rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Đọc thêm
        </button>
        <button onClick={handleDelete} style={{ padding: '0.5rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostCard;