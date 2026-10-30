import assert from 'node:assert/strict';
import { findClassroom, localToday } from '../src/lib/classroom.ts';

const today = '2024-01-01';
const cases = [
  ['2024-01-01', '2024-02-11', null],
  ['2024-01-01', '2024-02-12', 'infants'],
  ['2024-01-01', '2024-12-31', 'infants'],
  ['2024-01-01', '2025-01-01', 'young-toddlers'],
  ['2024-01-01', '2025-12-31', 'young-toddlers'],
  ['2024-01-01', '2026-01-01', 'older-toddlers'],
  ['2024-01-01', '2026-12-31', 'older-toddlers'],
  ['2024-01-01', '2027-01-01', 'preschool'],
  ['2024-01-01', '2028-01-01', 'preschool'],
  ['2024-01-01', '2028-12-31', 'preschool'],
  ['2024-01-01', '2029-01-01', 'school-age'],
  ['2024-01-01', '2040-01-01', 'school-age'],
];
for (const [birth, start, expected] of cases) {
  assert.equal(findClassroom(birth, start, today).programSlug, expected, `${birth} on ${start}`);
}
assert.equal(findClassroom('2024-02-29', '2024-04-10', '2024-02-29').programSlug, null);
assert.equal(findClassroom('2024-02-29', '2024-04-11', '2024-02-29').programSlug, 'infants');
assert.equal(findClassroom('2024-02-29', '2025-02-28', '2024-02-29').programSlug, 'infants');
assert.equal(findClassroom('2024-02-29', '2025-03-01', '2024-02-29').programSlug, 'young-toddlers');
assert.match(findClassroom('2024-01-01', '2027-01-01', today).note, /overlap/i);
assert.match(findClassroom('2024-01-01', '2028-01-01', today).note, /confirm/i);
for (const [birth, start, now] of [
  ['2023-02-29', '2024-04-01', today],
  ['2024-13-01', '2024-04-01', today],
  ['2024-01-1', '2024-04-01', today],
  ['2024-01-02', '2024-04-01', today],
  ['2023-01-01', '2023-12-31', today],
  ['2024-01-01', '2023-12-31', today],
  ['2024-01-01', '2024-04-01', '2024-02-30'],
]) assert.throws(() => findClassroom(birth, start, now), Error);
assert.equal(findClassroom('2023-01-01', today, today).programSlug, 'young-toddlers');
assert.match(localToday(), /^\d{4}-\d{2}-\d{2}$/);
console.log('Classroom boundary and validation checks passed.');
