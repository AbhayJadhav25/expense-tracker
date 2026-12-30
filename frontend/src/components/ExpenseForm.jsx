const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Healthcare', 'Entertainment', 'Others'];
export default function ExpenseForm({ editing, busy, onSave, onCancel }) {
  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    if (await onSave(Object.fromEntries(new FormData(form)))) form.reset();
  }
  return (
    <form className="panel entry" onSubmit={submit}>
      <h2>{editing ? 'Edit expense' : 'Add expense'}</h2>
      <label>Category
        <select name="category" defaultValue={editing?.category || ''} required>
          <option value="" disabled>Select</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" defaultValue={editing?.amount} required /></label>
      <label>Comments (optional)<input name="comments" maxLength="200" defaultValue={editing?.comments} /></label>
      <button disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add expense'}</button>
      {editing && <button type="button" className="plain" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
