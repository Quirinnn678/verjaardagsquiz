const canvas = document.getElementById("posterCanvas");
const ctx = canvas.getContext("2d");

const img = new Image();
img.src = "poster.png";

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);

  // Mask the "5 July" text with a sampled background color.
  const mask = {
    x: 0.46,
    y: 0.27,
    w: 0.18,
    h: 0.06
  };

  const sample = {
    x: 0.56,
    y: 0.23
  };

  const sx = Math.round(img.width * sample.x);
  const sy = Math.round(img.height * sample.y);
  const pixel = ctx.getImageData(sx, sy, 1, 1).data;
  const fill = `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;

  const x = Math.round(img.width * mask.x);
  const y = Math.round(img.height * mask.y);
  const w = Math.round(img.width * mask.w);
  const h = Math.round(img.height * mask.h);

  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
};
