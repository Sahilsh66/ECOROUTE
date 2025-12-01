export default function Header() {
    return (
      <header className="bg-green-600 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">EcoRoute</h1>
          <nav>
            <a href="/about" className="hover:underline">About</a>
          </nav>
        </div>
      </header>
    );
  }
  