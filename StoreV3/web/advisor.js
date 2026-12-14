const norm = (s) =>
  String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .trim();
function recommend(input, products) {
  let q = norm(input).replace(/(\d)[.,](?=\d{3}(?:[.,]\d{3})*\b)/g, "$1");
  const range = q.match(
    /(\d+(?:[.,]\d+)?)\s*(?:trieu|tr)?\s*(?:den|toi|[-–])\s*(\d+(?:[.,]\d+)?)\s*(?:trieu|tr)\b/,
  );
  let bounds;
  if (range) {
    bounds = range
      .slice(1)
      .map((v) => Number(v.replace(",", ".")) * 1e6)
      .sort((a, b) => a - b);
    q = q.replace(range[0], "");
  }
  const cash = q.match(
    /(\d+(?:[.,]\d+)?)\s*(trieu|tr|cu|k)\b|(\d{6,9})\s*(?:d|vnd)?\b/,
  );
  let budget = 0;
  if (cash) {
    budget = cash[3]
      ? Number(cash[3])
      : Number(cash[1].replace(",", ".")) * (cash[2] === "k" ? 1000 : 1000000);
    q = q.replace(cash[0], "");
  }
  const model = q.match(
    /\b(?:iphone|galaxy|redmi|poco|oppo|xiaomi|reno)\s*(?:[asx]?\d+|xs)\b|\b(?:s|a|x)\d+\b/,
  );
  const brand = q.match(
    /\b(apple|iphone|samsung|galaxy|xiaomi|redmi|poco|oppo|reno)\b/,
  );
  const needs = [
    [/game|gaming|muot/, "gaming|muot", "chơi game"],
    [/pin/, "pin trau", "pin trâu"],
    [/chup|camera/, "chup anh", "chụp ảnh"],
    [/man hinh|oled/, "man hinh dep|oled", "màn hình đẹp"],
  ].filter(([re]) => re.test(q));
  const cheap = /gia re|sinh vien/.test(q);
  if (!bounds && !model && !brand && !needs.length && !cash && !cheap)
    return [];
  return products
    .filter((p) => {
      const name = norm(p.name);
      if (!p.stock || p.category !== "PHONE") return false;
      if (
        model &&
        !name.replaceAll(" ", "").includes(model[0].replaceAll(" ", ""))
      )
        return false;
      if (
        brand &&
        !name.includes(brand[0]) &&
        !norm(p.brand).includes(brand[0])
      )
        return false;
      if (bounds) return p.price >= bounds[0] && p.price <= bounds[1];
      if (!cash) return true;
      if (/\b(duoi|it hon)\b/.test(q)) return p.price < budget;
      if (/toi da|khong qua|tro xuong/.test(q)) return p.price <= budget;
      if (/\b(tren|hon)\b/.test(q)) return p.price > budget;
      return Math.abs(p.price - budget) <= budget * 0.25;
    })
    .map((p) => {
      const tags = norm([...p.keywords, p.specs?.screen || ""].join(" "));
      const reasons = needs
        .filter(([, rule]) => new RegExp(rule).test(tags))
        .map((x) => x[2]);
      if (budget)
        reasons.push(
          p.price === budget
            ? "Đúng ngân sách"
            : (p.price < budget ? "Thấp hơn " : "Cao hơn ") +
                Math.abs(p.price - budget).toLocaleString("vi-VN") +
                " ₫",
        );
      if (bounds) reasons.push("Trong khoảng giá");
      return {
        p,
        reasons,
        matched: needs.every(([, rule]) => new RegExp(rule).test(tags)),
      };
    })
    .filter((x) => x.matched)
    .sort((a, b) =>
      cheap || !budget
        ? a.p.price - b.p.price
        : Math.abs(a.p.price - budget) - Math.abs(b.p.price - budget),
    )
    .slice(0, 4);
}
