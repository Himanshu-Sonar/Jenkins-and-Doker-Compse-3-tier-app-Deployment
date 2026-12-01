import { useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowUpRight, Check, CheckCircle2, Circle, Clock3, Command,
  LayoutDashboard, ListTodo, Plus, Search, SlidersHorizontal, Sparkles,
  Trash2, Pencil, CalendarDays, CircleHelp, Menu, X
} from 'lucide-react';
import TaskModal from './components/TaskModal.jsx';
import { getTasks, createTask, updateTask, deleteTask, patchTask } from './services/taskService.js';

const statusLabel = { pending: 'Pending', in_progress: 'In progress', completed: 'Completed' };
const priorityLabel = { low: 'Low', medium: 'Medium', high: 'High' };

function formatDate(value) {
  if (!value) return 'No due date';
  return new Date(`${value}T00:00:00`).toLocaleDateString('en', { month: 'short', day: 'numeric' });
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modalTask, setModalTask] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState('');

  async function refresh() {
    setLoading(true);
    const result = await getTasks();
    setTasks(result.tasks);
    setDemo(result.demo);
    setLoading(false);
  }

  useEffect(() => { refresh(); }, []);

  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    progress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length
  }), [tasks]);

  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchesQuery = `${task.title} ${task.description || ''}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === 'all' || task.status === filter);
  }), [tasks, query, filter]);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  }

  async function saveTask(task) {
    try {
      if (modalTask) await updateTask(modalTask.id, task, demo);
      else await createTask(task, demo);
      setModalOpen(false);
      setModalTask(null);
      await refresh();
      notify(modalTask ? 'Task updated' : 'Task created');
    } catch { notify('Could not save task. Check the API connection.'); }
  }

  async function removeTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await deleteTask(task.id, demo);
      await refresh();
      notify('Task deleted');
    } catch { notify('Could not delete task'); }
  }

  async function changeStatus(task) {
    const next = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await patchTask(task.id, { status: next }, demo);
      await refresh();
    } catch { notify('Could not update task status'); }
  }

  function openCreate() { setModalTask(null); setModalOpen(true); }
  function openEdit(task) { setModalTask(task); setModalOpen(true); }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Command size={20} /></div><span>task<span className="brand-accent">flow</span><i>.</i></span><button className="mobile-close icon-button" onClick={() => setMobileNav(false)}><X /></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          <button className="nav-item active" onClick={() => { setFilter('all'); setMobileNav(false); }}><LayoutDashboard size={18} /> Overview <span className="nav-indicator" /></button>
          <button className="nav-item" onClick={() => { setFilter('all'); setMobileNav(false); }}><ListTodo size={18} /> All tasks <span className="nav-count">{counts.total}</span></button>
          <button className="nav-item" onClick={() => { setFilter('in_progress'); setMobileNav(false); }}><Activity size={18} /> In progress</button>
          <button className="nav-item" onClick={() => { setFilter('completed'); setMobileNav(false); }}><CheckCircle2 size={18} /> Completed</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><Sparkles size={17} /><div><strong>Stay in motion</strong><p>Small steps make big progress.</p></div></div>
          <div className="profile"><div className="avatar">H</div><div className="profile-copy"><strong>Workspace owner</strong><span>Personal workspace</span></div><span className="online-dot" /></div>
        </div>
      </aside>

      {mobileNav && <div className="mobile-scrim" onClick={() => setMobileNav(false)} />}
      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)}><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-right"><span className="status-live"><i /> SYSTEM READY</span><div className="top-avatar">H</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR PRODUCTIVITY SPACE</div><h1>Make progress.<br /><span>One task at a time.</span></h1><p className="welcome-subtitle">A clear mind starts with a clear plan.</p></div>
            <button className="button button-primary create-button" onClick={openCreate}><Plus size={18} /> New task</button>
          </section>

          {demo && <div className="demo-banner"><span className="demo-pulse" /> DEMO MODE <span>Showing browser-saved sample tasks. Connect the Django API to switch to live data.</span></div>}

          <section className="stats-grid">
            <StatCard label="Total tasks" value={counts.total} icon={<ListTodo />} accent="white" note="Across your workspace" />
            <StatCard label="In progress" value={counts.progress} icon={<Activity />} accent="cyan" note="Work in motion" />
            <StatCard label="Pending" value={counts.pending} icon={<Clock3 />} accent="purple" note="Ready when you are" />
            <StatCard label="Completed" value={counts.completed} icon={<CheckCircle2 />} accent="lime" note="Tasks finished" />
          </section>

          <section className="task-section">
            <div className="section-heading"><div><div className="eyebrow">YOUR WORK QUEUE</div><h2>Tasks <span className="task-total">{visibleTasks.length.toString().padStart(2, '0')}</span></h2></div><div className="task-tools"><div className="search-box"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks..." /></div><div className="filter-wrap"><SlidersHorizontal size={15} /><select value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter tasks"><option value="all">All tasks</option><option value="pending">Pending</option><option value="in_progress">In progress</option><option value="completed">Completed</option></select></div></div></div>

            <div className="task-table">
              <div className="table-head"><span>TASK</span><span>STATUS</span><span>PRIORITY</span><span>DUE DATE</span><span>ACTIONS</span></div>
              {loading ? <div className="empty-state"><div className="loader" /><p>Loading your workspace...</p></div> :
                visibleTasks.length === 0 ? <div className="empty-state"><div className="empty-icon"><ListTodo /></div><strong>No tasks found</strong><p>Create a task or change your search filters.</p><button className="button button-secondary" onClick={openCreate}><Plus size={16} /> Create first task</button></div> :
                visibleTasks.map(task => <article className="task-row" key={task.id}>
                  <div className="task-name-cell"><button className={`task-check ${task.status === 'completed' ? 'is-checked' : ''}`} onClick={() => changeStatus(task)} aria-label="Toggle task completion">{task.status === 'completed' && <Check size={13} />}</button><div className="task-title-wrap"><strong className={task.status === 'completed' ? 'done-title' : ''}>{task.title}</strong><span>{task.description || 'No description added'}</span></div></div>
                  <div><span className={`status-pill ${task.status}`}><i />{statusLabel[task.status] || task.status}</span></div>
                  <div><span className={`priority-tag ${task.priority}`}><i />{priorityLabel[task.priority] || task.priority}</span></div>
                  <div className="due-date"><CalendarDays size={14} />{formatDate(task.due_date)}</div>
                  <div className="row-actions"><button className="icon-button" onClick={() => openEdit(task)} aria-label="Edit task"><Pencil size={15} /></button><button className="icon-button delete-action" onClick={() => removeTask(task)} aria-label="Delete task"><Trash2 size={15} /></button></div>
                </article>)
              }
            </div>
            <div className="table-footer"><span>Showing <strong>{visibleTasks.length}</strong> of <strong>{tasks.length}</strong> tasks</span><span className="footer-sync"><span /> {demo ? 'LOCAL DEMO DATA' : 'LIVE API CONNECTED'}</span></div>
          </section>

          <footer className="footer"><span>© 2026 TASKFLOW</span><span>FOCUS ON WHAT MATTERS <ArrowUpRight size={13} /></span></footer>
        </div>
      </main>
      {modalOpen && <TaskModal task={modalTask} onClose={() => setModalOpen(false)} onSave={saveTask} />}
      {toast && <div className="toast"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}

function StatCard({ label, value, icon, accent, note }) {
  return <div className={`stat-card accent-${accent}`}><div className="stat-top"><span>{label}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value.toString().padStart(2, '0')}</div><div className="stat-note"><span />{note}</div></div>;
}