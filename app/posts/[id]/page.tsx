import { posts } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default function PostPage({ params }: { params: { id: string } }) {
  const post = posts.find(p => p.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
            >
              <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Products
            </Link>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>

          <div className="flex items-center justify-between mb-6">
            <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {post.category}
            </span>
            <span className="text-3xl font-bold text-green-600">${post.price}</span>
          </div>

          <p className="text-gray-700 text-lg mb-8">{post.description}</p>

          <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium text-lg">
            Add to Cart
          </button>
        </div>
      </main>
    </div>
  );
}