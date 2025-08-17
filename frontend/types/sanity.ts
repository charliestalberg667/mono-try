export interface Author {
  _id: string;
  name: string;
  image?: any;
  bio?: any[];
  slug: {
    current: string;
  };
}

export interface Category {
  _id: string;
  title: string;
  description?: string;
}

export interface Post {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  publishedAt: string;
  excerpt?: string;
  mainImage?: any;
  body?: any[];
  author: Author;
  categories?: Category[];
}
