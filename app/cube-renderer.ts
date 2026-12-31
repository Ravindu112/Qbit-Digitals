type Vector = { x: number; y: number; z: number };

// Build the glass surfaces once. Each visible face only needs an affine
// transform and a texture draw during rotation.
function glass(hue: number, bright = false, logo = false) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 192;
  const ctx = tile.getContext("2d")!;
  ctx.scale(1.92, 1.92);
  const tint = (light: number) => `hsl(${hue} 100% ${light}%)`;

  const rim = ctx.createLinearGradient(0, 0, 84, 100);
  rim.addColorStop(0, "#ffffff");
  rim.addColorStop(0.13, tint(72));
  rim.addColorStop(0.38, tint(35));
  rim.addColorStop(0.51, tint(85));
  rim.addColorStop(0.57, tint(57));
  rim.addColorStop(0.8, tint(32));
  rim.addColorStop(1, "#ecffff");
  ctx.beginPath();
  ctx.roundRect(0, 0, 100, 100, 8);
  ctx.fillStyle = rim;
  ctx.fill();

  const body = ctx.createRadialGradient(70, 111, 0, 56, 83, 100);
  body.addColorStop(0, tint(bright ? 100 : 85));
  body.addColorStop(0.25, tint(bright ? 74 : 43));
  body.addColorStop(0.62, bright ? tint(48) : "#161337");
  body.addColorStop(1, bright ? tint(22) : "#080822");
  ctx.beginPath();
  ctx.roundRect(2, 2, 96, 96, 7);
  ctx.fillStyle = body;
  ctx.fill();

  const sheen = ctx.createLinearGradient(12, 0, 90, 100);
  sheen.addColorStop(0, "#ffffff92");
  sheen.addColorStop(0.22, "#d2ddff12");
  sheen.addColorStop(0.4, "#c5caff08");
  sheen.addColorStop(0.41, "#04022320");
  sheen.addColorStop(0.77, "#100c3203");
  sheen.addColorStop(1, "#ffffff90");
  ctx.fillStyle = sheen;
  ctx.fill();
  const edge = ctx.createLinearGradient(0, 0, 100, 0);
  edge.addColorStop(0, tint(71));
  edge.addColorStop(0.13, "#ffffff00");
  edge.addColorStop(0.84, "#ffffff00");
  edge.addColorStop(1, tint(60));
  ctx.fillStyle = edge;
  ctx.globalAlpha = 0.46;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.roundRect(5, 5, 90, 90, 5);
  ctx.strokeStyle = "#ffffff73";
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = rim;
  ctx.globalAlpha = 0.62;
  ctx.beginPath();
  ctx.roundRect(3, 3, 94, 94, 6);
  ctx.stroke();

  if (logo) {
    // Qbit mark from the site's icon, inset into the front tile.
    ctx.globalAlpha = 1;
    ctx.translate(17, 17);
    ctx.scale(0.66, 0.66);
    ctx.fillStyle = "#f5f7ff";
    ctx.fill(
      new Path2D("M69 59V61H86A39 39 0 1 0 62 86V69H60A22 22 0 1 1 69 59"),
    );
    ctx.fillStyle = "#19f7ff";
    ctx.fill(new Path2D("M49 52H65V68H49zM65 68H84V87H65z"));
  }
  return tile;
}

function reflection() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const light = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  light.addColorStop(0, "#ffffff");
  light.addColorStop(0.07, "#ffffffcf");
  light.addColorStop(0.22, "#ccdfff66");
  light.addColorStop(1, "#829aff00");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 128, 128);
  return canvas;
}

// All 27 blocks share the same orientation. Project the axes and select the
// camera-facing sides once per frame.
function project(yaw: number, pitch: number, roll: number, rotation?: DOMMatrix) {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  const p = Math.cos(pitch);
  const q = Math.sin(pitch);
  const a = Math.cos(roll);
  const b = Math.sin(roll);
  function axis(x: number, y: number, z: number) {
    const point = { x: a * x - b * y, y: b * x + a * y, z };
    return rotation ? rotation.transformPoint(point) : point;
  }
  const x = axis(c, -s * q, -s * p);
  const y = axis(0, p, -q);
  const z = axis(s, c * q, c * p);
  const left = axis(-c, s * q, s * p);
  const top = axis(0, -p, q);
  const back = axis(-s, -c * q, -c * p);
  const faces = [
    z.z > 0 ? { normal: z, u: x, v: y } : { normal: back, u: left, v: y },
    x.z > 0 ? { normal: x, u: back, v: y } : { normal: left, u: z, v: y },
    top.z > 0 ? { normal: top, u: x, v: z } : { normal: y, u: x, v: back },
  ];
  return { x, y, z, faces };
}

