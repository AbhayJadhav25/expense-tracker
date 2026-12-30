// API smoke test. Start the server first; creates two throwaway users.
import assert from 'node:assert/strict';
const base = process.env.API || 'http://localhost:5000/api';
async function call(path, status, method = 'GET', body, token) {
  const r = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: body && JSON.stringify(body) });
  assert.equal(r.status, status, `${method} ${path}`);
  return r.json();
}
async function user(tag) {
  const email = `${tag}${Date.now()}@test.com`, u = { name: tag, email, password: 'secret1', confirmPassword: 'secret1' };
  await call('/auth/signup', 201, 'POST', u);
  await call('/auth/signup', 409, 'POST', u);
  await call('/auth/login', 401, 'POST', { email, password: 'wrong' });
  return (await call('/auth/login', 200, 'POST', u)).token;
}
const a = await user('a'), b = await user('b');
await call('/expenses', 401);
await call('/expenses', 400, 'POST', { category: 'Food', amount: -1 }, a);
const one = await call('/expenses', 201, 'POST', { category: 'Food', amount: 100.1 }, a);
const two = await call('/expenses', 201, 'POST', { category: 'Travel', amount: 200.2 }, a);
assert.equal((await call('/expenses', 200, 'GET', null, a))[0]._id, two._id);
assert.equal((await call('/expenses', 200, 'GET', null, b)).length, 0);
await call(`/expenses/${one._id}`, 404, 'PUT', { category: 'Food', amount: 1 }, b);
await call(`/expenses/${one._id}`, 404, 'DELETE', null, b);
const edited = await call(`/expenses/${one._id}`, 200, 'PUT', { category: 'Bills', amount: 300 }, a);
assert.ok(edited.updatedAt > one.updatedAt);
assert.equal(edited.createdAt, one.createdAt);
let s = await call('/expenses/summary', 200, 'GET', null, a);
assert.deepEqual([s.total, s.count, s.highest, s.byCategory.length], [500.2, 2, 300, 2]);
await call(`/expenses/${one._id}`, 200, 'DELETE', null, a);
s = await call('/expenses/summary', 200, 'GET', null, a);
assert.deepEqual([s.total, s.count], [200.2, 1]);
console.log('All API tests passed');
