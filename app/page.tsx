"use client";
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { posts } from '@/lib/data';
import PostLink from '@/components/PostLink';

function HomePageContent() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category');

  const filteredPosts = categoryFilter
    ? posts.filter(p => p.category === categoryFilter)
    : posts;

  const categories = [...new Set(posts.map(p => p.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">E-Commerce</h1>
          <p className="text-lg text-gray-600">Kimihurura - Your Premium Shopping Destination</p>
        </header>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="/"
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              !categoryFilter
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
            }`}
          >
            All Products
          </a>
          {categories.map(category => (
            <a
              key={category}
              href={`/?category=${category}`}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                categoryFilter === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
              }`}
            >
              {category}
            </a>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold text-gray-800">{post.title}</h2>
                  <span className="text-2xl font-bold text-green-600">${post.price}</span>
                </div>
                <p className="text-gray-600 mb-4">{post.description}</p>
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                  <PostLink id={post.id} title={post.title} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
}
