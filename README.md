# Task Manager Application

A single-page task management application built with React 19 and Vite. This application allows users to create, edit, delete, and filter tasks with persistent storage via localStorage.

## Features

- **Task Management**: Create, read, update, and delete tasks (CRUD).
- **Filtering**: Filter tasks by status (All, Active, Completed).
- **Persistence**: Tasks are saved to localStorage, so they persist across page reloads.
- **Responsive Design**: Clean and minimalist interface that works on different screen sizes.
- **Task Counts**: View the number of active tasks remaining.

## Technical Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Standard CSS (Modular per component)
- **State Management**: React Hooks (`useState`, `useEffect`)
- **Data Persistence**: Browser `localStorage`

## Project Structure

```
To Do List/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Display/     # Task item display components
│   │   ├── Filters/     # Filter control components
│   │   ├── Input/       # Task input components
│   │   └── Lists/       # Task list container components
│   ├── utils/           # Helper functions (taskHelpers.js)
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
└── ...
```

## Getting Started

### Prerequisites

- Node.js installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd "To Do List"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Usage

- **Add a Task**: Type your task in the input field and press Enter or click "Add".
- **Complete a Task**: Click the checkbox next to a task to mark it as completed.
- **Edit a Task**: Click the "Edit" button on a task to modify its text. Save by pressing Enter or clicking "Save".
- **Delete a Task**: Click the "Delete" button to remove a task.
- **Filter Tasks**: Use the buttons at the bottom to filter between All, Active, and Completed tasks.

## License

This project is for educational purposes.
