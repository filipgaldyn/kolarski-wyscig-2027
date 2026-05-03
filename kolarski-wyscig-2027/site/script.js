const routeFlat = [
  18.702498, 52.260931, 18.694414, 52.261211, 18.686297, 52.261522, 18.679799, 52.263294,
  18.674162, 52.26749, 18.671769, 52.27359, 18.670351, 52.27908, 18.662474, 52.280759,
  18.651868, 52.282471, 18.640849, 52.281441, 18.632861, 52.278852, 18.624605, 52.277479,
  18.617579, 52.277473, 18.606042, 52.273994, 18.601708, 52.277195, 18.598273, 52.282268,
  18.594418, 52.287902, 18.592562, 52.294354, 18.592861, 52.300459, 18.591512, 52.306401,
  18.592552, 52.312275, 18.594277, 52.318464, 18.591361, 52.321805, 18.581361, 52.320634,
  18.569591, 52.319256, 18.563937, 52.320987, 18.566372, 52.32777, 18.573025, 52.332333,
  18.575755, 52.338786, 18.579687, 52.344737, 18.578732, 52.35004, 18.571528, 52.351746,
  18.563128, 52.348243, 18.559144, 52.342995, 18.553433, 52.339022, 18.545061, 52.335062,
  18.543778, 52.330258, 18.538308, 52.324673, 18.5332, 52.325428, 18.529291, 52.322934,
  18.52509, 52.317979, 18.521408, 52.313094, 18.521547, 52.308321, 18.515961, 52.305246,
  18.506916, 52.305949, 18.498068, 52.305225, 18.494774, 52.308958, 18.487754, 52.31005,
  18.477128, 52.309307, 18.46725, 52.310564, 18.460732, 52.309302, 18.456405, 52.303265,
  18.447194, 52.299163, 18.455114, 52.296259, 18.465836, 52.296718, 18.473626, 52.293133,
  18.480329, 52.288171, 18.489328, 52.285182, 18.497776, 52.281848, 18.503805, 52.281838,
  18.504715, 52.287503, 18.50776, 52.292205, 18.516145, 52.291825, 18.525724, 52.289848,
  18.537515, 52.289581, 18.546931, 52.286127, 18.549019, 52.278813, 18.548319, 52.272706,
  18.550641, 52.266225, 18.556688, 52.264519, 18.562207, 52.260054, 18.567544, 52.254462,
  18.572212, 52.24959, 18.577834, 52.244828, 18.582243, 52.239362, 18.588829, 52.234238,
  18.596419, 52.228916, 18.603715, 52.224103, 18.609571, 52.225889, 18.604809, 52.231424,
  18.602818, 52.23763, 18.60205, 52.244364, 18.610474, 52.245941, 18.61797, 52.247226,
  18.621589, 52.252774, 18.626295, 52.258537, 18.621496, 52.263655, 18.628076, 52.268325,
  18.634255, 52.26698, 18.641123, 52.262335, 18.650319, 52.258761, 18.661649, 52.25863,
  18.672115, 52.259876, 18.680789, 52.262652, 18.691322, 52.26131, 18.702602, 52.260876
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
