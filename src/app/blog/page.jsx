import Link from 'next/link'
import { posts } from '../../data/posts'

export default function BlogList() {
  return (
    <section className="w-full flex justify-center">
      <div className="max-w-3xl w-full py-10">

        {/* Judul */}
        <h1 className="text-3xl font-bold mb-8 text-center">
          Daftar Artikel
        </h1>

        {/* List Artikel */}
        <div className="space-y-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="border border-gray-200 rounded-xl p-6 bg-white
                         shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold mb-2">
                {post.title}
              </h2>

              <p className="text-gray-600 mb-4 line-clamp-2">
                {post.content}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-blue-600 font-medium hover:underline"
              >
                Baca Selengkapnya
                <span className="ml-1">→</span>
              </Link>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
