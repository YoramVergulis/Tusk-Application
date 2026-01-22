# Phase 5: Testing Guide

## Overview

This guide will help you systematically test all features of the Task Manager application.

**Dev Server Location:** http://localhost:5173/

---

## ✅ CRUD Operations Testing

### Test 5.1: Add a Task

1. Open the app in browser
2. Type "Buy groceries" in the input field
3. Click "Add Task" or press Enter
4. ✓ Task should appear in the list with a checkbox

### Test 5.2: Add Multiple Tasks

1. Add tasks: "Finish project", "Call mom", "Exercise"
2. ✓ All tasks should appear in order

### Test 5.3: Add Empty Task (Should be Blocked)

1. Leave input field empty
2. Click "Add Task"
3. ✓ Nothing should happen (validation works)

### Test 5.4: Toggle Task Completion

1. Add a task
2. Click the checkbox next to the task
3. ✓ Task text should have strikethrough
4. ✓ Confetti animation should trigger
5. Click again to uncheck
6. ✓ Strikethrough should disappear

### Test 5.5: Edit Task Text

1. Click the "Edit" button on any task
2. Change the text to something new
3. Click "Save"
4. ✓ Task text should update immediately
5. Try clicking "Cancel" instead
6. ✓ Changes should be discarded

### Test 5.6: Delete a Task

1. Click the "Delete" button on a task
2. ✓ Task should disappear immediately

### Test 5.7: Delete All Tasks

1. Delete all tasks one by one
2. ✓ Empty state message should appear: "No tasks here! 🎉 Add one to get started."

---

## ✅ Filter Testing

### Test 5.8: Filter "All"

1. Add tasks: "Task 1", "Task 2"
2. Complete "Task 1"
3. Click "All" filter button
4. ✓ Both tasks should be visible

### Test 5.9: Filter "Active"

1. With same setup as above
2. Click "Active" filter button
3. ✓ Only "Task 2" (uncompleted) should show
4. ✓ Active task counter should show "1"

### Test 5.10: Filter "Completed"

1. Click "Completed" filter button
2. ✓ Only "Task 1" (completed) should show

### Test 5.11: Active Filter Button Highlight

1. Click different filter buttons
2. ✓ The active filter button should be visually highlighted (lighter background)

### Test 5.12: Active Task Counter

1. Add 3 tasks
2. Complete 1 task
3. ✓ Counter should show "2 tasks left"
4. Complete another task
5. ✓ Counter should update to "1 task left"

---

## ✅ localStorage Testing

### Test 5.13: Add Task → Refresh → Persists

1. Add task "Important"
2. Refresh the page (F5 or Ctrl+R)
3. ✓ "Important" task should still be there

### Test 5.14: Complete Task → Refresh → Persists

1. Add task "Learn React"
2. Check the checkbox to mark as completed
3. Refresh the page
4. ✓ Task should still be marked as completed (strikethrough visible)

### Test 5.15: Edit Task → Refresh → Persists

1. Edit a task to "New text"
2. Refresh the page
3. ✓ Edited text should still be there

### Test 5.16: Delete Task → Refresh → Persists

1. Delete a task
2. Refresh the page
3. ✓ Task should still be deleted (not reappear)

### Test 5.17: Check localStorage in DevTools

1. Open browser DevTools (F12)
2. Go to "Application" → "Local Storage" → "http://localhost:5173"
3. ✓ Look for "tasks" key containing JSON data
4. Add/edit/delete a task
5. ✓ localStorage "tasks" value should update

---

## ✅ Browser & Performance Testing

### Test 5.18: No Console Errors

1. Open browser DevTools (F12)
2. Go to "Console" tab
3. Perform several actions (add, edit, delete, filter, toggle)
4. ✓ No red error messages should appear

### Test 5.19: No Console Warnings

1. In Console tab, check for yellow warning messages
2. ✓ Should be minimal or none

### Test 5.20: App Loads Smoothly

1. Refresh the page
2. ✓ All content should appear immediately
3. ✓ No visible flashing or layout shifts

### Test 5.21: Interactions Are Responsive

1. Add multiple tasks (5+)
2. Click buttons, type in inputs, toggle tasks
3. ✓ App should respond immediately with no lag
4. ✓ Animations should be smooth

---

## ✅ UI/UX Testing

### Test 5.22: Light Purple Theme

1. Look at the app
2. ✓ Background should be light purple (#faf5ff)
3. ✓ Header should have purple gradient
4. ✓ Buttons should be purple-themed
5. ✓ Input fields should have purple accents

### Test 5.23: Responsive Design

1. Open DevTools (F12)
2. Click "Toggle Device Toolbar" to test mobile view
3. Test at different sizes:
   - Desktop (1024px+)
   - Tablet (768px)
   - Mobile (375px)
4. ✓ Layout should adapt properly at each size
5. ✓ Text should be readable
6. ✓ Buttons should be clickable

### Test 5.24: Confetti Effect

1. Add a task
2. Click the checkbox to mark complete
3. ✓ Colorful confetti particles should burst from checkbox
4. ✓ Particles should fade out smoothly
5. ✓ No confetti when unchecking a task

---

## ✅ Code Quality Checks (Optional)

### Check 5.25: Comments & Documentation

- [ ] Open [src/utils/taskHelpers.js](src/utils/taskHelpers.js) - all functions documented
- [ ] Open [src/App.jsx](src/App.jsx) - key sections commented
- [ ] Open component files - logic is clear

### Check 5.26: No Unused Code

- [ ] No unused imports (check each .jsx file)
- [ ] No commented-out code blocks
- [ ] No empty sections

---

## Summary

**Total Tests:** 26
**Estimated Time:** 15-20 minutes

Once you've completed these tests, you can commit to git:

```bash
git add .
git commit -m "Phase 5: Testing complete and code verified"
```

Then proceed to **Phase 6: Documentation** where we'll update the README.md file.
