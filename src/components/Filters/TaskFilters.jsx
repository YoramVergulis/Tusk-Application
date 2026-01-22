/**
 * TaskFilters Component
 * 
 * Responsibility: Display filter buttons and task counter
 * 
 * Props:
 * - currentFilter: Current filter type ('all', 'active', or 'completed')
 * - onFilterChange: Function to call when user clicks a filter button
 * - tasks: Array of all tasks (used to calculate active task count)
 * 
 * Features:
 * - Three filter buttons: All, Active, Completed
 * - Visual highlight on the active filter button
 * - Counter showing number of active (incomplete) tasks
 * - Optional: Clear Completed button
 */

import { getActiveTasks, clearCompletedTasks } from "../../utils/taskHelpers";
import "./TaskFilters.css";

export default function TaskFilters({
  currentFilter,
  onFilterChange,
  tasks,
  onClearCompleted,
}) {
  // Calculate active tasks count
  const activeCount = getActiveTasks(tasks);
  const completedCount = tasks.length - activeCount;

  return (
    <div className="task-filters-container">
      {/* Filter buttons section */}
      <div className="filter-buttons">
        {/* All button - shows all tasks */}
        <button
          className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
          onClick={() => onFilterChange("all")}
        >
          All
        </button>

        {/* Active button - shows only incomplete tasks */}
        <button
          className={`filter-btn ${currentFilter === "active" ? "active" : ""}`}
          onClick={() => onFilterChange("active")}
        >
          Active
        </button>

        {/* Completed button - shows only complete tasks */}
        <button
          className={`filter-btn ${currentFilter === "completed" ? "active" : ""}`}
          onClick={() => onFilterChange("completed")}
        >
          Completed
        </button>
      </div>

      {/* Task counter section */}
      <div className="task-counter">
        <span className="active-count">
          {activeCount === 1 ? "1 task left" : `${activeCount} tasks left`}
        </span>
      </div>

      {/* Clear Completed button - bonus feature */}
      {completedCount > 0 && (
        <button
          className="clear-completed-btn"
          onClick={onClearCompleted}
          title={`Clear ${completedCount} completed task${completedCount !== 1 ? 's' : ''}`}
        >
          Clear Completed
        </button>
      )}
    </div>
  );
}
