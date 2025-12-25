// src/app/blog/[slug]/page.jsx
// Tugas Mandiri #2: Menampilkan informasi Author dan Date
import { posts } from '../../../data/posts';
import Link from 'next/link';

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  
  const post = posts.find((p) => p.slug === slug);
  
  if (!post) {
    return (
      <div className="text-center text-red-500 mt-10">
        Artikel tidak ditemukan!
      </div>
    );
  }

  return (
    <article className="max-w-2xl mx-auto mt-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      
      <div className="flex gap-4 text-gray-500 mb-2">
        <div>
          <span className="font-semibold">Penulis:</span> {post.author}
        </div>
        <div>
          <span className="font-semibold">Tanggal:</span> {post.date}
        </div>
      </div>
      
      <div className="border-b pb-4 mb-8"></div>
      
      <div className="prose lg:prose-xl">
        <p className="text-gray-700 leading-relaxed">{post.content}</p>
      </div>
      
      <div className="mt-8 pt-4 border-t">
        <div className="text-sm text-gray-400">
          ID Artikel: {post.id} | Slug: {slug}
        </div>
      </div>
      
      <div className="mt-6">
        <Link href="/blog" className="text-blue-600 hover:underline">
          &larr; Kembali ke Daftar
        </Link>
      </div>
    </article>
  );
}