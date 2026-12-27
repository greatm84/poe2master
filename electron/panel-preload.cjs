const { ipcRenderer } = require('electron');
let last = '', page = 0, clock;
ipcRenderer.on('guide:draw', (_, {title,rows,note,hint,key}) => {
  const get = id => document.getElementById(id);
  const signature = JSON.stringify([title,rows]);
  if (last !== signature) page = 0;
  last = signature;
  clearInterval(clock);
  get('title').textContent = title;
  get('hint').textContent = hint + (key ? '     ·     '+key+'  숨기기' : '');
  const list = get('rows');
  list.replaceChildren();
  if (!rows.length) list.textContent = note;
  for (const [label,detail] of rows) {
    const item = document.createElement('section');
    const name = document.createElement('strong');
    name.textContent = label;
    item.append(name,document.createTextNode(detail));
    list.append(item);
  }
  const pages = [[]];
  let height = 0;
  for (const row of list.children) {
    if (height + row.offsetHeight > 315 && height) { pages.push([]); height = 0; }
    pages.at(-1).push(row);
    height += row.offsetHeight;
  }
  function paint() {
    page %= pages.length;
    for (const row of list.children) row.hidden = !pages[page].includes(row);
    get('page').textContent = pages.length > 1 ? (page+1)+' / '+pages.length : '';
  }
  paint();
  if (pages.length > 1) clock = setInterval(() => { page++; paint(); },6500);
});
