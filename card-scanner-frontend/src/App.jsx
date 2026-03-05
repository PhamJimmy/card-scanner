export default function App() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold mb-2 text-indigo-400">Card Scanner</h1>
      <p className="text-gray-400 mb-8 text-center">Identify any trading card and get live market prices</p>

      <div className="flex gap-4">
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl transition">
          📷 Use Webcam
        </button>
        <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl transition">
          📁 Upload Image
        </button>
      </div>
    </main>
  );
}
