import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Eye-level shots, plus a few high angles for checking the full layout.
const views = {
  entry: [
    ['Causeway', 0,2.26,75, 0,4,-130],
    ['Gorge', -2,2.26,48, 1,39,34],
    ['Threshold', 0,2.26,10, 0,19,-144],
    ['East shore', 3,2.26,-6, 43,5,-23],
    ['First pier', -7,2.26,-51, 0,12,-144],
    ['South opening', 8,2.26,-99, 0,10,10]
  ],
  lower: [
    ['Water gates', 2,2.26,-108, 0,13,-144],
    ['Bath entry', 0,2.26,-130, 0,-.4,-139],
    ['Shallows', 5,1,-139, -5,.5,-147],
    ['Oculus', 0,1,-144, 0,28,-150],
    ['Ladder', 3,2.26,-127, 6.5,5,-130],
    ['North gates', -5,2.26,-161, 0,3,-144]
  ],
  shore: [
    ['Under bridge', -2,-1.2,-62, 2,-.6,-53],
    ['Deep end', 45,.32,-80, 0,6,-144],
    ['Shelf', 130,1.2,-144, 140,.4,-152],
    ['Promenade', -147,2.26,-150, -137,6,-100],
    ['West pool', -86,.3,-114, -13,14,-144],
    ['North shore', 35,2.26,-284, 4,18,-144]
  ],
  flights: [
    ['East foot', 11,2.26,-2, 28,5,-4],
    ['West foot', -12,2.26,-2, -27,5,-4],
    ['Flight', 32,8,-5.2, 46,12,-9],
    ['First landing', 63,19,-16, 80,21,-26],
    ['Second climb', -82,24.72,-27.5, -94,26,-37],
    ['Top landing', 108,36,-51, 33,3,-124]
  ],
  galleries: [
    ['Middle ring', 147,19,-140, 0,12,-144],
    ['Lower bridge', -68,19,-144, 0,16,-144],
    ['Spillway', 32,19,-144, 15,16,-139],
    ['Mezzanine', -11,19,-144, 0,11,-144],
    ['High ring', -147,36,-117, -122,32,-199],
    ['High bridge', 82,36,-144, 0,43,-144]
  ],
  roof: [
    ['Roof entry', 16,36,-144, 0,34,-144],
    ['Plunge pool', -4,36,-134, .4,34,-144],
    ['In water', 1,35.02,-141, -2,34.5,-151],
    ['Upper ladder', 2,35.02,-142, 5,34.7,-142],
    ['Overlook', 4,36,-126, 50,0,-66],
    ['Spires', 1,36,-144, 2,130,-137]
  ],
  details: [
    ['East stairs above', 54,18,-7, 40,8,-6],
    ['Landing support', -49,2.26,-5, -56,9,-15],
    ['Waterfall', 27,.4,-132, 19,13,-138],
    ['Shortcut', 10,19,-151, 6.5,24,-155],
    ['Hatch', 6.5,36,-158, 6.5,33,-154],
    ['Over the pool', -1,36,-202, 24,2,-165]
  ],
  vault: [
    ['Skybridge', 0,36,-169, 0,38,-296],
    ['Infinite windows', -2,36,-243, -25,154,-296],
    ['Zenith', 0,36,-283, 0,39,-320],
    ['Skylight', 5,36,-301, -2,45,-319],
    ['Return', 0,36,-310, 0,33,-144],
    ['Rotunda', 70,103,-230, 0,0,-112]
  ]
};

export async function inspectChasm(page) {
  const dir = join('filmstrips','chasm');
  await mkdir(dir, {recursive: true});
  const metrics = await page.evaluate(checkRoutes);
  console.table(metrics);
  await writeFile(join(dir,'stairs.json'), JSON.stringify(metrics,null,2));
  const sequence = await page.evaluate(captureWalk);
  await writeFile(join(dir,'walk.png'),Buffer.from(sequence.split(',')[1],'base64'));
  for (const [name, shots] of Object.entries(views)) {
    const png = await page.evaluate(specs => {
      const {renderer,camera,renderFrame,controller,level,post} = poolInspector;
      const canvas = document.createElement('canvas');
      canvas.width = 1440;
      canvas.height = 1215;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      const l = level();
      controller.setPlayingState(false);
      let t = 0;
      for (const [i,[label,x,y,z,tx,ty,tz]] of specs.entries()) {
        controller.loadLevel(l.colliders,l.cylinders,l.ladders,l.currents,l.zones,
          l.spawnPosition.clone().set(x,y-1.54,z),0,false,l.rings);
        post.configure(l);
        for (let j=0; j<24; j++) {
          renderFrame(1/60,t+=1/60,() => {
            camera.position.set(x,y,z);
            camera.lookAt(tx,ty,tz);
          });
        }
        const left = (i%2)*720, top = Math.floor(i/2)*405;
        ctx.drawImage(renderer.domElement,left,top,720,405);
        ctx.font = 'bold 15px Consolas';
        ctx.fillStyle = '#091920ca';
        ctx.fillRect(left+8,top+8,ctx.measureText(label).width+20,26);
        ctx.fillStyle = '#bef6ff';
        ctx.fillText(label,left+18,top+26);
        const gl = renderer.getContext();
        if (gl.getError() || gl.isContextLost()) throw Error('Render failed at '+label);
      }
      return canvas.toDataURL();
    }, shots);
    await writeFile(join(dir,name+'.png'),Buffer.from(png.split(',')[1],'base64'));
    console.log('Captured', name);
  }
}

