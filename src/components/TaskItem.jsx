/**
 * TaskItem Component
 * 
 * Responsibility: Display and manage a single task
 * 
 * Props:
 * - task: Single task object { id, text, completed, createdAt }
 * - onToggle: Function to call when user clicks checkbox
 * - onDelete: Function to call when user clicks delete button
 * - onEdit: Function to call when user saves an edited task
 * 
 * Local State:
 * - isEditing: Boolean to toggle between view mode and edit mode
 * - editText: Temporary text while user is editing
 * 
 * Features:
 * - Checkbox to toggle completion status
 * - Task text display with strikethrough when completed
 * - Edit button to switch to edit mode
 * - Inline editing with Save/Cancel buttons
 * - Delete button with confirmation
 * - Visual feedback for completed tasks
 * - Confetti animation when task is marked complete 🎉
 */

import { useState, useRef } from "react";
import { triggerConfetti } from "../utils/confetti";
import "./TaskItem.css";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  
  // Ref to checkbox for confetti positioning
  const checkboxRef = useRef(null);

  /**
   * Handles saving edited task
   * Validates that task text isn't empty, then calls parent callback
   */
  const handleSaveEdit = () => {
    // Trim whitespace
    const trimmedText = editText.trim();

    // Validation: don't allow empty tasks
    if (trimmedText === "") {
      alert("Task text cannot be empty!");
      return;
    }

    // Call parent function with updated text
    onEdit(task.id, trimmedText);

    // Exit edit mode
    setIsEditing(false);
  };

  /**
   * Handles canceling edit mode
   * Reverts edit text to original and exits edit mode
   */
  const handleCancelEdit = () => {
    setEditText(task.text); // Revert to original text
    setIsEditing(false);
  };

  /**
   * Handles Enter key press in edit mode
   * Saves on Enter, cancels on Escape
   */
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  /**
   * Handles delete with confirmation
   */
  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${task.text}"?`
    );
    if (confirmed) {
      onDelete(task.id);
    }
  };

  /**
   * Handles checkbox toggle with confetti animation
   * Triggers confetti when task is marked as complete
   */
  const handleToggle = () => {
    // Trigger confetti only when marking task as complete (not when unchecking)
    if (!task.completed && checkboxRef.current) {
      triggerConfetti(checkboxRef.current);
    }
    onToggle(task.id);
  };

  // ========== RENDER VIEW MODE ==========
  if (!isEditing) {
    return (
      <li className={`task-item ${task.completed ? "completed" : ""}`}>
        {/* Checkbox to toggle completion */}
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="task-checkbox"
        />

        {/* Task text - shows with strikethrough if completed */}
        <span className="task-text">{task.text}</span>

        {/* Action buttons */}
        <div className="task-actions">
          {/* Edit button */}
          <button
            className="task-edit-btn"
            onClick={() => setIsEditing(true)}
            title="Edit task"
          >
            Edit
          </button>

          {/* Delete button */}
          <button
            className="task-delete-btn"
            onClick={handleDelete}
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </li>
    );
  }

  // ========== RENDER EDIT MODE ==========
  return (
    <li className="task-item editing">
      {/* Edit input field */}
      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        onKeyPress={handleKeyPress}
        className="task-edit-input"
        autoFocus
      />

      {/* Save and Cancel buttons */}
      <div className="task-edit-actions">
        <button
          className="task-save-btn"
          onClick={handleSaveEdit}
          title="Save changes"
        >
          Save
        </button>

        <button
          className="task-cancel-btn"
          onClick={handleCancelEdit}
          title="Cancel editing"
        >
          Cancel
        </button>
      </div>
    </li>
  );
}
