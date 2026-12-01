import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyTask = { title: '', description: '', status: 'pending', priority: 'medium', due_date: '' };

export default function TaskModal({ task, onClose, onSave }) {
  const [form, setForm] = useState(task || emptyTask);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(task || emptyTask); }, [task]);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    await onSave({ ...form, title: form.title.trim() });
    setSaving(false);
  }

  return (
    <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <section className="modal">
        <div className="modal-head">
          <div><span className="eyebrow">TASK WORKSPACE</span><h2>{task ? 'Edit task' : 'Create a task'}</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button>
        </div>
        <form onSubmit={submit} className="task-form">
          <label>Task title<input autoFocus name="title" value={form.title} onChange={change} placeholder="e.g. Deploy application" required maxLength="100" /></label>
          <label>Description<textarea name="description" value={form.description || ''} onChange={change} placeholder="Add a few details..." rows="3" /></label>
          <div className="form-grid">
            <label>Status<select name="status" value={form.status} onChange={change}><option value="pending">Pending</option><option value="in_progress">In progress</option><option value="completed">Completed</option></select></label>
            <label>Priority<select name="priority" value={form.priority} onChange={change}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
          </div>
          <label>Due date<input type="date" name="due_date" value={form.due_date || ''} onChange={change} /></label>
          <div className="modal-actions"><button type="button" className="button button-ghost" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button></div>
        </form>
      </section>
    </div>
  );
}