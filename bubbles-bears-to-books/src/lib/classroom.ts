export type ClassroomResult = {
  programSlug: string | null;
  stage: 'bubbles' | 'bears' | 'books' | null;
  title: string;
  ageLabel: string;
  note: string;
};

const DAY_MS = 86_400_000;

type CalendarDate = { year: number; month: number; day: number; timestamp: number };

function parseDate(value: string, label: string): CalendarDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error(`Enter a valid ${label} in YYYY-MM-DD format.`);

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  if (
    year < 1 ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`Enter a valid ${label} in YYYY-MM-DD format.`);
  }
  return { year, month, day, timestamp: date.getTime() };
}

/** Today's local calendar date, suitable for a date input's minimum value. */
export function localToday(): string {
  const now = new Date();
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Suggest a classroom based on the child's age on their intended start date. */
export function findClassroom(birthDate: string, startDate: string, today?: string): ClassroomResult {
  const birth = parseDate(birthDate, 'date of birth');
  const start = parseDate(startDate, 'start date');
  const current = parseDate(today ?? new Date().toISOString().slice(0, 10), 'today date');

  if (birth.timestamp > current.timestamp) throw new Error('Date of birth cannot be in the future.');
  if (start.timestamp < birth.timestamp) throw new Error('Start date cannot be before the date of birth.');
  if (start.timestamp < current.timestamp) throw new Error('Start date cannot be in the past.');

  const days = Math.floor((start.timestamp - birth.timestamp) / DAY_MS);
  let months = (start.year - birth.year) * 12 + start.month - birth.month;
  if (start.day < birth.day) months -= 1;
  const ageLabel = months < 1
    ? `${days} ${days === 1 ? 'day' : 'days'} old`
    : months < 24
      ? `${months} ${months === 1 ? 'month' : 'months'} old`
      : `${Math.floor(months / 12)} ${Math.floor(months / 12) === 1 ? 'year' : 'years'}${months % 12 ? `, ${months % 12} ${months % 12 === 1 ? 'month' : 'months'}` : ''} old`;

  if (days < 42) return {
    programSlug: null, stage: null, title: 'Not quite ready yet', ageLabel,
    note: 'Infant care begins at 6 weeks. Contact the center to plan your start date.',
  };
  if (months < 12) return {
    programSlug: 'infants', stage: 'bubbles', title: 'Infants', ageLabel,
    note: 'Infant care is for children from 6 weeks until 12 months.',
  };
  if (months < 24) return {
    programSlug: 'young-toddlers', stage: 'bears', title: 'Young Toddlers', ageLabel,
    note: 'The center can confirm the right classroom and availability.',
  };
  if (months < 36) return {
    programSlug: 'older-toddlers', stage: 'bears', title: 'Older Toddlers', ageLabel,
    note: 'The center can confirm the right classroom and availability.',
  };
  if (months < 48) return {
    programSlug: 'preschool', stage: 'books', title: 'Preschool', ageLabel,
    note: 'Published age ranges overlap at age 3. The center can confirm the best classroom.',
  };
  if (months < 60) return {
    programSlug: 'preschool', stage: 'books', title: 'Preschool', ageLabel,
    note: 'Contact the center to confirm preschool placement and availability.',
  };
  return {
    programSlug: 'school-age', stage: 'books', title: 'School Age', ageLabel,
    note: 'Contact the center to discuss school-age care and availability.',
  };
}
