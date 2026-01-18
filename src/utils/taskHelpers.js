/**
 * Task Manager Helper Functions
 * 
 * This file contains all the business logic for managing tasks:
 * - CRUD operations (Create, Read, Update, Delete)
 * - Filtering logic
 * - localStorage persistence
 * 
 * These functions are pure (don't modify original arrays) and easily testable
 */

// ============================================================================
// CRUD OPERATIONS
// ============================================================================

/**
 * Adds a new task to the tasks array
 * @param {Array} tasks - Current array of tasks
 * @param {string} taskText - The text/title of the new task
 * @returns {Array} New array with the added task
 * 
 * Why: We create a new task object with unique ID, mark as not completed,
 * and return a new array (immutability pattern)
 */
export const addTask = (tasks, taskText) => {
  // Create a new task object
  const newTask = {
    id: Date.now(), // Unique ID using timestamp
    text: taskText.trim(), // Remove whitespace from text
    completed: false, // New tasks start as not completed
    createdAt: new Date().toISOString(), // Track when task was created
  };

  // Return new array with the new task appended
  return [...tasks, newTask];
};

/**
 * Toggles the completion status of a task
 * @param {Array} tasks - Current array of tasks
 * @param {number} id - ID of the task to toggle
 * @returns {Array} New array with the toggled task
 * 
 * Why: Find the task and flip its completed status while keeping
 * all other tasks unchanged (immutability)
 */
export const toggleTask = (tasks, id) => {
  // Map through all tasks and toggle the one matching the ID
  return tasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed } // Toggle only this task
      : task // Keep other tasks unchanged
  );
};

/**
 * Deletes a task from the tasks array
 * @param {Array} tasks - Current array of tasks
 * @param {number} id - ID of the task to delete
 * @returns {Array} New array without the deleted task
 * 
 * Why: Filter out the task with matching ID, creating a new array
 * without mutating the original
 */
export const deleteTask = (tasks, id) => {
  // Return new array excluding the task with matching ID
  return tasks.filter((task) => task.id !== id);
};

/**
 * Edits the text of an existing task
 * @param {Array} tasks - Current array of tasks
 * @param {number} id - ID of the task to edit
 * @param {string} newText - The new text for the task
 * @returns {Array} New array with the edited task
 * 
 * Why: Find the task and update its text while preserving all other
 * properties and maintaining immutability
 */
export const editTask = (tasks, id, newText) => {
  // Map through all tasks and update the one matching the ID
  return tasks.map((task) =>
    task.id === id
      ? { ...task, text: newText.trim() } // Update text, trim whitespace
      : task // Keep other tasks unchanged
  );
};

// ============================================================================
// FILTERING LOGIC
// ============================================================================

/**
 * Filters tasks based on the filter type
 * @param {Array} tasks - All tasks
 * @param {string} filterType - Type of filter: 'all', 'active', or 'completed'
 * @returns {Array} Filtered array of tasks
 * 
 * Why: Allows the UI to show different views of the same task data
 * without duplicating tasks in state
 */
export const filterTasks = (tasks, filterType) => {
  switch (filterType) {
    case "active":
      // Show only incomplete tasks (completed === false)
      return tasks.filter((task) => !task.completed);

    case "completed":
      // Show only complete tasks (completed === true)
      return tasks.filter((task) => task.completed);

    case "all":
    default:
      // Show all tasks
      return tasks;
  }
};

/**
 * Gets the count of active (incomplete) tasks
 * @param {Array} tasks - All tasks
 * @returns {number} Count of active tasks
 * 
 * Why: Used to display the task counter in the UI
 * Shows user how many tasks they still need to complete
 */
export const getActiveTasks = (tasks) => {
  // Count tasks where completed is false
  return tasks.filter((task) => !task.completed).length;
};

/**
 * Gets the count of completed tasks
 * @param {Array} tasks - All tasks
 * @returns {number} Count of completed tasks
 * 
 * Why: Useful for bonus feature like "Clear Completed" button
 * or showing completion progress to user
 */
export const getCompletedTasks = (tasks) => {
  // Count tasks where completed is true
  return tasks.filter((task) => task.completed).length;
};

// ============================================================================
// LOCALSTORAGE PERSISTENCE
// ============================================================================

/**
 * Loads tasks from browser's localStorage
 * @returns {Array} Array of tasks from storage, or empty array if none exist
 * 
 * Why: Called on app initialization to restore user's tasks from previous session
 * Handles parsing JSON and catching errors safely
 */
export const loadTasksFromStorage = () => {
  try {
    // Try to get 'tasks' from localStorage
    const storedTasks = localStorage.getItem("tasks");

    // If nothing in storage, return empty array
    if (!storedTasks) {
      return [];
    }

    // Parse JSON string back into JavaScript array
    const parsedTasks = JSON.parse(storedTasks);

    // Verify it's an array, otherwise return empty array
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch (error) {
    // If JSON parsing fails, log the error and return empty array
    console.error("Error loading tasks from localStorage:", error);
    return [];
  }
};

/**
 * Saves tasks to browser's localStorage
 * @param {Array} tasks - Array of tasks to save
 * 
 * Why: Called whenever tasks change to persist user's data
 * Data survives browser refresh/close
 * 
 * Note: localStorage has ~5-10MB limit, sufficient for thousands of tasks
 */
export const saveTasksToStorage = (tasks) => {
  try {
    // Convert tasks array to JSON string
    const tasksJSON = JSON.stringify(tasks);

    // Save to localStorage with 'tasks' key
    localStorage.setItem("tasks", tasksJSON);
  } catch (error) {
    // If storage fails (quota exceeded, etc), log error
    // Note: We don't throw, as the app should still function
    console.error("Error saving tasks to localStorage:", error);
  }
};

/**
 * Clears all tasks from localStorage
 * @returns {void}
 * 
 * Why: Utility function for clearing data
 * Could be used by "Clear All" or reset functionality
 */
export const clearAllTasks = () => {
  try {
    localStorage.removeItem("tasks");
  } catch (error) {
    console.error("Error clearing localStorage:", error);
  }
};

// ============================================================================
// BONUS/UTILITY FUNCTIONS
// ============================================================================

/**
 * Removes all completed tasks
 * @param {Array} tasks - Current array of tasks
 * @returns {Array} New array with only active tasks
 * 
 * Why: Bonus feature for "Clear Completed" button
 * Cleans up the task list by removing finished tasks
 */
export const clearCompletedTasks = (tasks) => {
  // Return new array keeping only incomplete tasks
  return tasks.filter((task) => !task.completed);
};

/**
 * Counts total tasks
 * @param {Array} tasks - Current array of tasks
 * @returns {number} Total count of tasks
 * 
 * Why: Useful for analytics or UI statistics
 */
export const getTotalTasks = (tasks) => {
  return tasks.length;
};

/**
 * Gets completion percentage
 * @param {Array} tasks - Current array of tasks
 * @returns {number} Percentage of completed tasks (0-100)
 * 
 * Why: Could be used to show progress bar to user
 */
export const getCompletionPercentage = (tasks) => {
  if (tasks.length === 0) return 0; // Avoid division by zero

  const completed = getCompletedTasks(tasks);
  return Math.round((completed / tasks.length) * 100);
};
