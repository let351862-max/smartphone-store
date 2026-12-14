const $ = (id) => document.getElementById(id),
  main = $("main");
const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const money = (n) => n.toLocaleString("vi-VN") + " ₫";
let user,
  products = [],
  cart = [],
  adminData,
  group = "ALL",
  query = "",
  sort = "",
  limit = 0,
  timer;
const find = (id) => products.find((p) => p.id == id);
const fields = (f) => Object.fromEntries(new FormData(f));
function message(t) {
  $("notice").textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($("notice").textContent = ""), 4000);
}
async function api(path, data) {
  const response = await fetch(
    "/api/" + path,
    data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {},
  );
  const result = await response.json();
  if (!response.ok)
    throw Error(
      typeof result.detail === "string"
        ? result.detail
        : "Kiểm tra lại các trường thông tin.",
    );
  return result;
}
const cartKey = () => "smart-cart-" + (user?.id || "guest");
function header() {
  $("nav").innerHTML =
    `<a href="#saved">So sánh · Yêu thích</a>${user ? `${user.admin ? '<a href="#admin">Quản trị</a>' : ""}<a href="#profile">Hồ sơ</a><a href="#orders">Đơn hàng</a><button class="plain" onclick="logout()">Thoát · ${esc(user.name)}</button>` : '<a href="#login">Đăng nhập</a>'}<a class="pill" href="#cart">Giỏ hàng · ${cart.reduce((s, l) => s + l.qty, 0)}</a>`;
}
function save() {
  localStorage.setItem(cartKey(), JSON.stringify(cart));
  header();
}
async function boot() {
  [user, products] = await Promise.all([api("me"), api("products")]);
  cart = JSON.parse(localStorage.getItem(cartKey()) || "[]");
  header();
  await route();
}
async function logout() {
  await api("logout", {});
  location.replace("#home");
  location.reload();
}
function go(path) {
  if (location.hash === "#" + path) route();
  else location.hash = path;
}
function reset() {
  group = "ALL";
  query = "";
  limit = 0;
  sort = "";
  $("search").reset();
  go("home");
}
document.querySelector(".logo").onclick = (e) => {
  e.preventDefault();
  reset();
};
$("search").onsubmit = (e) => {
  e.preventDefault();
  query = fields(e.target).q;
  group = "ALL";
  limit = 0;
  go("home");
};
function home() {
  main.innerHTML = `<section class="hero"></section><div class="service"><b>Miễn phí giao hàng</b><b>Thanh toán khi nhận</b><button class="plain" onclick="assistantBox.showModal()">Tư vấn theo ngân sách ↗</button></div>
 <div class="groups">${Object.entries({
   ALL: "Tất cả",
   HOT: "Bán chạy",
   NEW: "Hàng mới",
   APPLE: "iPhone",
   SAMSUNG: "Samsung",
   XIAOMI: "Xiaomi",
   OPPO: "OPPO",
   ACCESSORY: "Phụ kiện",
 })
   .map(
     ([v, n]) =>
       `<button class="${v === group ? "" : "soft"}" onclick="group='${v}';home()">${n}</button>`,
   )
   .join("")}</div>
 <div class="row"><h2 id="count"></h2><div><select id="limit" aria-label="Khoảng giá" onchange="limit=+this.value;grid()"><option value="0">Mọi mức giá</option>${[5, 10, 15, 20, 30].map((x) => `<option value="${x}">Dưới ${x} triệu</option>`).join("")}</select>
 <select id="sort" aria-label="Sắp xếp" onchange="sort=this.value;grid()"><option value="">Mặc định</option><option value="1">Giá tăng dần</option><option value="-1">Giá giảm dần</option></select></div></div><div id="grid"></div>`;
  if (!find(7) || query || group !== "ALL")
    main.querySelector(".hero").remove();
  rotateBanner();
  $("limit").value = limit;
  $("sort").value = sort;
  grid();
}
function grid() {
  let rows = products.filter(
    (p) =>
      (group === "ALL" ||
        group === p.tagType ||
        group === p.category ||
        (p.category === "PHONE" && group === p.brand)) &&
      (!limit || p.price < limit * 1e6) &&
      norm([p.name, p.brand, ...p.keywords].join(" ")).includes(norm(query)),
  );
  if (sort) rows.sort((a, b) => sort * (a.price - b.price));
  $("count").textContent =
    (query ? "Kết quả cho “" + query + "”" : "Sản phẩm") + " · " + rows.length;
  $("grid").innerHTML =
    rows
      .map(
        (p) =>
          `<a class="card" href="#detail/${p.id}"><small>${esc(p.brand)} &nbsp; ${!p.stock ? "· Hết hàng" : p.tagType === "HOT" ? "· Bán chạy" : p.tagType === "NEW" ? "· Mới" : ""}</small><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}"><strong>${esc(p.name)}</strong><small>${esc(p.specs?.screen?.split(" ").slice(0, 3).join(" ") || p.storageOptions[0].capacity)} · ${p.stock ? "Còn hàng" : "Hết hàng"}</small><span class="price">${money(p.price)}</span><del>${p.oldPrice > p.price ? money(p.oldPrice) : ""}</del><span class="link">Chọn phiên bản →</span></a>`,
      )
      .join("") ||
    '<p>Không có kết quả. <button onclick="reset()">Xóa bộ lọc</button></p>';
}
function title(p, index) {
  const capacity = p.storageOptions[index].capacity;
  return p.category === "PHONE"
    ? p.name.replace(/\b\d+(?:GB|TB)\b(?!\/)/i, capacity)
    : p.name;
}
function detail(id, c = 0, o) {
  const p = find(id);
  if (!p) return (main.textContent = "Sản phẩm đã ngừng bán.");
  o ??= Math.max(
    0,
    p.storageOptions.findIndex((s) => !s.priceAdd),
  );
  const option = p.storageOptions[o],
    color = p.colors[c];
  const stock = available(p, c, o);
  const choices = (list, current, fn) =>
    list
      .map(
        (x, i) =>
          `<button class="${i === current ? "" : "soft"}" onclick="${fn(i)}">${esc(x.name || x.capacity)}</button>`,
      )
      .join("");
  main.innerHTML = `<a href="#home">← Danh mục</a><div class="panel detail"><img src="${esc(color.image || p.image)}" alt="${esc(p.name)}"><div><small>${esc(p.brand)} · Còn ${stock} phiên bản này</small><h2>${esc(title(p, o))}</h2><h2 class="price">${money(p.price + option.priceAdd)}</h2><p>Màu sắc</p>${choices(p.colors, c, (i) => `detail(${p.id},${i},${o})`)}<p>Phiên bản</p>${choices(p.storageOptions, o, (i) => `detail(${p.id},${c},${i})`)}<p>${Object.values(
    p.specs || {},
  )
    .filter(Boolean)
    .map(esc)
    .join(
      " · ",
    )}</p><button ${!stock ? "disabled" : ""} onclick="add(${p.id},${c},${o})">${stock ? "Thêm vào giỏ hàng" : "Hết hàng"}</button><hr>${picks(p.id)}</div></div>`;
  reviewBox(p.id);
}
function add(id, color, option) {
  if (
    cart
      .filter((l) => l.id === id && l.color === color && l.option === option)
      .reduce((s, l) => s + l.qty, 0) >=
    Math.min(99, available(find(id), color, option))
  )
    return message("Đã đạt số lượng tồn kho.");
  const line = cart.find(
    (l) => l.id === id && l.color === color && l.option === option,
  );
  if (line) line.qty++;
  else cart.push({ id, color, option, qty: 1 });
  save();
  message("Đã thêm sản phẩm vào giỏ hàng.");
}
function change(i, d) {
  const l = cart[i];
  if (d > 0 && l.qty >= Math.min(99, available(find(l.id), l.color, l.option)))
    return message("Đã đạt giới hạn kho.");
  if (d === -99) d = -l.qty;
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  save();
  basket();
}
function basket() {
  consolidate();
  let total = 0,
    valid = true;
  const rows = cart
    .map((l, i) => {
      const p = find(l.id),
        opt = p?.storageOptions[l.option];
      const remove = `<button class="plain" onclick="change(${i},-99)">Xóa</button>`;
      if (!opt) {
        valid = false;
        return `<p>Sản phẩm đã ẩn ${remove}</p>`;
      }
      const max = Math.min(99, available(p, l.color, l.option));
      if (l.qty > max) valid = false;
      l.price = p.price + opt.priceAdd;
      total += l.price * l.qty;
      return `<div class="line"><img width="72" src="${esc(p.colors[l.color].image)}"><div><b>${esc(title(p, l.option))}</b><p>${esc(p.colors[l.color].name)} · ${esc(opt.capacity)}</p></div><div><button class="soft" onclick="change(${i},-1)">−</button> ${l.qty} <button class="soft" onclick="change(${i},1)" ${l.qty >= max ? "disabled" : ""}>+</button></div><b>${money(l.qty * l.price)}</b>${remove}${l.qty > max ? "Giới hạn hiện tại " + max + ". Giảm số lượng hoặc xóa." : ""}</div>`;
    })
    .join("");
  main.innerHTML = `<h2>Giỏ hàng</h2><section class="panel">${rows || "Giỏ hàng đang trống."}<h3>Tổng cộng · ${money(total)}</h3><a href="#home">← Tiếp tục chọn sản phẩm</a></section>`;
  if (!cart.length || !valid) return;
  if (!user)
    return main.insertAdjacentHTML(
      "beforeend",
      '<a class="btn" href="#login">Đăng nhập để đặt hàng</a>',
    );
  main.insertAdjacentHTML(
    "beforeend",
    `<form class="panel stack" id="checkout"><h2>Thông tin giao hàng</h2><input required minlength="2" maxlength="80" name="customer" placeholder="Họ tên người nhận"><input required name="phone" pattern="0[0-9]{9}" placeholder="Số điện thoại 10 chữ số"><input required minlength="5" maxlength="250" name="address" placeholder="Địa chỉ chi tiết"><label>Thanh toán · Miễn phí giao hàng<select name="payment"><option value="cod">Thanh toán khi nhận hàng (COD)</option></select></label><button>Đặt hàng · ${money(total)}</button></form>`,
  );
  fillCheckout($("checkout"));
  const key = crypto.randomUUID();
  submit("checkout", async (data) => {
    const res = await api("orders", {
      ...data,
      transfer: data.payment === "qr",
      items: cart,
      key,
    });
    cart = [];
    save();
    go("orders");
    message("Đã nhận đơn #" + res.id);
  });
}
function submit(id, fn) {
  $(id).onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    btn.disabled = true;
    try {
      await fn(fields(e.target));
    } catch (err) {
      message(err.message);
    } finally {
      btn.disabled = false;
    }
  };
}
function auth(reg) {
  const action = reg ? "Đăng ký" : "Đăng nhập";
  main.innerHTML = `<form id="auth" class="panel stack narrow"><h2>${action}</h2><input name="name" placeholder="Tên tài khoản" required pattern="[a-zA-Z0-9_.\\-]{3,40}"><small>3–40 ký tự không dấu, không khoảng trắng</small><input type="password" required name="password" minlength="8" maxlength="128" placeholder="Mật khẩu từ 8 ký tự"><button>${action}</button><a href="${reg ? "#login" : "#register"}">${reg ? "Đã có tài khoản? Đăng nhập" : "Tạo tài khoản mới"}</a></form>`;
  submit("auth", async (data) => {
    if (reg) await api("register", data);
    const guest = user ? [] : cart;
    await api("login", data);
    user = await api("me");
    cart = JSON.parse(localStorage.getItem(cartKey()) || "[]").concat(guest);
    localStorage.removeItem("smart-cart-guest");
    save();
    go(cart.length ? "cart" : user.admin ? "admin" : "home");
  });
}
const states = {
  new: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Đã giao và thu tiền",
  cancel: "Đã hủy",
};
function orderList(rows, manage = false) {
  return (
    rows
      .map((o) => {
        const next = {
          new: "confirmed",
          confirmed: "shipping",
          shipping: "done",
        }[o.state];
        const btn = (action, text) =>
          `<button onclick="advance(${o.id},'${action}')">${text}</button>`;
        return `<article class="panel"><div class="row"><b>Đơn #${o.id} · ${states[o.state]}</b><small>${new Date(o.created.replace(" ", "T") + "Z").toLocaleString("vi-VN")}</small></div>
 <p>${esc(o.customer)} · ${esc(o.phone)} · ${esc(o.address)}</p>
 ${o.items.map((l) => `<p>${l.qty} × ${esc(l.name.replace(/\b\d+(?:GB|TB)\b(?!\/)/i, l.variant))} · ${esc(l.color)} · ${esc(l.variant)} · ${money(l.price * l.qty)}</p>`).join("")}
 <h3>${paymentBox(o, manage)} · ${money(o.total)}</h3>${manage && next ? btn(next, o.paid === 0 ? "Xác nhận đã nhận tiền" : "Chuyển sang " + states[next]) : ""}${o.state === "new" && (manage || o.paid == null) ? btn("cancel", o.paid === 0 ? "Hủy nếu chưa nhận tiền" : "Hủy đơn") : ""}</article>`;
      })
      .join("") || "<p>Chưa có đơn hàng.</p>"
  );
}
async function advance(id, state) {
  if (
    !confirm(
      (state === "confirmed" &&
      adminData?.orders.find((o) => o.id === id)?.paid === 0
        ? "Chỉ xác nhận khi đã kiểm tra tiền vào tài khoản. "
        : "") +
        "Đơn #" +
        id +
        " → " +
        states[state] +
        "?",
    )
  )
    return;
  await api("orders/" + id + "/" + state, {});
  await route();
}
async function admin() {
  adminData = await api("admin");
  dashboard(view);
}
function edit(id) {
  const p = adminData.products.find((x) => x.id === id) || {
    stock: 20,
    active: true,
    image: adminData.products[0].image,
  };
  const input = (label, name, value, type = "text") =>
    `<label>${label}<input required type="${type}" name="${name}" value="${esc(value)}"></label>`;
  $("editor").innerHTML =
    `<form id="edit" class="stack panel">${input("Tên", "name", p.name)}${input("Thương hiệu", "brand", p.brand)}
 <select name="category"><option value="PHONE">Điện thoại</option><option value="ACCESSORY" ${p.category === "ACCESSORY" ? "selected" : ""}>Phụ kiện</option></select>
 ${input("Giá cơ sở", "price", p.price, "number")}${id ? unitsForm(p) : input("Tồn kho", "stock", p.stock, "number")}<label>Ảnh mới (tối đa 5 MB)<input id="photo" type="file" accept="image/png,image/jpeg,image/webp"></label>${input("Tên tệp ảnh trong web/images", "image", p.image.slice(7))}
 ${id ? "" : input("Các màu, ngăn bằng dấu phẩy", "colors", "Tiêu chuẩn") + input("Phiên bản và chênh lệch giá, ví dụ 128GB:0,256GB:500000", "variant", "Tiêu chuẩn")}<label>Từ khóa, cách nhau bằng dấu phẩy<input name="keywords" value="${esc(p.keywords?.join(", "))}"></label>
 <label><input type="checkbox" name="active" ${p.active ? "checked" : ""}> Hiển thị trên cửa hàng</label><button>Lưu sản phẩm</button></form>`;
  $("editor").scrollIntoView();
  submit("edit", async (d) => {
    const units = Array.from(
      document.querySelectorAll("#edit .qty"),
      (x) => +x.value,
    );
    d.image = (await uploadPhoto()) || d.image;
    await api("admin/product", {
      ...d,
      id: id || 0,
      variant: d.variant || "",
      price: +d.price,
      stock: id ? units.reduce((a, b) => a + b, 0) : +d.stock,
      units: id ? units : null,
      previous: p.units,
      active: !!d.active,
    });
    products = await api("products");
    await admin();
    view = 2;
    dashboard(2);
    message("Đã lưu sản phẩm.");
  });
}
$("quick").innerHTML = ["Pin trâu", "Chơi game", "Chụp ảnh", "Màn hình đẹp"]
  .map((t) => `<button class="soft" onclick="suggest('${t}')">${t}</button>`)
  .join("");
