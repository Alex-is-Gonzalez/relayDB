import axios from "axios";

export const getMovie = async (id) => {
  const res = await axios.get(`http://localhost:4000/api/movie/${id}`);
  return res.data;
};
