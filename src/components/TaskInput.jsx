/**
 * TaskInput Component
 * 
 * Responsibility: Capture user input for creating new tasks
 * 
 * Props:
 * - onAddTask: Function to call when user submits a new task
 * 
 * Features:
 * - Text input field (controlled component)
 * - Add button to submit task
 * - Input validation (no empty tasks)
 * - Clear input after submission
 * - Enter key support for quick submission
 */

import { useState } from "react";
import "./TaskInput.css";

export default function TaskInput({ onAddTask }) {
  // State to store the current input value
  // This makes it a "controlled component" - React controls the input value
  const [inputValue, setInputValue] = useState("");

  /**
   * Handles form submission
   * Validates input, calls parent callback, then clears the input
   */
  const handleAddTask = (e) => {
    // Prevent page reload on form submit
    e.preventDefault();

    // Get trimmed input (remove leading/trailing whitespace)
    const trimmedValue = inputValue.trim();

    // Validation: Don't allow empty tasks
    if (trimmedValue === "") {
      alert("Please enter a task!");
      return;
    }

    // Call parent function with the task text
    onAddTask(trimmedValue);

    // Clear input field after successful submission
    setInputValue("");
  };

  /**
   * Handles Enter key press
   * Users can press Enter instead of clicking the button
   */
  const handleKeyPress = (e) => {
    // If Enter key was pressed, submit the form
    if (e.key === "Enter") {
      handleAddTask(e);
    }
  };

  return (
    <form onSubmit={handleAddTask} className="task-input-form">
      <div className="task-input-container">
        {/* Input field - controlled by React state */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
          className="task-input-field"
          autoFocus
        />

        {/* Submit button */}
        <button type="submit" className="task-input-button">
          Add Task
        </button>
      </div>
    </form>
  );
}
