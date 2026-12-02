// Weekly plan for Objective First (B1 → B2 First). 5 exercises a week, Monday–Friday; teacher review every Friday.
// Each exercise in content/weekN.js can set its own skill / skills / label (Grammar, Use of English, Listening…).
import { WEEKS } from './content/index.js?v=1';

export const SKILLS = {
  reading:{label:'Reading',color:'var(--c-read)',abbr:'R'},
  listening:{label:'Listening',color:'var(--c-listen)',abbr:'L'},
  writing:{label:'Writing',color:'var(--c-write)',abbr:'W'},
  speaking:{label:'Speaking',color:'var(--c-speak)',abbr:'S'},
  use:{label:'Use of English',color:'var(--c-lang)',abbr:'U'},
};
export const SLOTS = [
  { slot:'a', skill:'reading', skills:['reading','writing'], label:'Reading & Writing' },
  { slot:'b', skill:'listening', skills:['listening'], label:'Listening' },
  { slot:'c', skill:'speaking', skills:['speaking'], label:'Speaking & Words' },
];
export const EXTRA_SLOTS = [
  { slot:'d', skill:'reading', skills:['reading'], label:'Reading' },
  { slot:'e', skill:'writing', skills:['writing'], label:'Writing & Words' },
];
export function slotsOf(settings, w){
  if (Number(settings?.exercises_per_week) !== 5) return SLOTS;
  if (w != null && settings.five_from && weekStart(settings, w) < settings.five_from) return SLOTS;
  return [...SLOTS, ...EXTRA_SLOTS];
}
export const defaultStudyDays = settings => (Number(settings?.exercises_per_week) === 5) ? [1,2,3,4,5] : [1,3,4];

export const toISO = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`; };
export const parseISO = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
export const addDays = (s, n) => { const d = parseISO(s); d.setDate(d.getDate()+n); return toISO(d); };
export const diffDays = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000);
export const todayISO = () => toISO(new Date());
// ISO weekday: Monday = 1 … Sunday = 7
export const isoWeekday = s => { const g = parseISO(s).getDay(); return g === 0 ? 7 : g; };
export const mondayOf = s => addDays(s, -(isoWeekday(s) - 1));

// Roadmap for the weeks that don't have exercises written yet (shown in the Plan tab).
export const ROADMAP = [
  [3,'Use of English Part 3: word formation · work & study','B1+ → B2'],[4,'Reading Part 5: multiple choice · opinion texts','B2'],
  [5,'Listening Parts 1 & 3: short extracts, matching speakers','B2'],[6,'Writing Part 1: essay (for and against)','B2'],
  [7,'Reading Parts 6 & 7: gapped text, multiple matching','B2'],[8,'Review + mini mock: Reading & Use of English','B2'],
  [9,'Listening Parts 2 & 4: sentence completion, interview','B2'],[10,'Writing Part 2: article, review, report','B2'],
  [11,'Speaking: interview, long turn, discussion','B2'],[12,'Mixed practice: weak points again','B2'],
  [13,'Mock: Reading & Use of English (timed)','B2 First'],[14,'Mock: Writing + Listening','B2 First'],[15,'Mock: Speaking + final review','B2 First'],
];

// Weeks run Monday–Sunday with the review on Friday. If the plan starts mid-week, week 1 is longer:
// it runs from the start date until the Sunday after the NEXT Friday, so the first review is that Friday.
const week2Start = st => isoWeekday(st.start_date) === 1 ? addDays(st.start_date, 7) : addDays(mondayOf(st.start_date), 14);
export function planInfo(settings){
  const w2 = week2Start(settings);
  const weeks = 1 + Math.max(1, Math.ceil((diffDays(w2, settings.exam_date) + 1) / 7));
  return { w1: settings.start_date, weeks, written: WEEKS.length };
}
export const weekStart = (settings, w) => w <= 1 ? settings.start_date : addDays(week2Start(settings), (w-2)*7);
export const weekEnd = (settings, w) => addDays(weekStart(settings, w + 1), -1);
export const reviewDate = (settings, w) => w <= 1 ? (isoWeekday(settings.start_date) === 1 ? addDays(settings.start_date, 4) : addDays(week2Start(settings), -3)) : addDays(weekStart(settings, w), 4);
export function weekOf(settings, iso){ if (iso < settings.start_date) return 0; const w2 = week2Start(settings); return iso < w2 ? 1 : Math.floor(diffDays(w2, iso) / 7) + 2; }
export function weekMeta(w){
  const c = WEEKS[w-1]; if (c) return { theme:c.theme, level:c.level, focus:c.focus, ready:true };
  const r = ROADMAP.find(x => x[0] === w);
  return r ? { theme:r[1], level:r[2], focus:'', ready:false } : { theme:'Exam practice', level:'B2 First', focus:'', ready:false };
}
export function exercisesOf(settings, w){
  const c = WEEKS[w-1]; const ws = weekStart(settings, w);
  const slots = slotsOf(settings, w);
  const days = [...(settings.study_days?.length ? settings.study_days : defaultStudyDays(settings))].map(Number).sort((a,b)=>a-b);
  const first = w === 1 && isoWeekday(settings.start_date) !== 1; // long first week: everything opens on the start date
  const we = weekEnd(settings, w);
  const study = []; for (let d = ws; d <= we; d = addDays(d, 1)) if (days.includes(isoWeekday(d))) study.push(d);
  const openList = first ? [ws, ...study.filter(d => d > ws)] : study;
  return slots.map((S, i) => {
    const ex = c?.tasks?.[S.slot];
    const dayIdx = i < openList.length ? i : openList.length - 1;
    const sug = first
      ? (openList[dayIdx] || ws)
      : addDays(ws, ((days[i] ?? days[days.length-1] ?? 4) - isoWeekday(ws)));
    const date = first ? ws : sug;
    return { id:`w${w}-${S.slot}`, week:w, slot:S.slot, skill:S.skill, skills:S.skills, slotLabel:(ex && ex.label) || S.label, date, suggest:first ? sug : null, ready:!!ex, level:c?.level, theme:c?.theme, ...(ex||{ title:S.label, mins:18, sections:[] }) };
  });
}
export function findExercise(settings, taskId){ const m = /^w(\d+)-([a-e])$/.exec(taskId||''); if (!m) return null; const w = Number(m[1]); if (w < 1 || w > planInfo(settings).weeks) return null; return exercisesOf(settings, w).find(e => e.slot === m[2]); }
