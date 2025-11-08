import { Header } from "./components/Header";
import CarouselFade from "./components/Carousel";
import TwoSections from "./components/TwoSections";

function App() {
  return (
    <>
      <Header />
      <CarouselFade />
      <TwoSections />
      <div className="min-h-screen bg-gray-200 pt-24">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-4 text-gray-800">
            Welcome to Sindh Police Website
          </h1>
          <p className="mb-6 text-gray-600">
            یہاں سے ہمارے پیج کا کانٹینٹ شروع ہوتا ہے۔.
          </p>
          <div className="bg-white p-8 border border-gray-300 rounded-lg shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 text-red-600">
              میرااسکرولنگ علاقہ
            </h2>
            {Array(30)
              .fill()
              .map((_, i) => (
                <p
                  key={i}
                  className="mb-3 text-sm text-gray-700 leading-relaxed"
                >
                  پاکستان ذندہ باد پاکستان پائندہ باد (Line {i + 1})
                </p>
              ))}
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
