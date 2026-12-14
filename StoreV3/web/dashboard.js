const views = ["Tổng quan", "Đơn hàng", "Kho hàng", "Tài khoản"];
let view = 0;
function dashboard(section = 0) {
  view = section;
  const { orders, products: all, users } = adminData;
  const done = orders.filter((o) => o.state === "done");
  const low = all.filter((p) => p.active && p.stock <= 5);
  const metrics = [
    ["Doanh thu", money(done.reduce((n, o) => n + o.total, 0))],
    ["Chờ xác nhận", orders.filter((o) => o.state === "new").length],
    ["Sản phẩm", all.length],
    ["Khách hàng", users.filter((u) => !u.admin).length],
  ];
  main.innerHTML = `<div class="dash"><aside><small>QUẢN TRỊ</small>${views.map((v, i) => `<button class="${view === i ? "" : "plain"}" onclick="dashboard(${i})">${v}</button>`).join("")}</aside><div style="min-width:0"><div class="row"><h2>${views[view]}</h2><div><button class="soft" onclick="admin()">Làm mới</button> <a class="btn" href="/api/export">Tải Excel ↓</a></div></div><div id="workspace"></div></div></div>`;
  const w = $("workspace");
  if (view === 0) {
    w.innerHTML = `<div class="metrics">${metrics.map(([l, n]) => `<div><small>${l}</small><b>${n}</b></div>`).join("")}</div><div class="panel"><div class="row"><b>Doanh thu theo ngày đặt</b><select onchange="chart(this.value)"><option value="day">7 ngày</option><option value="month">6 tháng</option><option value="year">3 năm</option></select></div><div id="chart"></div><small>Chỉ tính đơn đã thu tiền · VNĐ</small></div><div class="panel"><b>Tồn kho từ 5 trở xuống · ${low.length}</b>${low.map((p) => `<p>${esc(p.name)} · ${p.stock}</p>`).join("") || "<p>Chưa có sản phẩm sắp hết.</p>"}</div><h3>Đơn gần đây</h3>${orderList(orders.slice(0, 3), true)}`;
    chart("day");
  } else if (view === 1) {
    w.innerHTML = `<div class="row"><input id="oq" placeholder="Mã đơn, tên, điện thoại" oninput="orderFilter()"><select id="os" onchange="orderFilter()"><option value="">Mọi trạng thái</option>${Object.entries(
      states,
    )
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join("")}</select></div><div id="orderRows"></div>`;
    orderFilter();
  } else if (view === 2) {
    w.innerHTML = `<div id="inventory"><div class="row"><input placeholder="Tìm sản phẩm" oninput="inventoryRows(this.value)"><button onclick="edit()">Thêm sản phẩm</button></div><div id="editor"></div><section class="panel" id="stockRows"></section></div>`;
    inventoryRows("");
  } else {
    w.innerHTML = `<section class="panel">${users.map((u) => `<div class="line"><b>#${u.id} · ${esc(u.name)}</b><span>${u.admin ? "Quản trị" : "Khách hàng"} · ${orders.filter((o) => o.uid === u.id).length} đơn</span>${u.admin ? "" : `<button class="soft" onclick="toggleUser(${u.id},${!u.disabled})">${u.disabled ? "Mở khóa" : "Khóa tài khoản"}</button>`}</div>`).join("")}</section>`;
  }
}
async function toggleUser(id, locked) {
  if (
    confirm(
      locked
        ? "Khóa tài khoản và kết thúc phiên đăng nhập?"
        : "Mở lại tài khoản?",
    )
  ) {
    await api("admin/user/" + id, { locked });
    await admin();
  }
}
function orderFilter() {
  $("orderRows").innerHTML = orderList(
    adminData.orders.filter(
      (o) =>
        (!$("os").value || o.state === $("os").value) &&
        norm("#" + o.id + " " + o.customer + " " + o.phone).includes(
          norm($("oq").value),
        ),
    ),
    true,
  );
}
function inventoryRows(q) {
  $("stockRows").innerHTML =
    adminData.products
      .filter((p) => norm(p.name).includes(norm(q)))
      .map(
        (p) =>
          `<div class="line"><img width="50" src="${esc(p.image)}"><div>${esc(p.name)}<br>${money(p.price)}</div><b style="color:${p.stock <= 5 ? "#be354a" : "#116659"}">Còn ${p.stock} ${p.active ? "" : "· Ẩn"}</b><button class="soft" onclick="edit(${p.id})">Sửa</button></div>`,
      )
      .join("") || "Không tìm thấy sản phẩm.";
}
function chart(period) {
  const size = { day: 7, month: 6, year: 3 }[period];
  const label = (d) =>
    period === "day"
      ? d.getDate() + "/" + (d.getMonth() + 1)
      : period === "month"
        ? d.getMonth() + 1 + "/" + d.getFullYear()
        : String(d.getFullYear());
  const data = Array.from({ length: size }, (_, i) => {
    const d = new Date(),
      delta = i - size + 1;
    if (period === "day") d.setDate(d.getDate() + delta);
    else if (period === "month") d.setMonth(d.getMonth() + delta, 1);
    else d.setFullYear(d.getFullYear() + delta, 0, 1);
    const sum = adminData.orders
      .filter((o) => {
        const t = new Date(o.created.replace(" ", "T") + "Z");
        return (
          o.state === "done" &&
          label(t) === label(d) &&
          t.getFullYear() === d.getFullYear()
        );
      })
      .reduce((s, o) => s + o.total, 0);
    return [label(d), sum];
  });
  const max = Math.max(1, ...data.map((x) => x[1]));
  $("chart").innerHTML = data
    .map(
      ([k, v]) =>
        `<div class="bar"><span>${k}</span><div><i style="width:${(100 * v) / max}%"></i></div><b>${money(v)}</b></div>`,
    )
    .join("");
}
