import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function BreedCreate() {
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/breeds", { name, origin, description });
    navigate("/");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-700">Add New Breed</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 text-gray-600">Breed Name</label>
          <input
            className="w-full border p-2 rounded focus:ring focus:ring-blue-200"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 text-gray-600">Origin</label>
          <input
            className="w-full border p-2 rounded focus:ring focus:ring-blue-200"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1 text-gray-600">Description</label>
          <textarea
            className="w-full border p-2 rounded focus:ring focus:ring-blue-200"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Breed
        </button>
      </form>
    </div>
  );
}