$("ask").onsubmit = (e) => {
  e.preventDefault();
  suggest(fields(e.target).query);
};
function suggest(q) {
  $("ask").elements.query.value = q;
  const rows = recommend(q, products);
  const explain = rows.length
    ? "<p>" + rows.length + " gợi ý còn hàng · Giá phiên bản mặc định</p>"
    : "";
  $("answers").innerHTML =
    explain +
    (rows
      .map(
        ({ p, reasons }) =>
          `<a class="line" onclick="assistantBox.close()" href="#detail/${p.id}"><img width="48" src="${esc(p.image)}"><div>${esc(p.name)}<br><b>${money(p.price)}</b> ${reasons.join(" · ")}</div></a>`,
      )
      .join("") ||
      "<p>Chưa tìm thấy máy phù hợp. Thử “iPhone 15” hoặc “dưới 10 triệu”.</p>");
}
async function route() {
  const [page, id] = location.hash.slice(1).split("/");
  window.scrollTo(0, 0);
  document.body.classList.toggle("managing", page === "admin" && !!user?.admin);
  if (page === "login" || page === "register") return auth(page === "register");
  if (page === "admin" && user?.admin) return admin();
  if (page === "orders" && user) {
    main.innerHTML =
      "<h2>Đơn hàng của tôi</h2>" + orderList(await api("orders"));
    return;
  }
  products = await api("products");
  if (page === "profile" && user) return profilePage();
  if (page === "saved") return saved();
  if (page === "detail") return detail(id);
  if (page === "cart") return basket();
  home();
}
window.onhashchange = route;
window.onunhandledrejection = (e) => message(e.reason.message);
boot().catch(
  (e) => (main.textContent = "Không tải được cửa hàng. " + e.message),
);
