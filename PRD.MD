# Task Manager Application - Project Plan

## Project Overview

A single-page task management application built with React 19 and Vite. Users can create, edit, delete, and filter tasks with persistent storage via localStorage.

---

## 1. Technical Stack & Architecture Decisions

### Framework & Tools

- **React:** 19 (Functional Components only)
- **Build Tool:** Vite
- **State Management:** React Hooks (useState, useEffect) only
- **Styling:** Standard CSS (responsive, clean design)
- **Routing:** None (Single Page Application)
- **Data Persistence:** localStorage (JSON serialization)

### Why These Choices?

- React 19 with hooks is modern and performant for this use case
- Vite provides fast development experience
- No external state management keeps the project lightweight and educational
- localStorage is sufficient for client-side persistence without a backend

---

## 2. Directory Structure

```
To Do List/
├── PROJECT_PLAN.md (THIS FILE)
├── package.json (existing)
├── vite.config.js (existing)
├── eslint.config.js (existing)
├── index.html (existing)
├── README.md (existing)
│
├── public/
│
├── src/
│   ├── main.jsx (existing - entry point)
│   ├── index.css (existing - global styles)
│   ├── App.jsx (MODIFIED - main container)
│   ├── App.css (MODIFIED - app-level styles)
│   │
│   ├── components/
│   │   ├── TaskInput.jsx (NEW - input form)
│   │   ├── TaskInput.css (NEW - input styles)
│   │   │
│   │   ├── TaskFilters.jsx (NEW - filter buttons & counter)
│   │   ├── TaskFilters.css (NEW - filter styles)
│   │   │
│   │   ├── TaskList.jsx (NEW - task container)
│   │   ├── TaskList.css (NEW - list styles)
│   │   │
│   │   ├── TaskItem.jsx (NEW - individual task)
│   │   └── TaskItem.css (NEW - task item styles)
│   │
│   ├── utils/
│   │   └── taskHelpers.js (NEW - CRUD & filter logic)
│   │
│   └── assets/
```

### Directory Decision Rationale

- **components/:** All React components separated with their own CSS files for modularity
- **utils/:** Business logic (CRUD, filtering, localStorage) separated from UI for testability
- This separation follows the Single Responsibility Principle

---

## 3. Data Model & State Shape

### Task Object Structure

```javascript
{
  id: "unique-timestamp-or-uuid",        // Number or string (generated on creation)
  text: "Task description",               // String
  completed: false,                       // Boolean
  createdAt: "2026-01-18T10:30:00Z"      // ISO timestamp
}
```

### App-Level State (in App.jsx)

```javascript
const [tasks, setTasks] = useState([]); // Array of task objects
const [filter, setFilter] = useState("all"); // 'all', 'active', 'completed'
```

### Why This Structure?

- Simple and flat - no deeply nested objects
- `id` allows unique identification for updates/deletion
- `completed` boolean enables quick filtering
- `createdAt` can be used for sorting (bonus feature)
- localStorage can serialize/deserialize easily

---

## 4. Component Breakdown

### Component 1: App.jsx

**Responsibility:** Main container and state manager
**Props Passed:** None (root component)
**Local State:**

- `tasks` - array of all tasks
- `filter` - current filter setting

**Key Logic:**

- Initialize state from localStorage on mount
- CRUD function implementations (add, edit, toggle, delete)
- Pass data and handlers to child components
- Save to localStorage whenever tasks change

**Hooks Used:**

- `useState` - manage tasks and filter state
- `useEffect` - localStorage sync (two effects: load on mount, save on change)

---

### Component 2: TaskInput.jsx

**Responsibility:** Capture user input for new tasks
**Props:**

- `onAddTask(taskText)` - callback function from App

**Local State:**

- `inputValue` - controlled input field

**Key Features:**

- Text input field
- Add/Submit button
- Input validation (no empty tasks)
- Clear input after submission
- Enter key support

**Hooks Used:**

- `useState` - input field value

---

### Component 3: TaskFilters.jsx

**Responsibility:** Filter controls and active task counter
**Props:**

- `currentFilter` - current filter state from App
- `onFilterChange(filterType)` - callback from App
- `tasks` - to calculate active task count

**Key Features:**

- Three filter buttons: "All", "Active", "Completed"
- Visual highlight of active filter button
- Counter showing number of active tasks
- Optional: "Clear Completed" button

**Hooks Used:**

- None (pure presentation, using props)

---

### Component 4: TaskList.jsx

**Responsibility:** Container for filtered tasks
**Props:**

- `filteredTasks` - already filtered array
- `onToggleTask(id)` - callback from App
- `onDeleteTask(id)` - callback from App
- `onEditTask(id, newText)` - callback from App

**Key Features:**

- Maps filtered tasks to TaskItem components
- Displays empty state message if no tasks
- Passes task data and handlers to TaskItem

**Hooks Used:**

- None (pure presentation and mapping)

---

### Component 5: TaskItem.jsx

**Responsibility:** Individual task display and editing
**Props:**

- `task` - single task object
- `onToggle(id)` - callback to toggle completion
- `onDelete(id)` - callback to delete task
- `onEdit(id, newText)` - callback to edit task

**Local State:**

- `isEditing` - boolean to show edit mode
- `editText` - temporary text during editing

**Key Features:**

- Checkbox to toggle completion status
- Task text display (strikethrough if completed)
- Edit button → inline edit field with Save/Cancel
- Delete button with confirmation consideration
- Visual feedback for completed tasks

**Hooks Used:**

- `useState` - edit mode and edit text

---

## 5. Helper Functions (taskHelpers.js)

### addTask(tasks, taskText)

```
Input: current tasks array, new task text
Output: new tasks array with added task
Logic: Generate unique ID, create task object, return [...tasks, newTask]
```

