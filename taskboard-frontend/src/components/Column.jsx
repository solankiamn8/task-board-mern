// src/components/Column.jsx
import { Draggable, Droppable } from "react-beautiful-dnd";
import TaskCard from "./TaskCard";

export default function Column({ column, boardId, socket }) {
  return (
    <div className="column">
      <h3>{column.name}</h3>
      <Droppable droppableId={column._id}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {column.tasks.map((task, index) => (
              <Draggable key={task._id} draggableId={task._id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskCard task={task} socket={socket} boardId={boardId} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