export function createCubeRenderer(ctx: CanvasRenderingContext2D) {
  const light = reflection();
  const materials = [274, 261, 235, 191, 178].map((hue) => [
    glass(hue),
    glass(hue, true),
  ]);
  const mark = glass(245, false, true);
  const blocks = Array.from({ length: 27 }, (_, i) => {
    const x = i % 3 - 1;
    const y = Math.floor(i / 3) % 3 - 1;
    const z = Math.floor(i / 9) - 1;
    const bright = [3, 11, 17, 18, 25].includes(i);
    const tile = materials[2 + x + y][Number(bright)];
    return { x, y, z, i, tile, bright, center: { x: 0, y: 0, z: 0 } };
  });
  const satellites = [
    [-2.69, -1.58, 0.19, 0],
    [2.57, -1.98, 0.28, 1],
    [2.88, -0.28, 0.12, 3],
    [2.43, 1.78, 0.19, 4],
    [-2.75, 1.17, 0.25, 2],
    [-1.85, 2.13, 0.1, 1],
  ];

  function cube(
    center: Vector,
    projection: ReturnType<typeof project>,
    size: number,
    tile: HTMLCanvasElement,
    branded = false,
  ) {
    for (const { normal, u, v } of projection.faces) {
      if (normal.z < 0.001) continue;
      ctx.setTransform(
        u.x * size,
        u.y * size,
        v.x * size,
        v.y * size,
        center.x + ((normal.x - u.x - v.x) * size) / 2,
        center.y + ((normal.y - u.y - v.y) * size) / 2,
      );
      ctx.globalAlpha = 0.72 + normal.z * 0.24 - normal.y * 0.12;
      const texture = branded && normal === projection.z ? mark : tile;
      ctx.drawImage(texture, 0, 0, 1, 1);
    }
  }

  return function draw(time: number, rotation: DOMMatrix, spread: number) {
    const { width, height } = ctx.canvas;
    const unit = width / (7 + 0.46 * spread);
    ctx.resetTransform();
    ctx.clearRect(0, 0, width, height);
    const projection = project(
      -0.64 + time * 0.31,
      0.47 + time * 0.17,
      0.095 + time * 0.11,
      rotation,
    );
    const { x, y, z } = projection;
    const midY = height / 2 + unit * 0.07 * Math.sin(time * 0.85);
    for (const block of blocks) {
      const spacing =
        unit * (1.1 + 0.15 * spread + 0.04 * Math.sin(time + block.i));
      const { center, x: i, y: j, z: k } = block;
      center.x = width / 2 + spacing * (i * x.x + j * y.x + k * z.x);
      center.y = midY + spacing * (i * x.y + j * y.y + k * z.y);
      center.z = spacing * (i * x.z + j * y.z + k * z.z);
    }
    // Draw back to front so glass reveals the pieces underneath.
    blocks.sort((a, b) => a.center.z - b.center.z);
    for (const block of blocks) {
      cube(block.center, projection, unit, block.tile, block.i === 22);
      if (block.bright) {
        const dx = (x.x - y.x + z.x) * 0.46;
        const dy = (x.y - y.y + z.y) * 0.46;
        ctx.resetTransform();
        ctx.globalAlpha = 0.66 + Math.sin(time * 1.4 + block.i) * 0.3;
        ctx.drawImage(
          light,
          block.center.x + unit * (dx - 0.37),
          block.center.y + unit * (dy - 0.37),
          unit * 0.74,
          unit * 0.74,
        );
      }
    }

    satellites.forEach(([dx, dy, size, color], i) => {
      const phase = time * 0.6 + i * 4;
      const center = {
        x: width / 2 + (width / 7) * (dx + 0.1 * Math.sin(phase)),
        y: midY + (width / 7) * (dy + 0.14 * Math.cos(phase)),
        z: 0,
      };
      cube(
        center,
        project(phase, 0.5, phase / 2, rotation),
        unit * size,
        materials[color][1],
      );
    });
  };
}
