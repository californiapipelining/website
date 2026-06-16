import { supabase } from '../lib/supabaseClient';
import Link from 'next/link';
import styles from './blog.module.css';

interface Post {
  id: number;
  title: string;
  excerpt: string;
}

async function getPosts() {
  if (!supabase) {
    return [];
  }
  const { data, error } = await supabase.from('posts').select();
  if (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
  return data;
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className={styles.blogPage}>
      <h1 className={styles.title}>Our Blog</h1>
      {supabase ? (
        <div className={styles.postGrid}>
          {posts.map((post: Post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className={styles.postCard}>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.postExcerpt}>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p>The blog is currently unavailable. Please check back later.</p>
      )}
    </div>
  );
}
