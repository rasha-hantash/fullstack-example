# bun-react-tailwind-shadcn-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

This project was created using `bun init` in bun v1.3.5. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
Backend API Endpoints to Build (Node.js/Express)

GET /api/tasks - Fetch all tasks with optional filtering

Query params: status (pending/completed), search (text search)
Returns array of task objects


POST /api/tasks - Create a new task

Body: { title, description, dueDate }
Returns created task with generated ID


PATCH /api/tasks/:id - Update task status or details

URL param: task ID
Body: partial task object
Returns updated task


DELETE /api/tasks/:id - Delete a task

URL param: task ID
Returns success message



Frontend Features to Build
Feature 1: Task List View
Requirements:

Display all tasks in a list
Add a search input that filters tasks as you type (debounced)
Add filter buttons for "All", "Pending", "Completed"
Show loading state while fetching
Auto-refresh task list every 30 seconds

Hooks you'll practice: useState, useEffect, useRef (for debouncing), useMemo (for filtering logic)
Feature 2: Task Creation Form
Requirements:

Form with title, description, and due date fields
Disable submit button while request is in progress
Clear form after successful submission
Show validation errors without submitting to server
Focus title input when form mounts

Hooks you'll practice: useState, useRef (for input focus), useCallback (for memoized handlers)
Feature 3: Individual Task Detail View
Requirements:

Click a task to navigate to /tasks/:id
Display full task details on separate page/view
"Back to list" navigation
Edit mode toggle for updating task
Delete button with confirmation

Hooks you'll practice: useParams (for route ID), useState, useEffect (fetch single task)
Feature 4: Task Statistics Dashboard
Requirements:

Show total tasks, completed count, pending count
Display percentage completion
Show tasks grouped by due date (overdue, today, this week, later)
Calculate average completion time (you'll need to add completedAt timestamp)

Hooks you'll practice: useMemo (for expensive calculations), useEffect, useState
Bonus Challenges (if you finish early)

Optimistic Updates: Update UI immediately, rollback on error
Real-time Counter: Show "Last updated X seconds ago" that ticks every second
Scroll to Top: Auto-scroll when navigating between views (useEffect + useRef)
Previous/Next Navigation: Navigate between tasks without going back to list (useLocation for state passing)

Tips for the Interview Setting

Start with the simplest endpoint and feature first
Verbalize your hook choices ("I'm using useMemo here because...")
Ask about priorities if 45 minutes feels tight
Write TODO comments for features you'd add with more time
Consider edge cases but don't over-engineer

This setup gives you practical experience with data fetching, state management, routing, performance optimization, and real-world patterns you'd encounter in any full-stack role. Build these one at a time and you'll be very prepared!Claude is AI and can make mistakes. Please double-check responses.