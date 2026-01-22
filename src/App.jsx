/**
 * App Component - Main Container
 * 
 * Responsibility: 
 * - Hold all state (tasks and filter)
 * - Implement all CRUD operations
 * - Handle localStorage persistence
 * - Wire all child components together
 * 
 * Architecture:
 * - State is lifted to this top level
 * - All callbacks pass down as props
 * - Data flows down, events flow up (React pattern)
 * 
 * Hooks Used:
 * - useState: Manage tasks and filter state
 * - useEffect: Load from localStorage on mount
 * - useEffect: Save to localStorage when tasks change
 */

import { useState, useEffect } from "react";
import TaskInput from "./components/Input/TaskInput";
import TaskFilters from "./components/Filters/TaskFilters";
import TaskList from "./components/Lists/TaskList";
import {
  addTask,
  toggleTask,
  deleteTask,
  editTask,
  filterTasks,
  loadTasksFromStorage,
  saveTasksToStorage,
  clearCompletedTasks,
} from "./utils/taskHelpers";
import "./App.css";

export default function App() {
  // ========== STATE ==========

  /**
   * Tasks state
   * Holds the array of all task objects
   * Initialize as empty array (will be populated by localStorage)
   */
  const [tasks, setTasks] = useState([]);

  /**
   * Filter state
   * Determines which tasks to display: 'all', 'active', or 'completed'
   */
  const [filter, setFilter] = useState("all");

  // ========== EFFECTS ==========

  /**
   * Effect 1: Load tasks from localStorage on component mount
   * 
   * Why: When user refreshes page, we want to restore their tasks
   * Dependencies: [] means this runs once when component mounts
   */
  useEffect(() => {
    const loadedTasks = loadTasksFromStorage();
    setTasks(loadedTasks);
  }, []); // Empty dependency array = runs once on mount

  /**
   * Effect 2: Save tasks to localStorage whenever they change
   * 
   * Why: Persist user's data so they don't lose tasks on refresh
   * Dependencies: [tasks] means this runs whenever tasks array changes
   */
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]); // Runs whenever tasks changes

  // ========== CRUD OPERATIONS ==========

  /**
   * Add a new task
   * Called when user submits the TaskInput form
   */
  const handleAddTask = (taskText) => {
    const newTasks = addTask(tasks, taskText);
    setTasks(newTasks);
    // localStorage save is automatic via useEffect
  };

  /**
   * Toggle task completion status
   * Called when user clicks the checkbox on a TaskItem
   */
  const handleToggleTask = (id) => {
    const updatedTasks = toggleTask(tasks, id);
    setTasks(updatedTasks);
    // localStorage save is automatic via useEffect
  };

  /**
   * Delete a task
   * Called when user clicks delete button on TaskItem
   */
  const handleDeleteTask = (id) => {
    const updatedTasks = deleteTask(tasks, id);
    setTasks(updatedTasks);
    // localStorage save is automatic via useEffect
  };

  /**
   * Edit a task's text
   * Called when user saves an edited task in TaskItem
   */
  const handleEditTask = (id, newText) => {
    const updatedTasks = editTask(tasks, id, newText);
    setTasks(updatedTasks);
    // localStorage save is automatic via useEffect
  };

  /**
   * Clear all completed tasks
   * Bonus feature - called when user clicks "Clear Completed" button
   */
  const handleClearCompleted = () => {
    const updatedTasks = clearCompletedTasks(tasks);
    setTasks(updatedTasks);
    // localStorage save is automatic via useEffect
  };

  // ========== FILTERING ==========

  /**
   * Get filtered tasks based on current filter state
   * This doesn't modify state, just displays different view of same data
   */
  const filteredTasks = filterTasks(tasks, filter);

  // ========== RENDER ==========

  return (
    <div className="app-container">
      {/* App header */}
      <header className="app-header">
        <h1>📝 Task Manager</h1>
        <p className="app-subtitle">Stay organized and productive</p>
      </header>

      {/* Main content */}
      <main className="app-main">
        {/* Section 1: Input form */}
        <section className="app-section input-section">
          <TaskInput onAddTask={handleAddTask} />
        </section>

        {/* Section 2: Filters and counter */}
        <section className="app-section filters-section">
          <TaskFilters
            currentFilter={filter}
            onFilterChange={setFilter}
            tasks={tasks}
            onClearCompleted={handleClearCompleted}
          />
        </section>

        {/* Section 3: Task list */}
        <section className="app-section list-section">
          <TaskList
            filteredTasks={filteredTasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
          />
        </section>
      </main>

      {/* App footer */}
      <footer className="app-footer">
        <p>
          Total tasks: <strong>{tasks.length}</strong> | Tasks complete:{" "}
          <strong>{tasks.filter((t) => t.completed).length}</strong>
        </p>
      </footer>
    </div>
  );
}
