const ids = [101, 103, 108, 112, 115, 120, 125];
const cells = ids.map(id => {
  const cell = document.createElement('b');
  cell.textContent = id;
  document.querySelector('#ids').append(cell);
  return cell;
});

function lab(selector, run) {
  const area = document.querySelector(selector);
  const form = area.querySelector('form');
  const trace = area.querySelector('.trace');
  function update() {
    trace.replaceChildren();
    run(form.elements[0].value, form.elements[1].selectedIndex, trace);
  }
  form.onsubmit = event => { event.preventDefault(); update(); };
  update();
}

lab('#cpu', (raw, policy, trace) => {
  const values = raw.split(',').map(s => s.trim());
  if (values.length > 8 || values.some(s => !/^[1-9][0-9]?$/.test(s))) {
    trace.textContent = 'Enter 1–8 positive durations from 1 to 99.';
    return;
  }
  const jobs = values.map((n,i) => ({id: String.fromCharCode(65+i), duration: Number(n)}));
  if (policy === 1) jobs.sort((a,b) => a.duration - b.duration);
  const timeline = document.createElement('div');
  timeline.className = 'timeline';
  let clock = 0, waiting = 0;
  for (const job of jobs) {
    const box = document.createElement('b');
    box.textContent = job.id + ' · ' + clock + '–' + (clock + job.duration);
    box.style.flexGrow = job.duration;
    timeline.append(box);
    waiting += clock;
    clock += job.duration;
  }
  trace.append(timeline, 'Mean wait ' + (waiting / jobs.length).toFixed(2) + ' ms · Finish ' + clock + ' ms');
});

lab('#search', (raw, _, trace) => {
  cells.forEach(cell => cell.classList.remove('seen'));
  const target = Number(raw);
  let lo = 0, hi = ids.length - 1;
  const probes = [];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    cells[mid].classList.add('seen');
    probes.push(ids[mid]);
    if (ids[mid] === target) break;
    if (ids[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  trace.textContent = (lo <= hi ? 'Found' : 'Absent') + ' · ' + probes.join(' → ');
});

lab('#testing', (raw, version, trace) => {
  const q = Number(raw);
  const expected = Number.isInteger(q) && q >= 1 && q <= 10;
  const actual = Number.isInteger(q) && q > 0 && (version === 0 ? q < 10 : q <= 10);
  const label = x => x ? 'accept' : 'reject';
  trace.textContent = (actual === expected ? 'PASS' : 'FAIL') +
    ' · Expected ' + label(expected) + ' · Observed ' + label(actual);
});
