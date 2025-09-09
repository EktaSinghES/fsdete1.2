import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BreedList from "./components/BreedList";
import BreedCreate from "./components/BreedCreate";
import BreedEdit from "./components/BreedEdit";
import BreedShow from "./components/BreedShow";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-blue-600 text-white p-4 shadow-md">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-xl font-bold"> Dog Breeds</Link>
            <Link to="/create" className="bg-white text-blue-600 px-4 py-2 rounded shadow hover:bg-gray-200">
              + Add Breed
            </Link>
          </div>
        </nav>

        {/* Main content */}
        <div className="max-w-5xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<BreedList />} />
            <Route path="/create" element={<BreedCreate />} />
            <Route path="/edit/:id" element={<BreedEdit />} />
            <Route path="/breed/:id" element={<BreedShow />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
