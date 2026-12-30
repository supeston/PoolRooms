// node scripts/filmstrip.mjs [--bench-1080p] [1 2 ...] or --chasm for Stage 10 routes and views
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const chasm = process.argv.includes('--chasm');
const benchmarkOnly = process.argv.includes('--bench-1080p');
const viewport = benchmarkOnly ? {width:1920, height:1080} : {width:1280, height:720};
const requested = chasm ? [10] : process.argv.slice(2).filter(arg => arg !== '--bench-1080p').map(Number);
const stages = requested.length ? requested : Array.from({length: 10}, (_, i) => i+1);
if (stages.some(n => !Number.isInteger(n) || n < 1 || n > 10)) throw Error('Expected stages 1..10');
const output = 'filmstrips';
await mkdir(output, { recursive: true });
const server = await createServer({server:{ host:'127.0.0.1', open:false, hmr:false, watch:null }});
let context;
try {
  await server.listen();
  context = await chromium.launchPersistentContext(join(tmpdir(), 'poolrooms-filmstrip-chrome'), {
    channel: 'chrome', headless: true, viewport, deviceScaleFactor:1,
    args: ['--headless=new','--use-angle=d3d11','--enable-gpu','--disable-gpu-vsync','--disable-frame-rate-limit']
  });
  const page = context.pages()[0];
  let fail;
  const failure = new Promise((_, reject) => { fail = reject; });
  page.on('pageerror', fail);
  page.on('crash', () => fail(Error('Chromium renderer crashed')));
  page.on('console', m => {
    if (m.type() === 'error' || /WebGL.*(error|invalid|fail|lost)|Program Info Log/i.test(m.text())) {
      fail(Error(m.text()));
    } else if (m.type() === 'warning') console.warn(m.text());
  });
  page.on('response', r => { if (!r.ok() && r.status() >= 400) fail(Error(r.status()+' '+r.url())); });
  async function run() {
    const results = [];
    await page.goto(server.resolvedUrls.local[0] + '?filmstrip&stage=' + stages[0]);
    await page.waitForFunction(() => window.poolInspector, null, {timeout:150000});
    const gpu = await page.evaluate(installInspector);
    console.log(gpu);
    if (/SwiftShader|llvmpipe|WARP|Basic Render Driver/i.test(gpu)) throw Error('Hardware WebGL required');
    if (chasm) return (await import('./chasm.mjs')).inspectChasm(page);
    for (const stage of stages) {
      if (stage !== stages[0]) await switchStage(stage);
      const name = 'stage' + String(stage).padStart(2,'0');
      const metrics = await page.evaluate(() => window.capture.benchmark());
      results.push({stage, ...metrics});
      console.log(name, JSON.stringify(metrics));
      if (benchmarkOnly) continue;
      await save(name, 'overview');
      if (stage === 1) {
        console.log('Controller', await page.evaluate(() => window.capture.checkMotion()));
        for (const shot of ['tiles','water','stride','swim','breach']) await save(shot, shot);
      }
    }
    if (!requested.length) await switchStage(1);
    const report = {gpu, ...viewport, results};
    const stem = requested.length ? 'subset' : 'telemetry';
    await writeFile(join(output, stem + (benchmarkOnly ? '-1080p' : '') + '.json'),JSON.stringify(report,null,2));
  }
  async function switchStage(stage) {
    await page.keyboard.press('Alt+Digit' + stage % 10);
    await page.waitForFunction(n => poolInspector.ready() && poolInspector.level().index === n-1, stage, {timeout:150000});
  }
  async function save(name, kind) {
    const {png, motion} = await page.evaluate(k => window.capture.sheet(k), kind);
    await writeFile(join(output, name+'.png'),Buffer.from(png.split(',')[1],'base64'));
    if (motion) await writeFile(join(output, name+'.json'),JSON.stringify(motion,null,2));
    console.log('Captured', name);
  }
  const timeout = setTimeout(() => fail(Error('Capture exceeded 15 minutes')), 900000);
  try {
    await Promise.race([failure,run()]);
  } finally {
    clearTimeout(timeout);
  }
} finally {
  await context?.close();
  await server.close();
}

