async function request(path, method = 'GET', body) {
  const token = localStorage.getItem('token');
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body)
  }).catch(() => { throw new Error('Cannot reach the server. Check that the backend is running.'); });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) window.dispatchEvent(new Event('logout'));
  if (!res.ok) throw new Error(data.message || 'Request failed. Check that the backend is running.');
  return data;
}
export const signup = body => request('/auth/signup', 'POST', body);
export const login = body => request('/auth/login', 'POST', body);
export const getExpenses = () => request('/expenses');
export const getSummary = () => request('/expenses/summary');
export const saveExpense = (body, id) => request(id ? `/expenses/${id}` : '/expenses', id ? 'PUT' : 'POST', body);
export const deleteExpense = id => request(`/expenses/${id}`, 'DELETE');
