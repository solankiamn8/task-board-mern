// src/pages/BoardView.jsx
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import Column from "../components/Column";
import { io } from "socket.io-client";

export default function BoardView() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [board, setBoard] = useState(null);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const fetchBoard = async () => {
      const res = await API.get(`/boards/${id}`);
      setBoard(res.data);
    };
    fetchBoard();
  }, [id]);

  useEffect(() => {
    const s = io("http://localhost:3000");
    s.emit("joinBoard", id);
    setSocket(s);

    s.on("taskCreated", (task) => {
      // update state
    });
    s.on("taskMoved", (task) => {
      // update state
    });
    return () => s.disconnect();
  }, [id]);

  if (!board) return <div>Loading...</div>;

  return (
    <div>
      <h2>{board.name}</h2>
      <div className="columns-container">
        {board.columns.map((col) => (
          <Column key={col._id} column={col} boardId={id} socket={socket} />
        ))}
      </div>
    </div>
  );
}
