// src/pages/Dashboard.jsx
import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import BoardCard from "../components/BoardCard";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchBoards = async () => {
      const res = await API.get("/boards");
      setBoards(res.data);
    };
    fetchBoards();
  }, []);

  return (
    <div>
      <h1>Welcome {user?.name}</h1>
      <div className="boards-grid">
        {boards.map((board) => (
          <BoardCard key={board._id} board={board} />
        ))}
      </div>
    </div>
  );
}
