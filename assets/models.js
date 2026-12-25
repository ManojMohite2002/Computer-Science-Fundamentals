const models = [];
const queue = [8,4,2].map((ms,i) => ({name:'ABC'[i],ms}));
const events = [];
let time = 0;
while (queue.length) {
  const job = queue.shift();
  const use = Math.min(2,job.ms);
  time += use;
  job.ms -= use;
  if (job.ms) queue.push(job);
  events.push(job.name + ' runs to ' + time + ' ms · pending ' +
    (queue.map(j => j.name + '(' + j.ms + ')').join(' → ') || 'none'));
}
models.push(['Jobs A, B and C arrive together. Quantum 2 ms. Parentheses show remaining time.',events]);

const frames = [], pages = [];
let faults = 0;
for (const id of [1,2,3,1,4,2,5]) {
  const hit = frames.includes(id);
  if (!hit) {
    faults++;
    if (frames.length === 3) frames.shift();
    frames.push(id);
  }
  pages.push('Read ' + id + (hit ? ' · hit' : ' · fault') + ' · [' + frames.join(', ') + '] · faults ' + faults);
}
models.push(['Three frames, oldest first. Predict the victim when page 4 arrives.',pages]);

const values = [8,4,2,6], passes = [values.join(' · ')];
for (let i=1; i<values.length; i++) {
  const value = values[i];
  let j = i;
  while (j && values[j-1] > value) {
    values[j] = values[j-1];
    j--;
  }
  values[j] = value;
  passes.push(values.join(' · ') + ' / sorted prefix ' + (i+1));
}
models.push(['Insertion sort grows a sorted prefix by one item per pass.', passes]);

const stack = [], fifo = [], history = [];
for (const item of ['A','B','C',null,null]) {
  const change = item ? 'Add ' + item : 'Remove ' + stack.pop() + ' from stack and ' + fifo.shift() + ' from queue';
  if (item) { stack.push(item); fifo.push(item); }
  history.push(change + ' · Stack [' + stack + '] · Queue [' + fifo + ']');
}
models.push(['Stack top is on the right. Queue front is on the left.',history]);
models.push(['Follow a worker that pauses for a disk read.',[
  'New · created','Ready · admitted','Running · dispatched','Blocked · disk request',
  'Ready · I/O completed','Running · dispatched','Terminated · finished'
]]);

const model = document.querySelector('#model');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
let position = 0;
function display() {
  const [intro, steps] = models[model.selectedIndex];
  document.querySelector('#context').textContent = intro;
  document.querySelector('#frame').textContent = (position+1) + '/' + steps.length + ' · ' + steps[position];
  back.disabled = position === 0;
  next.disabled = position === steps.length-1;
}
back.onclick = () => { position--; display(); };
next.onclick = () => { position++; display(); };
model.onchange = document.querySelector('#reset').onclick = () => { position=0; display(); };
display();
