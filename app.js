// ---------- এলিমেন্ট ধরা ----------
const listView = document.getElementById("listView");
const detailView = document.getElementById("detailView");
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const search = document.getElementById("q");

// ছোট হেল্পার: ট্যাগ বানায়, লেখা বসায়
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ---------- তালিকা দেখানো ----------
function renderList(filter = "") {
  grid.innerHTML = "";
  const word = filter.trim().toLowerCase();

  const found = services.filter(s =>
    (s.name + " " + s.summary + " " + s.keywords).toLowerCase().includes(word)
  );

  found.forEach(s => {
    const card = el("button", "card");
    card.appendChild(el("h2", "", s.name));
    card.appendChild(el("p", "", s.summary));
    card.onclick = () => { location.hash = s.id; };
    grid.appendChild(card);
  });

  empty.hidden = found.length > 0;
}

// ---------- বিস্তারিত পেজ ----------
function box(title, node) {
  const b = el("div", "box");
  b.appendChild(el("h3", "", title));
  b.appendChild(node);
  return b;
}

function listOf(tag, items) {
  const list = el(tag);
  items.forEach(i => list.appendChild(el("li", "", i)));
  return list;
}

function renderDetail(s) {
  detailView.innerHTML = "";
  const wrap = el("div", "detail");

  const back = el("button", "back", "← সব সেবা");
  back.onclick = () => { location.hash = ""; };
  wrap.appendChild(back);

  wrap.appendChild(el("h2", "", s.name));
  wrap.appendChild(el("p", "sum", s.summary));

  wrap.appendChild(box("কী কী লাগবে", listOf("ul", s.documents)));
  wrap.appendChild(box("আবেদনের ধাপ", listOf("ol", s.steps)));

  if (s.fees.length) {
    const dl = el("dl", "fees");
    s.fees.forEach(f => {
      dl.appendChild(el("dt", "", f.label));
      dl.appendChild(el("dd", "", f.amount));
    });
    wrap.appendChild(box("ফি", dl));
  }

  if (s.time) wrap.appendChild(box("সময়", el("p", "", s.time)));

  s.notes.forEach(n => wrap.appendChild(el("div", "note", n)));

  const link = el("a", "btn", s.portal.label + " খুলুন");
  link.href = s.portal.url;
  link.target = "_blank";
  link.rel = "noopener";
  wrap.appendChild(link);

  detailView.appendChild(wrap);
}

// ---------- কোন পেজ দেখাবে ঠিক করা ----------
function route() {
  const id = location.hash.slice(1);
  const service = services.find(s => s.id === id);

  if (service) {
    renderDetail(service);
    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo(0, 0);
  } else {
    detailView.hidden = true;
    listView.hidden = false;
  }
}

search.addEventListener("input", () => renderList(search.value));
window.addEventListener("hashchange", route);

renderList();
route();
