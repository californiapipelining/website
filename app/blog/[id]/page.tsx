import { supabase } from '../../lib/supabaseClient';
import Link from 'next/link';
import styles from './post.module.css';

async function getPost(id: string) {
  if (!supabase) {
    return null;
  }
  const { data, error } = await supabase
    .from('posts')
    .select()
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching post:', error);
    return null;
  }

  return data;
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  if (!supabase) {
    return (
      <div>
        <p>The blog is currently unavailable. Please check back later.</p>
        <Link href="/blog">&larr; Back to Blog</Link>
      </div>
    );
  }

  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div className={styles.postPage}>
      <div className={styles.postContainer}>
        <h1 className={styles.postTitle}>{post.title}</h1>
        <div className={styles.postContent} dangerouslySetInnerHTML={{ __html: post.content }} />
        <Link href="/blog" className={styles.backLink}>
          &larr; Back to Blog
        </Link>
      </div>
    </div>
  );
}
