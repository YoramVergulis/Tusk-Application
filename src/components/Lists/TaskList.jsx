/**
 * TaskList Component
 * 
 * Responsibility: Container that renders filtered tasks as TaskItem components
 * 
 * Props:
 * - filteredTasks: Already filtered array of tasks to display
 * - onToggleTask: Function to toggle task completion
 * - onDeleteTask: Function to delete a task
 * - onEditTask: Function to edit a task
 * 
 * Features:
 * - Maps filtered tasks to TaskItem components
 * - Displays empty state message if no tasks
 * - Passes all callbacks to child TaskItem components
 */

import TaskItem from "../Display/TaskItem";
import "./TaskList.css";

export default function TaskList({
  filteredTasks,
  onToggleTask,
  onDeleteTask,
  onEditTask,
}) {
  // ========== EMPTY STATE ==========
  // Show message if no tasks to display
  if (filteredTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p className="empty-message">
          No tasks here! 🎉 Add one to get started.
        </p>
      </div>
    );
  }

  // ========== RENDER TASK LIST ==========
  return (
    <ul className="task-list">
      {/* Map over filtered tasks and render each as a TaskItem */}
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id} // React key for efficient re-rendering
          task={task} // Pass the complete task object
          onToggle={onToggleTask} // Pass toggle callback
          onDelete={onDeleteTask} // Pass delete callback
          onEdit={onEditTask} // Pass edit callback
        />
      ))}
    </ul>
  );
}
