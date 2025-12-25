export default function Home() {
  return (
    <main className="w-full flex justify-center">
      <div className="max-w-xl text-center px-6">

        <h1 className="text-4xl font-bold mb-8 tracking-wide">
          NEXT<span className="text-sm align-super">.JS</span>
        </h1>

        <h2 className="text-3xl font-bold mb-6 leading-tight">
          To get started, edit the <br />
          page.js file.
        </h2>

        <p className="text-gray-600 mb-10">
          Looking for a starting point or more instructions? Head over to{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Templates
          </span>{' '}
          or the{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Learning center
          </span>.
        </p>

        <div className="flex gap-4 justify-center">
          <button className="bg-black text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition flex items-center gap-2">
            ▲ Deploy Now
          </button>

          <button className="border border-gray-300 px-6 py-2.5 rounded-full hover:bg-gray-50 transition">
            Documentation
          </button>
        </div>

      </div>
    </main>
  )
}
