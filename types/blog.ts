export interface Blog {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  content: string[];
  meta_title: string;
  meta_description: string;
  keywords: string[];
  cover_image: string;
  read_time: string;
  published: boolean;
  author: string;
  created_at?: string;
}
