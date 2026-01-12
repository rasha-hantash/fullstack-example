import { Router, type Request, type Response } from "express";

// If you omit `type` in `import { type Request }`:
// - In TS, it may become a runtime import in some module settings.
// - Using `type` guarantees it’s erased at runtime (no extra JS import).
// It’s mostly about keeping runtime output clean + avoiding edge cases.

export const taskRouter = Router();

type TaskStatus = "pending" | "completed";

type Task = {
  id: string;
  title: string;
  description?: string;
  dueDate?: string; // optional for Feature 2
  status: TaskStatus;
};

// pretend this is your database (in-memory array)
let TASKS: Task[] = [
  { id: "1", title: "Buy groceries", description: "Milk, eggs, bread", status: "pending" },
  { id: "2", title: "Ship invoices", description: "January invoices", status: "completed" },
  { id: "3", title: "Book flights", description: "NYC → SF", status: "pending" },
];

/**
# all tasks
GET /api/tasks

# only pending
GET /api/tasks?status=pending

# text search
GET /api/tasks?search=invoice

# combined
GET /api/tasks?status=pending&search=book
**/

// GET /api/tasks?status=pending|completed&search=text
taskRouter.get("/", (req: Request, res: Response<Task[]>) => {
  const { search, status } = req.query;

  let results = TASKS;

  // filter by status
  if (status === "pending" || status === "completed") {
    results = results.filter((t) => t.status === status);
  }

  // text search (title + description)
  if (typeof search === "string" && search.trim() !== "") {
    const q = search.toLowerCase();
    results = results.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        // yes, you want the `?` because description is optional
        t.description?.toLowerCase().includes(q)
    );
  }

  // per README: return array
  res.json(results);
});

// POST /api/tasks
// Body: { title, description?, dueDate? }
taskRouter.post("/",(req: Request<{}, {}, { title?: unknown; description?: unknown; dueDate?: unknown }>, res: Response) => {
    const { title, description, dueDate } = req.body;

    const errors: Record<string, string> = {};

    if (typeof title !== "string" || title.trim() === "") {
      errors.title = "Title is required.";
    }

    if (description !== undefined && typeof description !== "string") {
      errors.description = "Description must be a string.";
    }

    if (dueDate !== undefined) {
      if (typeof dueDate !== "string" || dueDate.trim() === "") {
        errors.dueDate = "Due date must be a non-empty string.";
      } else {
        const d = new Date(dueDate);
        if (Number.isNaN(d.getTime())) {
          errors.dueDate = "Due date must be a valid date.";
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ errors });
    }

    const newTask: Task = {
      id: String(Date.now()), // demo id
      title: title.trim(),
      description: typeof description === "string" && description.trim() !== "" ? description.trim() : undefined,
      dueDate: typeof dueDate === "string" && dueDate.trim() !== "" ? dueDate.trim() : undefined,
      status: "pending",
    };

    TASKS = [newTask, ...TASKS];
    return res.status
})
