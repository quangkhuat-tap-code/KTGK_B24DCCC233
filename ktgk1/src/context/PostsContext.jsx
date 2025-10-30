import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Post } from '../types/post';

interface PostsContextType {
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'date'>) => void;
  updatePost: (id: number, post: Omit<Post, 'id' | 'date'>) => void;
  deletePost: (id: number) => void;
}

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export const usePosts = () => {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider');
  }
  return context;
};

interface PostsProviderProps {
  children: ReactNode;
}

export const PostsProvider: React.FC<PostsProviderProps> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: 'Giới thiệu về React.js',
      author: 'Nguyễn Văn A',
      thumbnail: 'https://via.placeholder.com/300x200?text=React',
      content: 'React.js là một thư viện JavaScript phổ biến để xây dựng giao diện người dùng. Nó được phát triển bởi Facebook và được sử dụng rộng rãi trong cộng đồng lập trình viên. Trong bài viết này, chúng ta sẽ khám phá các khái niệm cơ bản của React, bao gồm components, props, state và lifecycle. React giúp xây dựng ứng dụng web động một cách hiệu quả.',
      category: 'Công nghệ',
      date: '2025-10-30',
    },
    {
      id: 2,
      title: 'Du lịch Hà Nội mùa thu',
      author: 'Trần Thị B',
      thumbnail: 'https://via.placeholder.com/300x200?text=Hanoi',
      content: 'Hà Nội vào mùa thu thật đẹp với lá vàng rơi và không khí se lạnh. Hãy cùng khám phá các địa điểm nổi tiếng như Hồ Hoàn Kiếm, Phố Cổ và Văn Miếu. Du lịch Hà Nội không chỉ là ngắm cảnh mà còn thưởng thức ẩm thực đường phố hấp dẫn.',
      category: 'Du lịch',
      date: '2025-10-29',
    },
    {
      id: 3,
      title: 'Công thức nấu phở bò',
      author: 'Lê Văn C',
      thumbnail: 'https://via.placeholder.com/300x200?text=Pho',
      content: 'Phở bò là món ăn quốc hồn quốc túy của Việt Nam. Hướng dẫn chi tiết cách ninh nước dùng từ xương bò, ướp thịt và chế biến rau thơm. Món ăn này sẽ làm bạn và gia đình hài lòng trong những bữa ăn hàng ngày.',
      category: 'Ẩm thực',
      date: '2025-10-30',
    },
    {
      id: 4,
      title: 'Lời khuyên sống khỏe',
      author: 'Phạm Thị D',
      thumbnail: 'https://via.placeholder.com/300x200?text=Health',
      content: 'Sống khỏe không khó nếu bạn duy trì chế độ ăn uống cân bằng, tập thể dục đều đặn và ngủ đủ giấc. Bài viết chia sẻ 5 mẹo đơn giản để cải thiện sức khỏe tinh thần và thể chất hàng ngày.',
      category: 'Đời sống',
      date: '2025-10-28',
    },
    {
      id: 5,
      title: 'Xu hướng công nghệ 2025',
      author: 'Hoàng Văn E',
      thumbnail: 'https://via.placeholder.com/300x200?text=Tech2025',
      content: 'Năm 2025 hứa hẹn sẽ chứng kiến sự bùng nổ của AI và blockchain. Các công ty lớn đang đầu tư mạnh vào metaverse và quantum computing. Hãy cập nhật để không bị bỏ lỡ.',
      category: 'Công nghệ',
      date: '2025-10-30',
    },
    {
      id: 6,
      title: 'Ẩm thực đường phố Sài Gòn',
      author: 'Vũ Thị F',
      thumbnail: 'https://via.placeholder.com/300x200?text=Saigon',
      content: 'Sài Gòn nổi tiếng với nền ẩm thực đa dạng. Từ bánh mì, hủ tiếu đến cà phê sữa đá, tất cả đều có mặt trên các con phố nhộn nhịp. Khám phá tour ẩm thực không thể bỏ qua.',
      category: 'Ẩm thực',
      date: '2025-10-27',
    },
  ]);

  const addPost = (newPost: Omit<Post, 'id' | 'date'>) => {
    const id = Date.now();
    const date = new Date().toISOString().split('T')[0];
    setPosts(prev => [...prev, { ...newPost, id, date }]);
  };

  const updatePost = (id: number, updatedPost: Omit<Post, 'id' | 'date'>) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updatedPost, date: new Date().toISOString().split('T')[0] } : post
    ));
  };

  const deletePost = (id: number) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, updatePost, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
};