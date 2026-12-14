const available = (p, c, o) => p?.units[c * p.storageOptions.length + o] || 0;
function consolidate() {
  const result = [];
  for (const item of cart) {
    const prev = result.find(
      (x) =>
        x.id === item.id && x.color === item.color && x.option === item.option,
    );
    if (prev) prev.qty += item.qty;
    else result.push(item);
  }
  cart = result;
}
let heroTimer;
function rotateBanner() {
  clearInterval(heroTimer);
  const el = main.querySelector(".hero");
  if (!el) return;
  const list = products.filter(
    (p) => p.category === "PHONE" && p.stock && p.tagType !== "NORMAL",
  );
  if (!list.length) return el.remove();
  let i = 0;
  function draw() {
    const p = list[i];
    el.innerHTML = `<div><small>SMARTPHONE STORE　/　0${i + 1}　</small><h1>${esc(p.name)}</h1><p>${money(p.price)} · ${esc(p.specs?.screen || p.brand)}</p><a class="btn" href="#detail/${p.id}">Xem phiên bản ↗</a> <button class="soft" id="nextHero">Tiếp →</button></div><img src="${esc(p.image)}" alt="${esc(p.name)}">`;
    $("nextHero").onclick = next;
  }
  function next() {
    i = (i + 1) % list.length;
    draw();
  }
  draw();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    heroTimer = setInterval(() => {
      if (!el.isConnected) clearInterval(heroTimer);
      else if (!document.hidden && !el.matches(":hover,:focus-within")) next();
    }, 7000);
}
const selected = (k) => JSON.parse(localStorage.getItem(k + cartKey()) || "[]");
function togglePick(k, id) {
  let rows = selected(k);
  if (rows.includes(id)) rows = rows.filter((x) => x !== id);
  else if (k === "cmp" && rows.length >= 3)
    return message("Chọn tối đa 3 mẫu. Vào So sánh để bỏ bớt.");
  else rows.push(id);
  localStorage.setItem(k + cartKey(), JSON.stringify(rows));
  const el = $(k + id);
  if (el) el.textContent = pickLabel(k, id);
  if (location.hash === "#saved") saved();
}
function pickLabel(k, id) {
  return (
    (selected(k).includes(id) ? "✓ " : "＋ ") +
    (k === "cmp" ? "So sánh" : "Yêu thích")
  );
}
function picks(id) {
  return ["fav", "cmp"]
    .map(
      (k) =>
        `<button id="${k}${id}" class="soft" onclick="togglePick('${k}',${id})">${pickLabel(k, id)}</button>`,
    )
    .join("");
}
function saved() {
  const list = selected("cmp").map(find).filter(Boolean),
    fav = selected("fav").map(find).filter(Boolean);
  const row = (label, get) =>
    `<tr><th>${label}</th>${list.map((p) => `<td>${get(p)}</td>`).join("")}</tr>`;
  main.innerHTML = `<a href="#home">← Chọn thêm mẫu</a><h2>So sánh · ${list.length}/3</h2>${
    list.length
      ? `<div class="panel scroll"><table>${row("Sản phẩm", (p) => `<a href="#detail/${p.id}"><img width="100" src="${esc(p.image)}"><br>${esc(p.name)}</a>`)}${row("Giá cơ sở", (p) => money(p.price))}${[
          ["Màn hình", "screen"],
          ["Chip", "chip"],
          ["RAM", "ram"],
          ["Pin", "battery"],
          ["Camera", "camera"],
        ]
          .map(([n, k]) => row(n, (p) => esc(p.specs?.[k] || "—")))
          .join(
            "",
          )}${row("Phiên bản", (p) => esc(p.storageOptions.map((x) => x.capacity).join(", ")))}${row("", (p) => `<button class="soft" onclick="togglePick('cmp',${p.id})">Bỏ chọn</button>`)}</table></div>`
      : "Mở chi tiết sản phẩm và chọn ＋ So sánh."
  }<h2>Yêu thích</h2>${fav.map((p) => `<div class="line"><a href="#detail/${p.id}">${esc(p.name)}</a><button class="soft" onclick="togglePick('fav',${p.id})">Bỏ lưu</button></div>`).join("") || "Chưa lưu sản phẩm."}`;
}
async function profilePage() {
  const v = await api("profile");
  main.innerHTML = `<h2>Hồ sơ · ${esc(user.name)}</h2><form class="stack panel" id="pf"><h3>Thông tin nhận hàng</h3>${["customer", "phone", "address"].map((k, i) => `<label>${["Họ tên", "Điện thoại", "Địa chỉ"][i]}<input required name="${k}" value="${esc(v[k])}" ${i === 1 ? 'pattern="0[0-9]{9}"' : ""}></label>`).join("")}<button>Lưu hồ sơ</button></form><form class="stack panel" id="pw"><h3>Đổi mật khẩu</h3><input type="password" required name="current" placeholder="Mật khẩu hiện tại"><input type="password" name="new" required minlength="8" maxlength="128" placeholder="Mật khẩu mới từ 8 ký tự"><button>Đổi mật khẩu và đăng xuất</button></form>`;
  submit("pf", async (d) => {
    await api("profile", d);
    message("Đã lưu hồ sơ.");
  });
  submit("pw", async (d) => {
    await api("password", d);
    location.replace("#login");
    location.reload();
  });
}
async function reviewBox(id) {
  const panel = document.createElement("section");
  panel.className = "panel";
  main.append(panel);
  const rows = await api("reviews/" + id);
  panel.innerHTML = `<h3>Đánh giá từ người mua · ${rows.length}</h3>${rows.map((r) => `<p><b>${"★".repeat(r.stars)}</b>　${esc(r.body)}</p>`).join("") || "Chưa có nhận xét."}${user ? '<form class="stack" id="review"><p>Chỉ người đã nhận hàng được gửi hoặc cập nhật đánh giá.</p><select name="stars">' + [5, 4, 3, 2, 1].map((n) => '<option value="' + n + '">' + n + " sao</option>").join("") + '</select><input name="body" required minlength="2" maxlength="500" placeholder="Nhận xét của bạn"><button>Gửi đánh giá</button></form>' : ""}`;
  if (user && panel.isConnected)
    submit("review", async (d) => {
      await api("reviews/" + id, { ...d, stars: +d.stars });
      panel.remove();
      reviewBox(id);
    });
}
async function fillCheckout(f) {
  const [v, m] = await Promise.all([api("profile"), api("payment")]);
  for (const k of ["customer", "phone", "address"])
    if (v[k] && !f.elements[k].value) f.elements[k].value = v[k];
  if (m.qr)
    f.elements.payment.add(
      new Option("Chuyển khoản VietQR · Xem mã sau khi đặt", "qr"),
    );
}
function paymentBox(o, manage) {
  if (o.paid == null) return "COD";
  if (o.state === "cancel") return "VietQR · Đã hủy";
  if (o.paid) return "VietQR · Đã đối soát";
  if (manage) return "VietQR · Kiểm tra tiền vào trước khi xác nhận";
  return `<details open><summary>VietQR · Chờ đối soát</summary><p>Kiểm tra người nhận trong ứng dụng ngân hàng. Nhập đúng số tiền ${money(o.total)} và nội dung <b>DH${o.id}</b>. Nếu đã chuyển, không chuyển lại. Liên hệ cửa hàng để hủy.</p><img width="360" style="max-width:100%" src="/api/qr/${o.id}" alt="QR nhận tiền của cửa hàng"></details>VietQR`;
}
function unitsForm(p) {
  return (
    '<div class="unitgrid">' +
    p.units
      .map(
        (n, i) =>
          `<label>${esc(p.colors[Math.floor(i / p.storageOptions.length)].name)} · ${esc(p.storageOptions[i % p.storageOptions.length].capacity)}<input type="number" min="0" max="1000000" value="${n}" class="qty" required></label>`,
      )
      .join("") +
    "</div>"
  );
}
async function uploadPhoto() {
  const file = $("photo").files[0];
  if (!file) return;
  if (file.size > 5000000) throw Error("Ảnh tối đa 5 MB.");
  const data = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  return (await api("admin/photo", { data })).name;
}
