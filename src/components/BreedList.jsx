import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function BreedList() {
  const [breeds, setBreeds] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/breeds").then((res) => setBreeds(res.data));
  }, []);

  const deleteBreed = async (id) => {
    await axios.delete(`http://localhost:8080/breeds/${id}`);
    setBreeds(breeds.filter((b) => b.id !== id));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-700">All Breeds</h2>
      {breeds.length === 0 ? (
        <p className="text-gray-500">No breeds available. Add one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {breeds.map((b) => (
            <div key={b.id} className="p-5 bg-white shadow rounded-xl flex flex-col justify-between">
              <div>
                <Link to={`/breed/${b.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
                  {b.name}
                </Link>
                <p className="text-gray-600 mt-1">{b.origin}</p>
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <Link to={`/edit/${b.id}`} className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500">
                  Edit
                </Link>
                <button
                  onClick={() => deleteBreed(b.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
