import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import { Post } from '../types/post';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { posts, deletePost } = usePosts();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) {
    return <div>Bài viết không tồn tại</div>;
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deletePost(post.id);
      navigate('/');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '2rem' }}>
      <img src={post.thumbnail} alt={post.title} style={{ width: '100%', height: '300px', objectFit: 'cover', marginBottom: '1rem' }} />
      <h1>{post.title}</h1>
      <p><strong>Tác giả:</strong> {post.author} | <strong>Ngày đăng:</strong> {post.date} | <strong>Thể loại:</strong> {post.category}</p>
      <div style={{ marginTop: '2rem' }}>
        <p>{post.content}</p>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        <button onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>
          Quay lại
        </button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ffc107', color: 'black', border: 'none', borderRadius: '4px' }}>
          Chỉnh sửa
        </button>
        <button onClick={handleDelete} style={{ padding: '0.5rem 1rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
          Xóa bài viết
        </button>
      </div>
    </div>
  );
};

export default PostDetail;