function checkRoutes() {
  const {controller: player, camera, water, level} = poolInspector;
  const l = level();
  const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', {code}));
  let time = 0;
  const tick = (dt = 1/60) => player.update(dt, time += dt, water.sampleWavePhysics);
  function start(x,y,z,yaw = 0) {
    player.setPlayingState(false);
    player.loadLevel(l.colliders,l.cylinders,l.ladders,l.currents,l.zones,
      l.spawnPosition.clone().set(x,y,z), yaw, false, l.rings);
    player.setPlayingState(true);
    for (let i=0; i<20; i++) tick();
    key('KeyW',true);
  }
  const verify = (ok, label) => {
    if (!ok) throw Error(label+' at '+player.position.toArray().join(','));
  };
  const metrics = [];
  const r = 142.5, cz = -144;
  for (const [side, hz, sprint] of [[1,60,false],[-1,30,true],[-1,120,false],[1,60,true]]) {
    for (const direction of [1,-1]) {
      const from = direction > 0 ? 12 : 126;
      const a = Math.PI/2 - side*from/r;
      start(Math.cos(a)*r, direction > 0 ? .72 : 34.5, cz+Math.sin(a)*r);
      key('ShiftLeft',sprint);
      let speed = 0, maxRise = 0, maxLag = 0, d = from;
      for(let frame=0; frame<75*hz; frame++) {
        const p = player.position;
        const angle = Math.atan2(p.z-cz,p.x);
        d = side*(Math.PI/2-angle)*r;
        if (direction > 0 ? d > 125 : d < 13) break;
        const turn = angle - direction*side*.4/r;
        player.yaw = Math.atan2(p.x-r*Math.cos(turn),p.z-cz-r*Math.sin(turn));
        const eye = camera.position.y, feet = p.y;
        const state = tick(1/hz);
        speed = Math.max(speed, Math.abs(camera.position.y-eye)*hz);
        maxRise = Math.max(maxRise,Math.abs(p.y-feet));
        maxLag = Math.max(maxLag,Math.abs(state.cameraMotionOffset.y));
        verify(state.motionState === 'dry' && player.grounded, 'Lost stair contact at '+d);
      }
      key('KeyW',false);
      for (let i=0; i<hz; i++) tick(1/hz);
      verify(Math.abs(player.position.y - (direction > 0 ? 34.5 : .72)) < .01, 'Stair route failed');
      verify(Math.abs(camera.position.y-player.position.y-1.54)<.01, 'Camera did not settle');
      verify(speed < 3.6 && maxRise < .19 && maxLag < .48, 'Abrupt stair motion '+[speed,maxRise,maxLag]);
      metrics.push({side,hz,sprint,direction,speed,maxRise,maxLag});
    }
  }
  for (const y of [.72,34.5]) {
    start(0,y,cz+(y<1 ? 17 : 10));
    let waded = false;
    for(let i=0;i<1100;i++) {
      const state = tick();
      waded ||= state.motionState === 'wading';
      verify(!state.isUnderwater && state.motionState !== 'swimming','Incorrect water layer');
      if (player.position.z < cz-(y<1 ? 14 : 9)) break;
    }
    verify(waded && Math.abs(player.position.y-y)<.01 && player.position.z<cz-8,'Bath traversal');
  }
  for(const ladder of l.ladders.filter(lad => lad.material === 'steel')) {
    start(ladder.x,ladder.minY,ladder.z+.8);
    let climbed = false;
    for(let i=0;i<1150;i++) {
      const state = tick();
      climbed ||= state.motionState === 'climbing';
      if (climbed && state.motionState === 'dry') break;
    }
    verify(climbed && Math.abs(player.position.y-ladder.topExitY)<.06,'Shortcut ladder failed');
  }
  for (const side of [-1,1]) {
    start(side*148,34.5,cz,side*Math.PI/2);
    key('ShiftLeft',true);
    for(let i=0; i<1800 && Math.abs(player.position.x)>9; i++) {
      tick();
      verify(Math.abs(player.position.y-34.5)<.01, 'High bridge gap');
    }
    verify(Math.abs(player.position.x)<=9, 'High bridge blocked');
  }
  start(0,.72,75);
  key('ShiftLeft',true);
  for(let i=0; i<2400 && player.position.z>cz+16; i++) {
    tick();
    verify(Math.abs(player.position.y-.72)<.01, 'Causeway gap');
  }
  verify(player.position.z<=cz+16,'Causeway blocked');
  start(0,34.5,cz-16);
  key('ShiftLeft',true);
  for(let i=0; i<2000 && player.position.z>l.exitTrigger.maxZ; i++) tick();
  verify(player.position.z<=l.exitTrigger.maxZ && player.position.y >= l.exitTrigger.minY,'Vault unreachable');
  player.setPlayingState(false);
  return metrics;
}

function captureWalk() {
  const {controller: player, renderer, renderFrame, level} = poolInspector;
  const l = level();
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  let t = 0;
  for (const dir of [1,-1]) {
    const r = 142.5, a = Math.PI/2-(dir===1 ? 14 : 23.3)/r;
    const y = dir === 1 ? .72 : .72+(17.5-.72)/6;
    player.loadLevel(l.colliders,l.cylinders,l.ladders,l.currents,l.zones,
      l.spawnPosition.clone().set(r*Math.cos(a),y,-144+r*Math.sin(a)),0,false,l.rings);
    player.setPlayingState(true);
    player.pitch = dir === 1 ? .12 : -.55;
    window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}));
    for (let i=0;i<176;i++) {
      player.yaw = Math.atan2(player.position.z+144,player.position.x) - (dir === 1 ? Math.PI : 0);
      renderFrame(1/60,t+=1/60);
      if (i%22===21) {
        const idx = Math.floor(i/22) + (dir===1 ? 0 : 8);
        ctx.drawImage(renderer.domElement,idx%4*400,Math.floor(idx/4)*225,400,225);
      }
    }
    player.setPlayingState(false);
  }
  return canvas.toDataURL();
}
