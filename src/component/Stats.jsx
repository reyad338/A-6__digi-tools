

const Stats = () => {
  return (
    <section className="bg-linear-to-r from-purple-600 to-pink-500 py-10 mb-15">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between text-center text-white">

        {/* Item 1 */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold">50K+</h2>
          <p className="text-sm mt-2 opacity-80">Active Users</p>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-12 bg-white/30"></div>

        {/* Item 2 */}
        <div className="flex-1 mt-6 md:mt-0">
          <h2 className="text-3xl md:text-4xl font-bold">200+</h2>
          <p className="text-sm mt-2 opacity-80">Premium Tools</p>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-12 bg-white/30"></div>

        {/* Item 3 */}
        <div className="flex-1 mt-6 md:mt-0">
          <h2 className="text-3xl md:text-4xl font-bold">4.9</h2>
          <p className="text-sm mt-2 opacity-80">Rating</p>
        </div>

      </div>
    </section>
  );
};

export default Stats;