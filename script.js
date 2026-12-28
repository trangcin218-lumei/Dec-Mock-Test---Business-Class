const $ = s => document.querySelector(s);
const el = (tag, html = '', cls = '') => { const e = document.createElement(tag); e.innerHTML = html; e.className = cls; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const NAMES = { L: 'A. Listening', V: 'B. Vocabulary & Structures', R: 'C. Reading' };
const TIPS = {
  L: ['Đọc câu hỏi trước khi nghe, gạch chân từ khóa.', 'Mỗi bài nghe 2 lần: lần 1 trả lời, lần 2 kiểm tra.', 'Chú ý số, giờ, giá tiền và các từ but, actually.', 'Câu True/False thường được diễn đạt bằng từ khác.'],
  V: ['Đọc cả câu, xem từ đứng trước và sau chỗ trống.', 'Hội thoại công sở: chọn câu lịch sự và giải quyết vấn đề.', 'How often → số lần; Where → địa điểm; Why → lý do.', 'Loại đáp án sai trước, không bỏ trống.'],
  R: ['Đọc câu hỏi trước, sau đó tìm từ khóa trong bài.', 'Để ý ngày, giờ, tên người và các từ not, only, all.', 'Ghép mục: tìm từ đồng nghĩa.', 'Chọn tiêu đề: đọc câu đầu và ý chính của mỗi đoạn.']
};
const WORDS = 'deadline: hạn chót|workload: khối lượng công việc|revenue: doanh thu|target: mục tiêu|colleague: đồng nghiệp|line manager: quản lý trực tiếp|invoice: hóa đơn|issue: vấn đề|solution: giải pháp|client: khách hàng|demonstration: buổi giới thiệu sản phẩm|recommend: đề xuất|priority: việc ưu tiên|responsibility: trách nhiệm|promotion: thăng chức|salary: lương|membership: gói thành viên|schedule: lịch trình|cooperation: sự hợp tác|complaint: lời phàn nàn';
const PLANS = [
  [['Lời chào', 'Dear Ms Hoa, / Hi Lan,'], ['Lý do viết', 'I am sorry, but… / I joined…'], ['Chi tiết', 'I have… because… / I exercise on…'], ['Đề nghị', 'Could I…? / Would you like to…?'], ['Kết', 'Thank you, / See you,']],
  [['Lời chào', 'Hi Alex, / Dear Ms Taylor,'], ['Vấn đề', 'I understand that… / We have received…'], ['Nguyên nhân, chi tiết', 'One possible cause is… / Could you tell me…?'], ['Giải pháp', 'We could… Alternatively,… / Let’s share…'], ['Đề xuất và kết', 'I recommend… because… / Could you confirm? Best regards,']]
];

let level = store.get('level') || 0;

function render() {
  const d = DATA[level], saved = store.get('ans' + level), app = $('#app');
  app.innerHTML = ''; app.className = '';
  const items = [];
  $('#levels').innerHTML = DATA.map((x, i) => `<button data-level="${i}" class="${i === level ? 'on' : ''}">${x.name}</button>`).join('');

  for (const key of ['L', 'V', 'R']) {
    const sec = el('section', `<h2>${NAMES[key]}</h2><details><summary>Mẹo làm bài</summary><ul>${TIPS[key].map(t => `<li>${t}</li>`).join('')}</ul></details>`);
    sec.id = key; app.append(sec);
    if (key === 'V') sec.append(el('details', `<summary>Danh sách từ ôn tập</summary><table>${WORDS.split('|').map(w => `<tr><td><b>${w.split(': ')[0]}</b></td><td>${w.split(': ')[1]}</td></tr>`).join('')}</table>`));
    for (const p of d[key]) {
      sec.append(el('h3', esc(p.t)));
      if (p.au) sec.append(el('div', `<audio controls preload="metadata" src="audio/${p.au}.mp3" onerror="this.nextElementSibling.hidden=false"></audio><p hidden class="fb">Chưa có file nghe audio/${p.au}.mp3</p>`));
      if (p.x) sec.append(el('div', esc(p.x), 'box pre'));
      p.qs.forEach((q, n) => {
        const i = items.length;
        const input = q.o
          ? q.o.map(o => `<label><input type="radio" name="q${i}" value="${esc(o)}"> ${esc(o)}</label>`).join('')
          : `<input type="text" name="q${i}" aria-label="Câu trả lời" autocomplete="off">`;
        const box = el('div', `<b class="pre">${n + 1}. ${esc(q.q)}</b>${input}`, 'q');
        sec.append(box); items.push({ ...q, key, box });
      });
    }
  }

  const w = el('section', '<h2>D. Writing</h2><p>Chọn MỘT trong hai đề. Phần này giáo viên chấm (10 điểm).</p>');
  w.id = 'W'; app.append(w);
  d.W.forEach((t, n) => {
    w.append(el('h3', t.t));
    w.append(el('div', `<div><div class="box pre">${esc(t.p)}</div><details><summary>Cấu trúc bài viết</summary><table>${PLANS[level].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></details><br><details><summary>Bài mẫu</summary><div class="box pre">${esc(t.s)}</div></details></div><div><textarea data-w="${n}" aria-label="Bài viết"></textarea><p></p></div>`, 'duo'));
    const area = w.querySelector(`[data-w="${n}"]`);
    const count = () => { area.nextElementSibling.textContent = `${area.value.trim() ? area.value.trim().split(/\s+/).length : 0} / ${d.limit} từ`; };
    area.value = store.get(`w${level}-${n}`) || '';
    area.oninput = () => { count(); store.set(`w${level}-${n}`, area.value); };
    count();
  });

  app.append(el('p', '<button class="main" id="submit">Nộp bài</button><span id="after" hidden><button id="only">Chỉ xem câu sai</button><button id="redoWrong">Làm lại câu sai</button></span><button id="redoAll">Làm lại cả bài</button>'));

  const value = box => {
    const x = box.querySelector('input[type=radio]:checked') || box.querySelector('input[type=text]');
    return x ? x.value : '';
  };
  const norm = s => s.toLowerCase().trim().replace(/[.!]$/, '').replace(/\s+/g, ' ');

  function showMap(score) {
    $('#map').innerHTML = `<b>Kết quả ${d.name}</b>` + Object.keys(NAMES).map(k => {
      const max = items.filter(x => x.key === k).reduce((a, x) => a + x.w, 0);
      const got = score ? score[k] : 0;
      return `<a class="row" href="#${k}"><span>${NAMES[k].slice(3).split(' ')[0]}</span><span class="bar"><i style="width:${got / max * 100}%"></i></span><span>${score ? got : '–'}/${max}</span></a>`;
    }).join('') + '<a class="row" href="#W"><span>Writing</span><span>Giáo viên chấm</span><span>10đ</span></a>';
  }

  function grade() {
    const score = { L: 0, V: 0, R: 0 };
    const answers = items.map(x => value(x.box));
    items.forEach((x, i) => {
      const ok = x.a.split('|').some(a => norm(a) === norm(answers[i]));
      if (ok) score[x.key] += x.w;
      x.box.classList.add(ok ? 'ok' : 'no');
      if (!ok) x.box.append(el('p', 'Đáp án: ' + esc(x.a.split('|')[0]), 'fb'));
      x.box.querySelectorAll('input').forEach(n => { n.disabled = true; });
    });
    store.set('ans' + level, answers);
    showMap(score);
    $('#submit').hidden = true; $('#after').hidden = false;
  }

  function fill(answers) {
    items.forEach((x, i) => x.box.querySelectorAll('input').forEach(n => {
      if (n.type === 'text') n.value = answers[i] || '';
      else n.checked = n.value === answers[i];
    }));
  }

  showMap();
  $('#submit').onclick = () => { grade(); $('header').scrollIntoView(); };
  $('#only').onclick = e => { e.target.textContent = app.classList.toggle('onlywrong') ? 'Xem cả bài' : 'Chỉ xem câu sai'; };
  $('#redoWrong').onclick = () => {
    const keep = items.map(x => x.box.classList.contains('ok') ? value(x.box) : '');
    store.set('ans' + level, null); store.set('keep' + level, keep); render();
  };
  $('#redoAll').onclick = () => {
    if (!confirm('Xóa toàn bộ bài làm và làm lại?')) return;
    ['ans', 'keep'].forEach(k => store.set(k + level, null));
    [0, 1].forEach(n => store.set(`w${level}-${n}`, null));
    render();
  };

  if (saved) { fill(saved); grade(); }
  else if (store.get('keep' + level)) fill(store.get('keep' + level));
}

$('#levels').onclick = e => {
  if (e.target.dataset.level === undefined) return;
  level = Number(e.target.dataset.level); store.set('level', level); render();
};
render();
