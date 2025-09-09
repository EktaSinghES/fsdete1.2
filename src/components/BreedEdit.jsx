import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function BreedEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8080/breeds/${id}`).then((res) => {
      setName(res.data.name);
      setOrigin(res.data.origin);
      setDescription(res.data.description);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8080/breeds/${id}`, { name, origin, description });
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <input className="w-full border p-2 rounded" value={name} onChange={(e) => setName(e.target.value)} />
      <input className="w-full border p-2 rounded" value={origin} onChange={(e) => setOrigin(e.target.value)} />
      <textarea className="w-full border p-2 rounded" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Update Breed</button>
    </form>
  );
}