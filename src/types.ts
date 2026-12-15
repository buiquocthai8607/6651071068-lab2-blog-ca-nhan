export type Category =
  | 'Frontend'
  | 'Backend'
  | 'Thuật toán'
  | 'Kinh nghiệm học tập'
  | 'Công cụ & DevOps';

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  category: Category;
  tags: string[];
  views: number;
  likes: number;
  readingTime: number;
  coverImage: string;
  coverAlt: string;
}

export interface NewPostDraft {
  title: string;
  category: Category | '';
  tagsInput: string;
  contentText: string;
  coverImage: string;
  coverAlt: string;
}
