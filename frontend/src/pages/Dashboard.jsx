import { useCallback, useEffect, useState } from 'react';
import CategoryChart from '../components/CategoryChart.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import { date, money } from '../components/format.js';
import { useAuth } from '../context/AuthContext.jsx';
import * as api from '../services/api.js';

export default function Dashboard() {
  const { signOut } = useAuth();
  const [data, setData] = useState(null), [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false), [note, setNote] = useState(null);
  const fail = e => setNote({ type: 'error', text: e.message });
  const load = useCallback(() => Promise.all([api.getExpenses(), api.getSummary()])
    .then(([list, summary]) => setData({ list, summary })).catch(fail), []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (note) { const t = setTimeout(() => setNote(null), 4000); return () => clearTimeout(t); } }, [note]);

  async function run(action, text) {
    setBusy(true);
    try { await action(); setNote({ type: 'ok', text }); await load(); return true; }
    catch (e) { fail(e); return false; }
    finally { setBusy(false); }
  }
  async function save(values) {
    const ok = await run(() => api.saveExpense(values, editing?._id), editing ? 'Expense updated' : 'Expense added');
    if (ok) setEditing(null);
    return ok;
  }
  function remove(x) {
    if (!window.confirm(`Delete ${x.category} expense of ${money(x.amount)}?`)) return;
    run(async () => { await api.deleteExpense(x._id); if (editing?._id === x._id) setEditing(null); }, 'Expense deleted');
  }

  return (
    <div className="shell">
      <nav>
        <strong>Expense Tracker</strong>
        <a href="#overview">Overview</a><a href="#expenses">Expenses</a>
        <button className="plain" onClick={signOut}>Log out</button>
      </nav>
      <main>
        {note && <p className={`toast ${note.type}`} role="status">{note.text}</p>}
        <h1 id="overview">Overview</h1>
        {!data ? <p>Loading… <button className="plain" onClick={load}>Retry</button></p> : <>
          <dl className="stats">
            <div><dt>Total expenses</dt><dd>{money(data.summary.total)}</dd></div>
            <div><dt>Transactions</dt><dd>{data.summary.count}</dd></div>
            <div><dt>Highest expense</dt><dd>{money(data.summary.highest)}</dd></div>
          </dl>
          <div className="two">
            <section className="panel"><h2>By category</h2><CategoryChart data={data.summary.byCategory} /></section>
            <section className="panel"><h2>Recent expenses</h2>
              {data.summary.recent.length ? <ul>{data.summary.recent.map(x => <li key={x._id}><span>{x.category}</span><b>{money(x.amount)}</b></li>)}</ul> : <p>Nothing recorded yet.</p>}
            </section>
          </div>
          <ExpenseForm key={editing?._id || 'new'} editing={editing} busy={busy} onSave={save} onCancel={() => setEditing(null)} />
          <section className="panel" id="expenses">
            <h2>All expenses</h2>
            {!data.list.length ? <p>No expenses yet. Use the form above to add your first one.</p> : (
              <div className="scroll"><table>
                <thead><tr>{['Category', 'Amount', 'Created At', 'Updated At', 'Comments', 'Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{data.list.map(x => (
                  <tr key={x._id}>
                    <td>{x.category}</td><td>{money(x.amount)}</td><td>{date(x.createdAt)}</td><td>{date(x.updatedAt)}</td><td>{x.comments || '-'}</td>
                    <td>
                      <button className="plain" disabled={busy} onClick={() => { setEditing(x); document.querySelector('.entry').scrollIntoView(); }}>Edit</button>
                      <button className="plain danger" disabled={busy} onClick={() => remove(x)}>Delete</button>
                    </td>
                  </tr>))}
                </tbody>
              </table></div>)}
          </section>
        </>}
      </main>
    </div>
  );
}
