// Gửi link kèm ?n=Tên hoặc ?to=Tên: mô tả xem trước ghi tên khách.
export async function onRequest(context) {
  const res = await context.next();
  const url = new URL(context.request.url);
  const to = (url.searchParams.get("n") || url.searchParams.get("to") || "").replace(/\s+/g, " ").trim().slice(0, 80);
  const type = res.headers.get("content-type") || "";
  if (!to || !type.includes("text/html")) return res;

  const swap = (el) => {
    const c = el.getAttribute("content");
    if (c) el.setAttribute("content", c.replace("kính mời dự", () => "kính mời " + to + " đến dự"));
  };
  return new HTMLRewriter()
    .on('meta[name="description"]', { element: swap })
    .on('meta[property="og:description"]', { element: swap })
    .transform(res);
}
