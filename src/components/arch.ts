// Mark outline from https://archlinux.org/static/logos/archlinux-logo-black-scalable.svg
const outline = 'm 105.8125,16.625 c -7.39687,18.135158 -11.858304,29.997682 -20.09375,47.59375 5.04936,5.35232 11.247211,11.585364 21.3125,18.625 C 96.210077,78.390904 88.828713,73.920352 83.3125,69.28125 72.7727,91.274163 56.259864,122.60209 22.75,182.8125 49.087628,167.60733 69.504089,158.23318 88.53125,154.65625 87.714216,151.1422 87.2497,147.34107 87.28125,143.375 l 0.03125,-0.84375 c 0.417917,-16.87382 9.195665,-29.84979 19.59375,-28.96875 10.39809,0.88104 18.48041,15.28242 18.0625,32.15625 -0.0786,3.17512 -0.43674,6.22955 -1.0625,9.0625 18.82058,3.68164 39.01873,13.03179 65,28.03125 -5.123,-9.4318 -9.69572,-17.93388 -14.0625,-26.03125 -6.87839,-5.33121 -14.05289,-12.2698 -28.6875,-19.78125 10.05899,2.61375 17.2611,5.62932 22.875,9 C 124.63297,63.338161 121.03766,52.354109 105.8125,16.625 z';
const columns = 39;
const rows = 20;
const shades = ' .:-=+*#%@';

// Four samples per cell horizontally, eight vertically for the tall terminal font.
function createRenderer() {
  const canvas = document.createElement('canvas');
  canvas.width = columns * 4;
  canvas.height = rows * 8;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const mark = new Path2D(outline);
  const tilt = 0.14;
  const scale = 148 / 166.2;

  return (angle: number) => {
    // Keep adjacent slices overlapping even when the cap is exactly edge-on.
    const cosine = Math.cos(angle);
    const c = Math.sign(cosine || 1) * Math.max(Math.abs(cosine), 0.025);
    const s = Math.sin(angle);
    const front = c >= 0 ? 1 : -1;
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Project cross sections of the extrusion from back to front. The visible
    // cap occludes the darker side walls, including those inside the arch.
    for (let slice = -13; slice <= 13; slice++) {
      const z = slice * front;
      ctx.setTransform(scale * c, scale * s * Math.sin(tilt), 0, scale * Math.cos(tilt),
        canvas.width / 2 + z * s, canvas.height / 2 - z * c * Math.sin(tilt));
      ctx.translate(-105.83, -99.72);
      const light = slice === 13 ? 0.58 + 0.42 * Math.abs(c) : 0.32 + 0.22 * Math.abs(s);
      ctx.fillStyle = 'hsl(0 0% ' + light * 100 + '%)';
      ctx.fill(mark);
    }
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const lines = [];
    for (let y = 0; y < rows; y++) {
      let line = '';
      for (let x = 0; x < columns; x++) {
        let brightness = 0;
        for (let dy = 0; dy < 8; dy++) {
          const offset = ((y * 8 + dy) * canvas.width + x * 4) * 4;
          for (let i = offset; i < offset + 16; i += 4) {
            brightness += pixels[i] * pixels[i + 3];
          }
        }
        line += shades[Math.round(brightness * (shades.length - 1) / (32 * 255 * 255))];
      }
      lines.push(line);
    }
    return lines.join('\n');
  };
}

export function spinArch(output: HTMLPreElement) {
  const render = createRenderer();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const frames: string[] = [];
  let frame = 0;
  let timer: number | undefined;
  let visible = false;
  function draw() {
    frames[frame] ??= render(frame * 2 * Math.PI / 144);
    output.textContent = frames[frame];
  }
  function update() {
    clearInterval(timer);
    if (reduced.matches) {
      frame = 0;
      draw();
    } else if (visible) {
      timer = window.setInterval(() => {
        frame = (frame + 1) % 144;
        draw();
      }, 1000 / 24);
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  draw();
  observer.observe(output);
  reduced.addEventListener('change', update);
  return () => {
    clearInterval(timer);
    observer.disconnect();
    reduced.removeEventListener('change', update);
  };
}
