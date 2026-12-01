const API_BASE = '/api/tasks/';
const STORAGE_KEY = 'taskflow-demo-tasks';

const starterTasks = [
  {
    id: 'demo-1',
    title: 'Prepare deployment pipeline',
    description: 'Review the Docker build and deployment stages.',
    status: 'in_progress',
    priority: 'high',
    due_date: '2026-11-28',
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-2',
    title: 'Document environment setup',
    description: 'Write down the steps required to run the project.',
    status: 'pending',
    priority: 'medium',
    due_date: '2026-11-30',
    created_at: new Date().toISOString()
  },
  {
    id: 'demo-3',
    title: 'Check application health',
    description: 'Verify the application after deployment.',
    status: 'completed',
    priority: 'low',
    due_date: '2026-11-25',
    created_at: new Date().toISOString()
  }
];

function readDemoTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(starterTasks));
  return starterTasks;
}

function writeDemoTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

async function request(path = '', options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  if (response.status === 204) return null;
  return response.json();
}

// If Django is not running yet, local demo data keeps the frontend usable.
// Once /api/tasks/ responds, all operations use the Django REST API.
export async function getTasks() {
  try {
    const data = await request();
    return { tasks: Array.isArray(data) ? data : (data.results || []), demo: false };
  } catch {
    return { tasks: readDemoTasks(), demo: true };
  }
}

export async function createTask(task, demo) {
  if (!demo) return request('', { method: 'POST', body: JSON.stringify(task) });
  const tasks = readDemoTasks();
  const created = { ...task, id: crypto.randomUUID(), created_at: new Date().toISOString() };
  writeDemoTasks([created, ...tasks]);
  return created;
}

export async function updateTask(id, task, demo) {
  if (!demo) return request(`${id}/`, { method: 'PUT', body: JSON.stringify(task) });
  const tasks = readDemoTasks().map(item => String(item.id) === String(id)
    ? { ...item, ...task, updated_at: new Date().toISOString() } : item);
  writeDemoTasks(tasks);
  return tasks.find(item => String(item.id) === String(id));
}

export async function deleteTask(id, demo) {
  if (!demo) return request(`${id}/`, { method: 'DELETE' });
  writeDemoTasks(readDemoTasks().filter(item => String(item.id) !== String(id)));
}

export async function patchTask(id, patch, demo) {
  if (!demo) return request(`${id}/`, { method: 'PATCH', body: JSON.stringify(patch) });
  return updateTask(id, { ...readDemoTasks().find(item => String(item.id) === String(id)), ...patch }, true);
}