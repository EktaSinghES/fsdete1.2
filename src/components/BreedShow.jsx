import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

export default function BreedShow() {
  const { id } = useParams();
  const [breed, setBreed] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/breeds/${id}`).then((res) => setBreed(res.data));
  }, [id]);

  if (!breed) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-gray-700">{breed.name}</h2>
      <p className="text-gray-500 mb-2"><b>Origin:</b> {breed.origin}</p>
      <p className="text-gray-600">{breed.description}</p>
      <Link
        to="/"
        className="mt-4 inline-block bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        ⬅ Back
      </Link>
    </div>
  );
}