async function installInspector() {
  const {parseShots, labelCell} = await import('./src/dev/inspectorShots.ts');
  const {renderer, camera, controller, water, materials, post, renderFrame, level} = window.poolInspector;
  const gl = renderer.getContext();
  const gpu = gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
  const key = (code, held) => window.dispatchEvent(new KeyboardEvent(held ? 'keydown' : 'keyup', {code}));
  let time = 0;
  function check() {
    const err = gl.getError();
    if (err || gl.isContextLost()) throw Error('WebGL error ' + err);
  }
  function reset(playing, agitation = null) {
    const l = level();
    controller.setPlayingState(false);
    controller.loadLevel(l.colliders,l.cylinders,l.ladders,l.currents,l.zones,l.spawnPosition,
      l.spawnYaw,l.envStyle.defaultFlashlightOn,l.rings);
    controller.setPlayingState(playing);
    water.setAgitationOverride(agitation);
    materials.sharedUniforms.uWaterAgitation.value = water.getAgitationLevel();
    post.configure(l);
    time = 0;
  }
  function frame(view) {
    renderer.info.reset();
    time += 1/60;
    const state = renderFrame(1/60,time,view);
    check();
    return state;
  }
  function advance(count, view) {
    let state;
    for(let i = 0; i < count; i++) state = frame(view);
    return state;
  }
  async function benchmark() {
    reset(true);
    const barrier = () => {
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
      check();
    };
    advance(40);
    barrier();
    const batches = [];
    let calls = 0;
    for(let b=0; b<3; b++) {
      const start = performance.now();
      for(let i=0;i<60;i++) {
        frame();
        calls = Math.max(calls,renderer.info.render.calls);
      }
      barrier();
      batches.push((performance.now()-start)/60);
    }
    if (!calls || !renderer.info.render.triangles) throw Error('Empty frame');
    const ms = batches.reduce((a,b) => a+b,0)/batches.length;
    const paint = () => new Promise(resolve => requestAnimationFrame(resolve));
    await paint();
    const begin = performance.now();
    for (let i = 0; i < 120; ++i) {
      frame();
      await paint();
    }
    barrier();
    const rafMs = (performance.now() - begin)/120;
    controller.setPlayingState(false);
    return {rafFps:+(1000/rafMs).toFixed(1), rafMs:+rafMs.toFixed(2), fps:+(1000/ms).toFixed(1), ms:+ms.toFixed(2), calls, triangles:renderer.info.render.triangles,
      batches:batches.map(t=>+t.toFixed(2))};
  }

  function checkMotion() {
    const l = level();
    const tick = () => controller.update(1/60, time += 1/60, water.sampleWavePhysics);
    reset(true);
    for (let i = 0; i < 30; i++) tick();
    key('ShiftLeft',true);
    key('KeyW',true);
    let peak = 0;
    for (let i = 0; i < 42; i++) {
      const state = tick();
      peak = Math.max(peak,Math.abs(state.cameraMotionOffset.x));
    }
    if (peak < .01 || controller.velocity.z > -5) throw Error('Sprint did not reach speed or sway');
    reset(true);
    const ladder = l.ladders[0];
    controller.position.set(ladder.x,-1.15,ladder.z);
    key('Space',true);
    let climbs = 0, mantle = false;
    for (let i=0;i<300;i++) {
      const state = tick();
      if (state.motionState === 'climbing') climbs++;
      if (state.motionState === 'mantling') {
        mantle = true;
        key('Space',false);
      }
      if (mantle && state.motionState === 'dry') break;
    }
    if (!climbs || !mantle || Math.abs(controller.position.y - ladder.topExitY) > .08) {
      throw Error('Ladder exit did not reach deck');
    }
    function dip(depth, ticks) {
      reset(true,0);
      controller.position.set(0,-1.54-depth,-57);
      for (let i=0;i<ticks;i++) tick();
      key('Space',true);
      for (let i=0;i<160;i++) {
        const state = tick();
        if (state.wetLensIntensity > 0) return state.wetLensIntensity;
      }
      throw Error('No wet lens after submersion');
    }
    const brief = dip(.12,3), long = dip(1.7,60);
    if (long <= brief) throw Error('Immersion did not affect wet lens');
    reset(false);
    return {sprintSway:peak, ladderFrames:climbs, brief, long};
  }

  function sheet(kind) {
    const l = level();
    const motion = ['stride','swim','breach'].includes(kind) ? [] : undefined;
    const overview = kind === 'overview';
    const cols = overview || kind === 'tiles' ? 2 : 4;
    const detail = {
      2: 'Causeway:5,.88,78:1,1.14,64',
      3: 'Silo:0,2,37:2,28,-6',
      4: 'Canal:7,1,12:25,5,-8',
      5: 'Oculus:0,2,-141:2,22,-176',
      9: 'Shaft:0,18,38:-16,63,-4',
      10: 'Rotunda:3,3,-94:0,49,-144'
    }[l.index+1];
    const rows = overview ? (detail ? 2 : 1) : kind === 'tiles' ? 2 : 4;
    const w = cols === 2 ? 720 : 416, h = w*9/16;
    const sheet = document.createElement('canvas');
    sheet.width = cols*w;
    sheet.height = rows*h;
    const ctx = sheet.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    let index = 0;
    function snap(label) {
      const x = (index % cols)*w, y = Math.floor(index/cols)*h;
      ctx.drawImage(renderer.domElement,x,y,w,h);
      labelCell(ctx, label, x,y,w,h);
      index++;
    }
    function pose(spec) {
      return () => {
        camera.position.set(spec.px,spec.py,spec.pz);
        camera.lookAt(spec.tx,spec.ty,spec.tz);
      };
    }
    function measure(state) {
      const {motionState, cameraMotionOffset, position, wetLensElapsed, wetLensIntensity, waterAgitation} = state;
      motion.push({time, motionState, position, wetLensElapsed, wetLensIntensity, waterAgitation, ...cameraMotionOffset});
    }
    if (overview) {
      reset(false);
      const eye = parseShots(null,l)[0];
      const move = () => {
        const t = Math.max(0,time-.25);
        pose({...eye,px:eye.px+t*.62, tx:eye.tx+t*6,ty:eye.ty-2+t*10})();
      };
      advance(15, move);
      snap(l.code+'   0.00 s');
      advance(30, move);
      snap(l.code+'   0.50 s');
      if (detail) {
        post.configure(l);
        const shot = parseShots(detail,l)[0];
        const pan = () => {
          const t = time - 1;
          pose({...shot, px:shot.px+.75*t, ty:shot.ty+14*t, tx:shot.tx+6*t})();
        };
        advance(15,pan);
        snap(shot.label+'   0.00 s');
        advance(30,pan);
        snap(shot.label+'   0.50 s');
      }
    } else if (kind === 'tiles') {
      reset(false);
      const shots = parseShots('Dry:1,1.20,9:1.1,.75,8.85|Grazing:1.2,.98,9:1.1,.75,8.3|Waterline:5.8,.32,5.9:5.9,.16,6.5|Wet bevel:5.3,.24,6.19:5.85,.19,6.5',l);
      for (const shot of shots) {
        advance(30,pose(shot));
        snap(shot.label+'   '+time.toFixed(2)+' s');
      }
    } else if (kind === 'water') {
      for(let a=0;a<4;a++) {
        reset(false,a);
        const view = pose(parseShots('Pool:3.7,.94,-3:1,.18,-6.6',l)[0]);
        for(let i=0;i<4;i++) {
          advance(i ? 30 : 12,view);
          snap('L'+a+'   '+(i*.5).toFixed(2)+' s');
        }
      }
    } else {
      reset(true,kind === 'swim' ? 3 : null);
      if (kind !== 'stride') controller.position.set(0,kind === 'breach' ? -2.92 : -1.27,-57);
      advance(24);
      if (kind === 'stride') key('Space',true);
      if (kind === 'breach') {
        key('KeyC',true);
        advance(72);
        key('KeyC',false);
        key('Space',true);
        let tick = 0, state;
        const images = [];
        do {
          state = frame();
          const img = document.createElement('canvas');
          img.width=w; img.height=h;
          img.getContext('2d').drawImage(renderer.domElement,0,0,w,h);
          images.push(img);
          if (images.length > 16) images.shift();
          if (++tick > 210) throw Error('No surfacing event');
        } while(state.isUnderwater);
        key('Space',false);
        if (images.length !== 16 || !state.wetLensIntensity) throw Error('Breach timing');
        ctx.drawImage(images[0],0,0);
        labelCell(ctx,'Underwater   -0.25 s',0,0,w,h);
        index++;
        measure(state);
        snap('Breach   0.00 s');
      }
      let i = 0;
      while(index < 16) {
        const state = frame();
        if (kind === 'stride') {
          if (i === 2) key('Space',false);
          if (i === 46) key('KeyW',true);
        }
        measure(state);
        i++;
        if(i%15 === 0) snap(state.motionState+'  '+(i/60).toFixed(2)+' s   '+(state.cameraMotionOffset.y*100).toFixed(1)+' cm');
      }
      key('KeyW',false);
      if (kind === 'breach' && advance(35).wetLensIntensity !== 0) throw Error('Droplets did not evaporate');
      if (kind === 'stride' && (!motion.some(m => m.motionState === 'wading' && Math.abs(m.x) > .005)
        || !motion.some(m => m.motionState === 'dry' && m.y < -.03))) throw Error('Missing landing or wade response');
      if (kind === 'swim' && !motion.some(m => m.waterAgitation === 3 && Math.abs(m.roll) > .004)) {
        throw Error('No wave response');
      }
      controller.setPlayingState(false);
      reset(false);
    }
    if (index !== rows*cols) throw Error('Missing frames');
    check();
    return {png: sheet.toDataURL(), motion};
  }
  window.capture = {benchmark,sheet,checkMotion};
  return gpu;
}
