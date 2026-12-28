const $ = s => document.querySelector(s);
const el = (tag, html = '', cls = '') => { const e = document.createElement(tag); e.innerHTML = html; e.className = cls; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem('v2' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('v2' + k, JSON.stringify(v)); } catch (e) {} }
};
const NAMES = { L: 'A. Listening', V: 'B. Vocabulary & Structures', R: 'C. Reading' };
const TIPS = {
  L: ['Đọc câu hỏi trước khi nghe, gạch chân từ khóa.', 'Mỗi bài nghe 2 lần: lần 1 trả lời, lần 2 kiểm tra.', 'Chú ý số, giờ, giá tiền và các từ but, actually.', 'Câu True/False thường được diễn đạt bằng từ khác.'],
  V: ['Đọc cả câu, xem từ đứng trước và sau chỗ trống.', 'Hội thoại công sở: chọn câu lịch sự và giải quyết vấn đề.', 'How often → số lần; Where → địa điểm; Why → lý do.', 'Loại đáp án sai trước, không bỏ trống.'],
  R: ['Đọc câu hỏi trước, sau đó tìm từ khóa trong bài.', 'Để ý ngày, giờ, tên người và các từ not, only, all.', 'Ghép mục: tìm từ đồng nghĩa.', 'Chọn tiêu đề: đọc câu đầu và ý chính của mỗi đoạn.']
};
const PLANS = [
  [['Lời chào', 'Dear Mr Nam, / Hi Mai,'], ['Lý do viết', 'I am sorry, but… / I joined…'], ['Chi tiết', 'I have… because… / I exercise on…'], ['Đề nghị', 'Could I…? / Would you like to…?'], ['Kết', 'Thank you, / See you,']],
  [['Lời chào', 'Hi Kim, / Dear Ms Lan,'], ['Vấn đề', 'I understand that… / We have received…'], ['Nguyên nhân, chi tiết', 'One possible cause is… / Could you tell me…?'], ['Giải pháp', 'We could… Alternatively,… / Let’s share…'], ['Đề xuất và kết', 'I recommend… because… / Could you confirm? Best regards,']]
];

function speak(text) {
  if (!window.speechSynthesis) return alert('Trình duyệt này không đọc được, hãy mở bằng Chrome hoặc Safari.');
  speechSynthesis.cancel();
  text.split(/\n|(?=\b[MW]: )/).filter(t => t.trim()).forEach(line => {
    const u = new SpeechSynthesisUtterance(line.replace(/^[MW]: /, ''));
    u.lang = 'en-US'; u.rate = 0.85; u.pitch = line.startsWith('M:') ? 0.75 : 1.15;
    speechSynthesis.speak(u);
  });
}

const CARDS = {
  'Công việc': 'colleague|đồng nghiệp;line manager|quản lý trực tiếp;workload|khối lượng công việc;deadline|hạn chót;promotion|thăng chức;salary|lương;department|phòng ban;shift|ca làm;leave|nghỉ phép;payroll|bảng lương',
  'Họp và dự án': 'agenda|chương trình họp;priority|việc ưu tiên;schedule|lịch trình;update|cập nhật;postpone|hoãn lại;target|mục tiêu;presentation|bài thuyết trình;feedback|phản hồi;confirm|xác nhận;cooperate|hợp tác',
  'Khách hàng và giải pháp': 'client|khách hàng;guest|khách lưu trú;booking|đặt chỗ;complaint|lời phàn nàn;refund|hoàn tiền;invoice|hóa đơn;issue|vấn đề;solution|giải pháp;recommend|đề xuất;improve|cải thiện',
  'Sức khỏe và đời sống': 'exercise|tập thể dục;membership|gói thành viên;healthy|lành mạnh;apartment|căn hộ;rent|tiền thuê;hometown|quê hương;traffic|giao thông;weather|thời tiết'
};

let level = store.get('level') || 0;

function render() {
  const d = DATA[level], saved = store.get('ans' + level), app = $('#app');
  app.innerHTML = ''; app.className = '';
  const items = [];
  $('#levels').innerHTML = DATA.map((x, i) => `<button data-level="${i}" class="${i === level ? 'on' : ''}">${x.name}</button>`).join('');

  for (const key of ['L', 'V', 'R']) {
    const sec = el('section', `<h2>${NAMES[key]}</h2><details><summary>Mẹo làm bài</summary><ul>${TIPS[key].map(t => `<li>${t}</li>`).join('')}</ul></details>`);
    sec.id = key; app.append(sec);
    if (key === 'V') {
      const list = el('details', '<summary>Từ vựng ôn tập (bấm thẻ để xem nghĩa)</summary>');
      for (const [topic, words] of Object.entries(CARDS)) {
        list.append(el('h3', topic));
        const grid = el('div', '', 'cards');
        words.split(';').forEach(w => {
          const [en, vi] = w.split('|');
          const card = el('button', en, 'card');
          card.type = 'button';
          card.onclick = () => { card.textContent = card.textContent === en ? vi : en; };
          grid.append(card);
        });
        list.append(grid);
      }
      sec.append(list);
    }
    if (key === 'L') sec.append(el('p', 'Luyện nghe thêm: <a href="https://gehlibrary.netlify.app/nghe/a1/" target="_blank" rel="noopener">Thư viện Nghe A1 (GEH)</a>'));
    for (const p of d[key]) {
      sec.append(el('h3', esc(p.t)));
      if (p.sc) {
        const bar = el('p', '<button type="button">▶ Nghe</button><button type="button">■ Dừng</button>');
        const [play, stop] = bar.querySelectorAll('button');
        play.onclick = () => speak(p.sc);
        stop.onclick = () => window.speechSynthesis && speechSynthesis.cancel();
        sec.append(bar);
      }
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
      const max = Math.round(items.filter(x => x.key === k).reduce((a, x) => a + x.w, 0));
      const got = score ? Math.round(score[k] * 10) / 10 : 0;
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
