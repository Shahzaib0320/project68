import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="px-6 md:px-20 py-20 bg-white text-gray-900">
      <section className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-6">
          Meet <span className="text-blue-600">FocusFlow</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          The ultimate productivity app that helps you plan, track, and execute your daily tasks with ease and clarity.
        </p>
        <div className="mb-12">
          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
            Try for Free
          </button>
        </div>
        <div className="w-full max-w-4xl mx-auto">
          <Image
            src="/product.webp"
            alt="Product Screenshot"
            width={1200}
            height={600}
            className="rounded-xl shadow-xl border"
          />
        </div>
      </section>
    </main>
  )
}
