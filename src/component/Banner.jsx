
import bannerImg from "../assets/banner.png";

const Banner = () => {
  return (
    <section className="bg-[#f5f7fb] py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="max-w-xl text-center md:text-left">

          <span className="inline-block bg-purple-100 text-purple-600 text-sm px-4 py-1 rounded-full mb-4">
            New: AI-Powered Tools Available
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">
            Supercharge Your <br /> Digital Workflow
          </h1>

          <p className="text-gray-500 mb-6">
            Access premium AI tools, design assets, templates, and productivity
            software—all in one place. Start creating faster today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full transition">
              Explore Products
            </button>

            <button className="border border-purple-600 text-purple-600 px-6 py-2 rounded-full hover:bg-purple-100 transition">
              ▶ Watch Demo
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-123 h-130">
          <img
            src={bannerImg}
            alt="banner"
            className="rounded-xl w-full"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner;