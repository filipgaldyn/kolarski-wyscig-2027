const routeFlat = [
  18.63326, 52.1937,
  18.63652, 52.19739,
  18.63738, 52.20137,
  18.64051, 52.20251,
  18.64152, 52.20733,
  18.647139, 52.21707,
  18.65023, 52.22217,
  18.655162, 52.230946,
  18.660244, 52.239764,
  18.652555, 52.241718,
  18.646362, 52.246329,
  18.634042, 52.247694,
  18.620487, 52.246534,
  18.609042, 52.245841,
  18.60214, 52.24912,
  18.602137, 52.258797,
  18.60351, 52.26724,
  18.60376, 52.27348,
  18.60329, 52.28045,
  18.6047, 52.29018,
  18.60605, 52.29958,
  18.60247, 52.30201,
  18.59205, 52.30591,
  18.592147, 52.310994,
  18.59493, 52.32103,
  18.58613, 52.32154,
  18.57248, 52.31888,
  18.56381, 52.31923,
  18.56536, 52.3235,
  18.56638, 52.32784,
  18.57318, 52.33243,
  18.5762, 52.3361,
  18.576475, 52.340735,
  18.58049, 52.34541,
  18.57622, 52.350737,
  18.56987, 52.35187,
  18.56219, 52.34715,
  18.55901, 52.34284,
  18.55022, 52.33763,
  18.54518, 52.33445,
  18.54349, 52.32958,
  18.54074, 52.32513,
  18.53459, 52.32468,
  18.53113, 52.32365,
  18.52578, 52.32156,
  18.52224, 52.314715,
  18.5227, 52.31183,
  18.52154, 52.30823,
  18.51949, 52.30649,
  18.51202, 52.30479,
  18.50603, 52.30625,
  18.498563, 52.305343,
  18.49336, 52.311165,
  18.484295, 52.309485,
  18.47275, 52.30952,
  18.46217, 52.311405,
  18.4594, 52.30481,
  18.449848, 52.30033,
  18.45049, 52.29836,
  18.45873, 52.29652,
  18.4662, 52.29658,
  18.47526, 52.29203,
  18.48234, 52.28702,
  18.49168, 52.284252,
  18.501325, 52.28097,
  18.50245, 52.28272,
  18.5034, 52.28662,
  18.50543, 52.29097,
  18.513685, 52.291825,
  18.52354, 52.2911,
  18.53317, 52.28991,
  18.54342, 52.28845,
  18.54695, 52.28587,
  18.54845, 52.28038,
  18.5485, 52.27405,
  18.549066, 52.270066,
  18.55605, 52.26461,
  18.561963, 52.26035,
  18.569879, 52.252034,
  18.577353, 52.245393,
  18.57916, 52.2427,
  18.569978, 52.2441,
  18.557614, 52.243614,
  18.54925, 52.236733,
  18.542317, 52.231545,
  18.533467, 52.224995,
  18.5348, 52.219738,
  18.546026, 52.21586,
  18.55788, 52.2158,
  18.56652, 52.21404,
  18.56434, 52.20989,
  18.56873, 52.20746,
  18.57457, 52.20766,
  18.58577, 52.20822,
  18.59633, 52.206453,
  18.60769, 52.20382,
  18.620937, 52.20458,
  18.6288, 52.20204,
  18.63632, 52.19744,
  18.63327, 52.19347
];

const route = [];
for (let index = 0; index < routeFlat.length; index += 2) {
  route.push({ lon: routeFlat[index], lat: routeFlat[index + 1] });
}

const bounds = route.reduce(
  (acc, point) => ({
    minLon: Math.min(acc.minLon, point.lon),
    maxLon: Math.max(acc.maxLon, point.lon),
    minLat: Math.min(acc.minLat, point.lat),
    maxLat: Math.max(acc.maxLat, point.lat)
  }),
  { minLon: Infinity, maxLon: -Infinity, minLat: Infinity, maxLat: -Infinity }
);

function setupCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

function project(point, width, height, padding) {
  const lonRange = bounds.maxLon - bounds.minLon;
  const latRange = bounds.maxLat - bounds.minLat;
  const x = padding + ((point.lon - bounds.minLon) / lonRange) * (width - padding * 2);
  const y = height - padding - ((point.lat - bounds.minLat) / latRange) * (height - padding * 2);
  return { x, y };
}

function drawRoutePath(ctx, width, height, padding, stroke, widthLine, shadow) {
  ctx.save();
  if (shadow) {
    ctx.shadowColor = shadow;
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 10;
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = widthLine;
  ctx.strokeStyle = stroke;
  ctx.beginPath();
  route.forEach((point, index) => {
    const { x, y } = project(point, width, height, padding);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.restore();
}

function drawLandscape(ctx, width, height, variant) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = variant === "hero" ? "#1c2c23" : "#dfe8d7";
  ctx.fillRect(0, 0, width, height);

  const bands = variant === "hero"
    ? ["#304f36", "#6f8f54", "#213f49", "#8a5535", "#c08a3b"]
    : ["#b7cfa0", "#f1d4cf", "#98c9cf", "#c9964a", "#8f684f"];

  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, height * (0.18 + i * 0.12));
    for (let x = 0; x <= width; x += 36) {
      const y = height * (0.14 + i * 0.12) + Math.sin(x / 95 + i) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = bands[i % bands.length];
    ctx.globalAlpha = variant === "hero" ? 0.34 : 0.36;
    ctx.fill();
  }

  ctx.globalAlpha = variant === "hero" ? 0.22 : 0.28;
  ctx.fillStyle = variant === "hero" ? "#7dc3c8" : "#58a9b5";
  ctx.beginPath();
  ctx.ellipse(width * 0.22, height * 0.64, width * 0.18, height * 0.07, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(width * 0.67, height * 0.28, width * 0.13, height * 0.055, 0.22, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = variant === "hero" ? 0.2 : 0.26;
  ctx.strokeStyle = variant === "hero" ? "#e4c06d" : "#9e6a3b";
  ctx.lineWidth = 1;
  for (let x = -20; x < width + 60; x += 42) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height * 0.35, height);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawStartDot(ctx, width, height, padding, color) {
  const start = project(route[0], width, height, padding);
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = "#fffdf7";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(start.x, start.y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHero() {
  const canvas = document.querySelector("#routeCanvas");
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  drawLandscape(ctx, width, height, "hero");
  const padding = Math.max(70, Math.min(width, height) * 0.12);
  drawRoutePath(ctx, width, height, padding, "rgba(255, 253, 247, 0.3)", 14, "rgba(0,0,0,0.18)");
  drawRoutePath(ctx, width, height, padding, "#f3b24d", 5, "rgba(0,0,0,0.24)");
  drawStartDot(ctx, width, height, padding, "#2f7f91");
}

function drawDetail() {
  const canvas = document.querySelector("#detailCanvas");
  if (!canvas) return;
  const { ctx, width, height } = setupCanvas(canvas);
  drawLandscape(ctx, width, height, "detail");
  const padding = Math.max(48, Math.min(width, height) * 0.12);
  drawRoutePath(ctx, width, height, padding, "rgba(36, 49, 43, 0.18)", 18, null);
  drawRoutePath(ctx, width, height, padding, "#24312b", 7, null);
  drawRoutePath(ctx, width, height, padding, "#d89a3d", 3, null);
  drawStartDot(ctx, width, height, padding, "#2f6f4e");
}

function drawAll() {
  drawHero();
  drawDetail();
}

window.addEventListener("resize", drawAll);
window.addEventListener("load", drawAll);
drawAll();

