import { useState } from "react";
import { getMovie } from "./api";

export default function App() {
  const [movie, setMovie] = useState(null);
  const [id, setId] = useState("gladiator");

  const fetchMovie = async () => {
    const data = await getMovie(id);
    setMovie(data.result);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1> RelayDB Movie Lookup</h1>

      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="movie id"
      />

      <button onClick={fetchMovie}>Fetch</button>

      <pre style={{ marginTop: 20 }}>{movie}</pre>
    </div>
  );
}
