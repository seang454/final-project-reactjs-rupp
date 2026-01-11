export const HeroBanner = () => {
  return (
    <div className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 mx-6 mt-6 rounded-2xl p-8 text-white flex justify-between items-center">
      <div>
        <h2 className="text-4xl font-bold mb-2">Creative Apps Collection</h2>
        <p className="text-lg opacity-90">
          Discover our full suite of professional design and creative
          applications.
        </p>
      </div>
      <button className="px-6 py-3 bg-white text-red-600 rounded-full font-semibold hover:shadow-lg transition">
        📥 Install Desktop App
      </button>
    </div>
  );
};