### toggleTask(tasks, id)

```
Input: current tasks array, task ID
Output: new tasks array with toggled task
Logic: Find task, flip completed boolean, return updated array
```

### deleteTask(tasks, id)

```
Input: current tasks array, task ID
Output: new tasks array without the task
Logic: Filter out task with matching ID
```

### editTask(tasks, id, newText)

```
Input: current tasks array, task ID, new text
Output: new tasks array with updated task
Logic: Find task, update text, return updated array
```

### filterTasks(tasks, filterType)

```
Input: all tasks array, filter type ('all', 'active', 'completed')
Output: filtered tasks array
Logic:
- 'all' → return all tasks
- 'active' → return tasks where completed === false
- 'completed' → return tasks where completed === true
```

### getActiveTasks(tasks)

```
Input: tasks array
Output: count of active tasks
Logic: tasks.filter(t => !t.completed).length
```

### localStorage Integration

```
LOAD (on App mount):
- Try to read 'tasks' key from localStorage
- Parse JSON safely with try-catch
- Return empty array if parsing fails

SAVE (on tasks change via useEffect):
- Convert tasks array to JSON
- Save to localStorage with 'tasks' key
- No user-facing error (silent fail acceptable)
```

---

## 6. Styling Strategy

### Global Styles (index.css) - Minor additions

- Font family (clean, readable)
- Color variables (primary, secondary, success, danger)
- Basic reset/normalization

### App.css

- Main container layout
- Background color
- Responsive max-width container

### Component-Specific CSS

Each component has its own CSS file:

- **TaskInput.css** - Form styling, button hover states
- **TaskFilters.css** - Button styling, active state highlight, counter display
- **TaskList.css** - List container, empty state message
- **TaskItem.css** - Task item layout, checkbox, edit input, delete button, strikethrough effect

### Design Principles

- Clean, minimalist design
- Responsive (mobile-first approach)
- Clear visual feedback (hover, active, completed states)
- Accessible color contrast
- Intuitive spacing and alignment

---

## 7. Feature Implementation Order

### Phase 1: Foundation (Steps 1-2)

1. Create folder structure
2. Define task helpers and data model
3. Set up basic App.jsx with state

### Phase 2: Core Components (Step 3)

4. Build TaskInput component
5. Build TaskFilters component
6. Build TaskList component
7. Build TaskItem component
8. Wire all components together in App.jsx

### Phase 3: Styling (Step 4)

9. Style each component
10. Ensure responsiveness
11. Polish UI/UX

### Phase 4: Testing & Refinement

12. Test all CRUD operations
13. Test filtering
14. Test localStorage persistence
15. Browser testing

---

## 8. Key Implementation Decisions

### Decision 1: No Redux/Context API

**Rationale:** For a simple task manager, lifting state to App.jsx is sufficient. Adds unnecessary complexity and bundle size.
**Trade-off:** As app grows, would need to refactor to Context API or Redux.

### Decision 2: localStorage for Persistence

**Rationale:** No backend needed, simple implementation, sufficient for this use case.
**Limitation:** Only works on same device/browser, max storage ~5-10MB.

### Decision 3: Separate CSS Files per Component

**Rationale:** Modularity, easier to maintain, prevents CSS conflicts.
**Alternative Considered:** CSS Modules (not needed for this simple project).

### Decision 4: Helper Functions in Separate File

**Rationale:** Easier to test, reusable, separates business logic from UI.
**Benefit:** Can easily swap implementation or add logging/debugging.

### Decision 5: Task ID Generation Strategy

**Current Plan:** Use `Date.now()` + random string or simple counter
**Why:** Simple, doesn't require UUID library, works for this scope
**Alternative:** Could use `crypto.randomUUID()` for truly unique IDs

### Decision 6: Edit Mode Toggle in TaskItem

**Rationale:** Keep edit state localized to component, simpler than managing in App.jsx.
**Trade-off:** Edit state isn't persisted (lost on refresh), but that's acceptable.

### Decision 7: No Confirmation Dialog on Delete

**Rationale:** Keep simple, add if user requests
**User Experience:** Undo button possible in future enhancement

---

## 9. Browser APIs & Modern Features Used

- **localStorage API** - Persistent storage
- **Date.now()** - Task ID generation
- **Array methods** - map, filter, find
- **Destructuring & spread operator** - Modern JS
- **Optional chaining** - Safe property access
- **Template literals** - String formatting

---

## 10. Potential Enhancements (Out of Scope for Now)

1. Undo/Redo functionality
2. Task priority levels
3. Due dates
4. Categories/Tags
5. Drag-and-drop reordering
6. Dark mode toggle
7. Export tasks to JSON/CSV
8. Task search functionality
9. Keyboard shortcuts
10. Animations on add/delete

---

## 11. Success Criteria

✅ App loads without errors
✅ Can add new tasks
✅ Can toggle task completion
✅ Can edit task text
✅ Can delete tasks
✅ Filters work correctly (All/Active/Completed)
✅ Active task counter updates correctly
✅ Tasks persist in localStorage
✅ Tasks load on page refresh
✅ UI is responsive and user-friendly
✅ Code is well-commented and readable
✅ No console errors or warnings

---

## 12. Estimated Timeline

- Step 1 (Setup): 5 minutes
- Step 2 (Helpers): 10 minutes
- Step 3 (Components): 45 minutes
- Step 4 (Styling): 30 minutes
- **Total: ~90 minutes**

---

## Next Steps

**Please review this plan and let me know:**

1. Any changes to the directory structure?
2. Any changes to the component breakdown?
3. Any different styling approach preferred?
4. Any decision you'd like me to modify?
5. Ready to proceed with Step 1?

Once approved, I'll proceed with implementation as planned.
