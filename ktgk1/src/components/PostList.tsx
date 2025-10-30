import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePosts } from '../context/PostsContext';
import PostCard from './PostCard';
import { Post } from '../types/post';

const PostList: React.FC = () => {
  const { posts, deletePost } = usePosts();
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();
  const filteredPosts = posts.filter(post => post.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Danh sách bài viết ({filteredPosts.length}/{posts.length})</h1>
        <button onClick={() => navigate('/create')} style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Viết bài mới
        </button>
      </div>
      <input
        type="text"
        placeholder="Lọc theo tiêu đề..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} onDelete={deletePost} />
        ))}
      </div>
    </div>
  );
};

export default PostList;