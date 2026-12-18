// ================= 되찾은 나라 · 경성 1923 '효제동' (1923.1.22 새벽, 경성 효제동 · 김상옥 의사)
// 실제: 종로경찰서 폭탄 투척(1.12) 뒤 효제동 73번지에 숨은 김상옥을 일본 경찰 수백 명이 에워쌌고, 세 시간 넘는 총격전 끝에 마지막 한 발로 자결했다.
// 게임: 2026년에서 온 알파 분대가 포위망 안으로 들어가 김상옥과 합류하고, 낙산 성곽 길로 함께 빠져나온다.
const SKY_GS = { bg: '#0b1019', fn: 31, hs: '#8a9ac4', hg: '#2c2f38', hi: 1.12, sc: '#cdd6f2', si: 1.28, ex: 1.2, day: false };
const GS = { rx: [], kim: null, crumbs: [], joined: false, waveI: 0, waveT: 0, fires: [], lost: 0, kimDown: false, fy: Math.PI, loud: false };
const GS_HIDE = [-6, -27.2], GS_DOOR = [-6, -22.6];
const GS_FOE = { robA: 'jpp_a', robC: 'jpp_c', robB: 'jpp_b' }, GS_FOE0 = Object.assign({}, SKIN.foe);
const GS_HIST = [
  ['1923년 1월 12일 밤', '종로경찰서 서편 창문에 폭탄이 날아들었다. 독립운동가를 잡아 가두고 고문하던 곳이었다. 던진 이는 의열단원 김상옥이었다.'],
  ['1월 17일', '삼판통(지금의 후암동) 은신처가 드러났다. 김상옥은 포위한 경찰과 총격전을 벌이고 눈 덮인 남산을 넘어 빠져나갔다.'],
  ['1월 22일 새벽', '효제동 73번지 이혜수의 집. 일본 경찰 수백 명이 동네를 겹겹이 에워쌌다. 김상옥은 권총 두 자루로 이웃집 담을 넘나들며 세 시간 넘게 혼자 맞섰다.'],
  ['마지막 한 발', '탄환이 떨어지자 그는 마지막 한 발을 자신에게 쏘았다. 서른넷이었다. 가족이 거둔 몸에는 총상이 열한 군데 있었다고 전한다.']
];
function gsHanok(name, x0, z0, x1, z1, door, tint, bulb) {
  return swBuilding({ name, x0, z0, x1, z1, ext: 'tex_sw_plaster.jpg', outTint: tint || '#b9a98c', inside: 'tex_sw_paper.jpg', inTint: '#cdbb94', floor: 'tex_sw_floor_a.jpg', floorTint: '#a08258', roof: 'gable', roofTex: 'tex_hanok_roof.webp', roofTint: '#8f9299', cap: '#4a4744', doors: door, parts: [], bulb: bulb || undefined });
}
function buildGS() {
  const g = SW.g;
  SW.bounds = { x0: -27, x1: 27, z0: -33, z1: 25 };
  const snow = skin(mat('#c9ced8', { roughness: 0.96 }), 'tex_lawn.jpg', { wrap: 'mirror', rep: [14, 14], tint: '#dfe4ee' });
  swPlane(130, 130, snow, 0, -4, -0.004);
  const dirt = (rx, rz) => skin(mat('#8b8680', { roughness: 1 }), 'tex_paving.jpg', { wrap: 'mirror', rep: [rx, rz], tint: '#a9a6a2' });
  // 큰길(종로 쪽)과 골목: 눈이 밟혀 드러난 흙길
  swPlane(60, 6.4, dirt(18, 2), 0, 20, 0.01);
  for (const x of [-12, 0, 12]) swPlane(3.6, 40, dirt(1, 12), x, -3, 0.011);
  for (const z of [15, 3, -9, -21]) swPlane(54, 3.4, dirt(16, 1), 0, z, 0.012);
  swPlane(3.6, 10, dirt(1, 3), 24.6, -25, 0.011);
  // 한옥 세 줄: 기와집 + 마당 돌담 + 대문
  const XS = [[-22, -14], [-10, -2], [2, 10], [14, 22]], ROWS = [[5, 10], [-7, -2], [-19, -14]];
  const names = [['종로 쪽 기와집', '쌀가게 안채', '포목점 안채', '길가 기와집'], ['우물 옆집', '가운데 집', '감나무집', '동쪽 집'], ['윗골목 서쪽 집', '윗골목 집', '빈집', '성곽 아랫집']];
  const tints = ['#b9a98c', '#b3a488', '#bcae92', '#ae9f84'];
  ROWS.forEach(([z0, z1], r) => XS.forEach(([x0, x1], c) => {
    gsHanok(names[r][c], x0, z0, x1, z1, [['s', 0.5, 1.3]], tints[(r + c) % 4], (r + c) % 3 === 0 ? [[(x0 + x1) / 2, (z0 + z1) / 2, 0.22]] : null);
    // 마당: 남쪽으로 돌담, 가운데 대문 틈
    const zy = z1 + 3.2, mx = (x0 + x1) / 2;
    t2Wall(x0, z1, x0, zy, 1.25); t2Wall(x1, z1, x1, zy, 1.25); t2Wall(x0, zy, mx - 0.9, zy, 1.25); t2Wall(mx + 0.9, zy, x1, zy, 1.25);
    if ((r * 4 + c) % 2 === 0) swJangdok(x0 + 1.6, z1 + 1.5, 2.0, 1.0, 5); else swSacks3D(x1 - 1.4, z1 + 1.4, 0, 2);
  }));
  // 은신처: 효제동 73번지 이혜수의 집 (북서쪽 끝) · 뒷담을 넘으면 옆집
  gsHanok('이혜수의 집', -10, -30, -2, -24.6, [['s', 0.5, 1.3]], '#b6a78a', [[-6, -27.4, 0.3]]);
  t2Wall(-10, -24.6, -10, -22.6, 1.25); t2Wall(-2, -24.6, -2, -22.6, 1.25); t2Wall(-10, -22.6, -6.9, -22.6, 1.25); t2Wall(-5.1, -22.6, -2, -22.6, 1.25);
  swBox(1.5, 1.7, 0.7, mat('#4a3626', { roughness: 0.8 }), -8.6, 0.85, -29.4, 'wall'); // 벽장
  gsHanok('이웃집', 2, -30, 10, -24.6, [['s', 0.5, 1.3]], '#b0a186', null);
  t2Wall(2, -24.6, 2, -22.6, 1.25); t2Wall(10, -24.6, 10, -22.6, 1.25); t2Wall(2, -22.6, 5.1, -22.6, 1.25); t2Wall(6.9, -22.6, 10, -22.6, 1.25);
  // 낙산 성곽: 북동쪽 탈출로
  const st = swTexM('tex_stonewall.jpg', [9, 1.2], '#8f8a80');
  swBox(0.9, 3.0, 22, st, 26.4, 1.5, -14, 'wall'); swBox(13, 3.0, 0.9, st, 19.6, 1.5, -31.6, 'wall'); swBox(36, 3.0, 0.9, st, -9, 1.5, -32.6, 'wall');
  swBox(0.9, 2.2, 60, st, -26.6, 1.1, -4, 'wall');
  // 경찰 초소 모닥불 · 가로등 · 우물 · 수레
  GS.fires = [t2Fire(-12, 16.4, 6, 8), t2Fire(12.6, 2.2, 6, 8), t2Fire(-0.6, -20.2, 6, 8)];
  swLamp(-1.9, 17.2, true); swLamp(13.9, -7.4, true, true); swLamp(-13.9, -19.4, true); swLamp(23, -22.4, true);
  const lw = mat('#5a4430', { roughness: 0.9 });
  const wl = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.85, 0.8, 16, 1, true), swTexM('tex_stonewall.jpg', [3, 0.5], '#9a9284')); wl.position.set(-12, 0.4, -9); wl.material.side = THREE.DoubleSide; g.add(wl);
  for (const s of [-1, 1]) swBox(0.12, 1.8, 0.12, lw, -12 + s * 0.85, 0.9, -9, false); swBox(1.9, 0.12, 0.14, lw, -12, 1.8, -9, false);
  SW.obst.push({ x0: -12.9, x1: -11.1, z0: -9.9, z1: -8.1, kind: 'crate', low: true });
  swCrates(1.2, 14.2, [[0, 0, 0, 0.66], [0.62, 0.05, 0, 0.6]]); swCrates(-23.4, 3.4, [[0, 0, 0, 0.7]]); swCrates(11.2, -20.2, [[0, 0, 0, 0.66], [0.05, 0, 0.6, 0.55]]); swCrates(23.2, 15.4, [[0, 0, 0, 0.7], [0.6, 0, 0.1, 0.6]]);
  swSacks3D(-1.2, 2.2, 0, 3); swSacks3D(12.8, 14.2, 0, 2); swSacks3D(-11, -22, 0, 2);
  // 겨울 나무 몇 그루 · 눈 덮인 장작
  const T = []; for (const [x, z] of [[-24.4, 14], [24.2, 3.4], [-24.4, -21], [18.4, -26], [-14.6, -28.6], [12.6, -28]]) { T.push({ x, z, h: rand(5.5, 7.5), v: Math.floor(rand(0, 4)) }); SW.obst.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3, kind: 'tree' }); }
  for (let i = 0; i < 26; i++) T.push({ x: rand(-40, 40), z: rand(-46, -35), h: rand(6, 9), v: Math.floor(rand(0, 4)) });
  buildTrees(T, 'sw', 'tex_trees.webp', '#6a7284');
  for (let i = 0; i < 14; i++) decal(pick([0, 1, 3]), rand(-22, 22), rand(-28, 22), rand(1.6, 3), null, 0.35, g);
}
// ---- 알파 분대원 3명: 분대장 좌우 날개 + 후방
function gsAllies(x, z) {
  GS.rx = []; GS.fy = Math.PI;
  [['알파 2', 'rifle', 'k1a'], ['알파 3', 'mg', 'hk416'], ['알파 4', 'sniper', 'k1a']].forEach(([n, sk, gun], i) => {
    const a = newActor({ name: n, x: x + (i - 1) * 1.0, z: z + 1.4 + i * 0.3, team: FRIEND, hp: 150, maxhp: 150, gsx: true, ri: i, yaw: Math.PI, cd: rand(0.3, 0.8), r: 0.38 });
    a.ch = makeBody('swat', { skin: SKIN.unit[sk], gun, ring: '#4fb6ff', ringA: 0.6, scale: 0.97 }); play(a.ch, 'idle');
    addLabel(a, 'nm', n); GS.rx.push(a);
  });
}
function gsAlly(a, dt) {
  const p = P.a; if (!p) return;
  a.cd -= dt;
  const tg = mateTg(a, 16);
  if (a.ri === 0) GS.fy = angLerp(GS.fy, p.yaw, 1 - Math.exp(-3 * dt));
  const fy = GS.fy, fx = fwdX(fy), fz = fwdZ(fy), rx0 = -Math.cos(fy), rz0 = Math.sin(fy);
  const SL = [[1.5, -2.2], [1.5, 2.2], [-2.4, 0.4]][a.ri] || [0, 0], face = [Math.PI / 4, -Math.PI / 4, Math.PI][a.ri] || 0;
  let gx = p.x + fx * SL[0] + rx0 * SL[1], gz = p.z + fz * SL[0] + rz0 * SL[1];
  if (blocked(p.x, p.z, gx, gz)) { gx = p.x - fx * (0.9 + a.ri * 0.7) + rx0 * SL[1] * 0.3; gz = p.z - fz * (0.9 + a.ri * 0.7) + rz0 * SL[1] * 0.3; }
  const dx = gx - a.x, dz = gz - a.z, d = Math.hypot(dx, dz);
  let mv = 0;
  if (d > 14) { a.x = gx; a.z = gz; }
  else if (d > 0.45 && !(tg && d < 4)) { mv = Math.min(GS.loud ? 5.4 : 4.6, d * 2.4); steer(a, dx / d, dz / d, mv, dt); } else collide(a);
  if (tg) {
    const yaw = angTo(tg.x - a.x, tg.z - a.z); a.yaw = angLerp(a.yaw, yaw, 1 - Math.exp(-12 * dt));
    if (a.cd <= 0) { a.cd = rand(0.4, 0.68); fire(a, yaw + rand(-0.07, 0.07), { spd: 60, range: 17, dmg: 11, stag: 1 }); if (rl('gsS', 90)) SFX.eshot(); }
  } else a.yaw = angLerp(a.yaw, mv > 2.5 ? angTo(dx, dz) : fy + face, 1 - Math.exp(-6 * dt));
  if (a.ch.lockT > 0) a.ch.lockT -= dt;
  else if (mv > 0.3) play(a.ch, GS.loud || tg ? 'runGun' : 'walk', GS.loud || tg ? mv / NAT.runGun : mv / NAT.walk); else play(a.ch, tg || GS.loud ? 'aim' : 'idle');
}
// ---- 김상옥: 권총 두 자루. 합류한 뒤 분대장이 지나온 길을 따라오며 가까운 적을 쏜다
function gsKimSpawn() {
  const a = newActor({ name: '김상옥', x: GS_HIDE[0] - 1.6, z: GS_HIDE[1] - 0.6, team: FRIEND, hp: 240, maxhp: 240, gsk: true, yaw: 0, cd: 0.4, r: 0.38 });
  a.ch = makeBody('robC', { skin: 'kim', gun: 'mp5', ring: '#ffd24a', ringA: 0.85, scale: 0.98 }); play(a.ch, 'aim');
  addLabel(a, 'nm civ', '김상옥'); GS.kim = a; return a;
}
function gsKim(a, dt) {
  const p = P.a; if (!p) return;
  a.cd -= dt;
  const tg = nearest(a, FOE, 15, true, (e) => !e.hid);
  const C = GS.crumbs, lag = 4, pt = C.length > lag ? C[C.length - 1 - lag] : null;
  const gx = pt ? pt[0] : p.x, gz = pt ? pt[1] : p.z + 1.6, dx = gx - a.x, dz = gz - a.z, d = Math.hypot(dx, dz);
  let mv = 0;
  if (d > 18) { a.x = gx; a.z = gz; }
  else if (d > 0.6 && !(tg && d < 5)) { mv = Math.min(5.3, d * 2.4); steer(a, dx / d, dz / d, mv, dt); } else collide(a);
  if (tg) {
    const yaw = angTo(tg.x - a.x, tg.z - a.z); a.yaw = angLerp(a.yaw, yaw, 1 - Math.exp(-12 * dt));
    if (a.cd <= 0) { a.cd = rand(0.32, 0.5); fire(a, yaw + rand(-0.05, 0.05), { spd: 58, range: 15, dmg: 14, stag: 1 }); if (rl('gsK', 90)) SFX.eshot(); if (rl('kimR', 16000)) radio('김상옥', pick(['대한 독립 만세!', '이놈들, 올 테면 와 봐라!', '아직 탄환은 남았소!', '동지들, 고맙소. 끝까지 가 봅시다!']), true); }
  } else if (mv > 0.3) a.yaw = angLerp(a.yaw, angTo(dx, dz), 1 - Math.exp(-8 * dt));
  if (a.ch.lockT > 0) a.ch.lockT -= dt;
  else if (mv > 0.3) play(a.ch, 'runGun', mv / NAT.runGun); else play(a.ch, 'aim');
}
function gsReinf(type, x, z) { const p = P.a, e = swHide(type, x, z, angTo(p.x - x, p.z - z), { free: true, reinf: true, react: 0.2 }); swAlert(e, 'hurt'); return e; }
const GS_WAVES = [
  [1.5, '포위망이 좁혀 온다', [['grunt', -3, -19.4], ['rifle', 3.4, -20.4], ['grunt', 13, -21]]],
  [13, '남쪽 큰길에서 증원', [['grunt', -12, 13], ['rifle', 0, 12.4], ['grunt', 12, 13], ['rusher', -1, 2.6]]],
  [26, '서쪽 골목에서 증원', [['rifle', -24, -9], ['grunt', -24.4, -20.6], ['nader', -13, -3], ['grunt', -12, -14]]],
  [40, '기마 순사대 하마 · 총공세', [['rusher', 0, -8], ['rifle', 12, -3], ['grunt', 12.4, -14], ['sniper', 23.4, 3], ['grunt', 0.6, 2]]],
  [56, '마지막 포위조', [['rifle', 23, -9], ['grunt', 13, -20.4], ['rusher', 0, -20.6], ['grunt', -12, -20.4]]]
];
function gsNearHide() { const p = P.a; return !GS.joined && p && Math.hypot(p.x - GS_HIDE[0], p.z - GS_HIDE[1]) < 3.4; }
function gsJoin() {
  if (GS.joined) return;
  GS.joined = true; GS.loud = true; GS.waveI = 0; GS.waveT = 0; SFX.pin(); gainXp(100);
  gsKimSpawn(); banner('김상옥 합류', '낙산 성곽 길로 함께 빠져나가라'); SFX.horn();
  radio('김상옥', '…누구요? 그 차림은 처음 보오. 순사는 아닌 모양이군.');
  radio('분대장', '선생님을 모시러 왔습니다. 오늘은 혼자 싸우지 않으셔도 됩니다. 동쪽 성곽 길이 비었습니다.');
  radio('김상옥', '허허, 탄환이 얼마 안 남았던 참이오. 좋소, 같이 뚫어 봅시다.');
  SW.ph = 'extract'; const X = SW_DEF[1923].extract; setMarker(X[0], X[1], '낙산 성곽 길');
  for (const e of SW.enemies) if (e.alive && e.sw && e.sw.st !== 'alert' && Math.hypot(e.x - GS_HIDE[0], e.z - GS_HIDE[1]) < 16) swAlert(e, 'hurt');
}
function gsUse() { if (gsNearHide()) gsJoin(); }
function gsHint() { return gsNearHide() ? ['<kbd>G</kbd> 벽장 문 두드리기 · 김상옥 합류', '합류 버튼 · 김상옥', '합류'] : ['', '', '합류']; }
function gsTick(dt) {
  const p = P.a; if (!p) return;
  const C = GS.crumbs, last = C[C.length - 1];
  if (!last || (p.x - last[0]) ** 2 + (p.z - last[1]) ** 2 > 0.6) { C.push([p.x, p.z]); if (C.length > 60) C.shift(); }
  for (const l of GS.fires) if (l) { l.ft = (l.ft || 0) - dt; if (l.ft <= 0) { l.ft = rand(0.05, 0.14); l.i = l.i0 * rand(0.7, 1.15); } }
  if (!GS.loud && (P.shotT < 0.4 && WS.cur !== 1 && WS.cur !== 0 || SW.enemies.some((e) => e.alive && e.sw && e.sw.st === 'alert'))) { GS.loud = true; if (rl('gsLoud', 60000)) radio('알파 2', '들켰습니다! 호각 소리가 납니다!', true); }
  if (GS.joined && SW.ph === 'extract') {
    GS.waveT += dt;
    while (GS.waveI < GS_WAVES.length && GS.waveT >= GS_WAVES[GS.waveI][0]) { const [, msg, list] = GS_WAVES[GS.waveI++]; for (const [t, x, z] of list) if (Math.hypot(p.x - x, p.z - z) > 7) gsReinf(t, x, z); feed(msg, 'bad'); if (rl('gsW', 5000)) radio('알파 3', pick(['증원입니다! 호각 불면서 몰려옵니다!', '순사대 추가! 골목을 막습니다!', '뒤에서도 옵니다, 분대장!']), true); }
    const X = SW_DEF[1923].extract, k = GS.kim;
    if (k && k.alive && Math.hypot(p.x - X[0], p.z - X[1]) < 3.4 && Math.hypot(k.x - X[0], k.z - X[1]) < 7) { SW.ph = 'done'; radio('김상옥', '살아서 나왔구려… 이 은혜는 독립된 나라에서 갚겠소.'); setTimeout(() => endGame(true), 900); }
  }
  if (GS.kim && !GS.kim.alive && !GS.kimDown) { GS.kimDown = true; feed('김상옥 의사가 쓰러졌다', 'bad'); setTimeout(() => endGame(false, '김상옥 의사를 지키지 못했습니다'), 900); }
  for (const a of GS.rx) if (!a.alive && !a.rxDead) { a.rxDead = true; GS.lost++; feed(a.name + ' 쓰러짐', 'bad'); }
}
function gsSetup() {
  Object.assign(GS, { crumbs: [], joined: false, waveI: 0, waveT: 0, lost: 0, kim: null, kimDown: false, loud: false });
  gsAllies(SW_DEF[1923].start[0], SW_DEF[1923].start[1]);
  // 바깥 포위선: 큰길 초소와 골목 어귀
  swHide('grunt', -11.2, 17.6, Math.PI * 0.5, { pose: 'idle', react: 0.9 }); swHide('rifle', -13, 15.4, -Math.PI * 0.4, { pose: 'idle', react: 1.0 });
  swHide('grunt', 12.4, 16.6, Math.PI, { pose: 'idle', react: 0.9 });
  // 가운데 골목
  swHide('rifle', 11.6, 3.2, -Math.PI / 2, { pose: 'idle', react: 0.9 }); swHide('grunt', 13.6, 1.2, Math.PI * 0.6, { pose: 'idle', react: 1.0 });
  swHide('grunt', -12, 2.6, Math.PI / 2, { react: 0.9 }); swHide('rifle', 0, -3.4, Math.PI, { react: 1.0 });
  // 집 안을 뒤지는 순사
  swHide('grunt', -6, 7.4, Math.PI, { bld: '쌀가게 안채' }); swHide('rifle', 18, -4.6, Math.PI, { bld: '동쪽 집' }); swHide('grunt', 6, -16.6, Math.PI, { bld: '빈집' });
  // 안쪽 포위선: 은신처 둘레
  swHide('rifle', 0.4, -21.4, -Math.PI * 0.7, { pose: 'idle', react: 0.9 }); swHide('grunt', -1.8, -19.6, Math.PI * 0.8, { pose: 'idle', react: 1.0 });
  swHide('nader', -12, -21, Math.PI / 2, { react: 1.0 }); swHide('rifle', -13.4, -26, Math.PI * 0.4, { react: 1.1 }); swHide('sniper', 6, -27.4, -Math.PI / 2, { bld: '이웃집', react: 1.3 });
  swHide('grunt', 12, -9, Math.PI, { pose: 'idle', react: 1.0 }); swHide('rifle', 23.6, -20, Math.PI, { react: 1.1 });
  setMarker(GS_DOOR[0], GS_DOOR[1], '효제동 73번지');
}
function gsObjs() {
  const p = P.a, r = [], alive = GS.rx.filter((a) => a.alive).length, k = GS.kim;
  r.push(['효제동 73번지 · 김상옥 합류 (G)', GS.joined ? '완료' : Math.round(Math.hypot(p.x - GS_HIDE[0], p.z - GS_HIDE[1])) + 'm', GS.joined ? 'done' : '']);
  if (GS.joined) { const X = SW_DEF[1923].extract; r.push(['낙산 성곽 길로 탈출', Math.round(Math.hypot(p.x - X[0], p.z - X[1])) + 'm', '']); r.push(['김상옥 의사', k && k.alive ? Math.round(k.hp / k.maxhp * 100) + '%' : '쓰러짐', k && k.alive ? (k.hp < k.maxhp * 0.4 ? 'bad' : 'done') : 'bad']); }
  r.push(['분대원 생존', alive + ' / 3', alive === 3 ? 'done' : alive ? '' : 'bad']);
  return r;
}
function gsResult(win) {
  const alive = GS.rx.filter((a) => a.alive).length, k = GS.kim, kh = k && k.alive ? k.hp / k.maxhp : 0;
  const pts = (win ? 2 : 0) + kh * 2 + alive * 0.6 + Math.min(1, (SW.sneak || 0) * 0.25) + (G.taken < 200 ? 1 : G.taken < 450 ? 0.5 : 0) + (SW.t < 420 ? 0.5 : 0);
  const rank = !win ? '-' : pts >= 6.4 ? 'S' : pts >= 5 ? 'A' : pts >= 3.5 ? 'B' : 'C', mm = Math.floor(SW.t / 60), ss = Math.floor(SW.t % 60);
  return {
    rank, h1: win ? '효제동 <span>포위망 돌파</span>' : '작전 <span>실패</span>',
    rows: [['김상옥 의사', k && k.alive ? '생존 (' + Math.round(kh * 100) + '%)' : GS.joined ? '지키지 못함' : '합류 전'], ['분대원 생존', alive + ' / 3'], ['제압한 순사', SW.killed + '명 (기습 ' + (SW.sneak || 0) + ')'], ['받은 피해', Math.round(G.taken)], ['작전 시간', mm + '분 ' + ss + '초']],
    histHead: '실제 1923년 1월 22일 효제동', hist: GS_HIST,
    note: '실제로 김상옥 의사는 이날 효제동에서 홀로 싸우다 순국했습니다. 이 장면은 "그날 누군가 곁에 있었다면"을 그린 가상의 전투이며, 골목과 집 배치는 당시 효제동 한옥 골목을 참고해 꾸민 것입니다.'
  };
}
function gsRadar(X, Y, k) {
  rx.strokeStyle = 'rgba(200,190,170,.5)'; rx.lineWidth = 2.5; rx.beginPath();
  for (const x of [-12, 0, 12]) { rx.moveTo(X(x), Y(17)); rx.lineTo(X(x), Y(-22)); }
  for (const z of [20, 15, 3, -9, -21]) { rx.moveTo(X(-25), Y(z)); rx.lineTo(X(25), Y(z)); }
  rx.stroke();
  for (const B of SW.blds) { rx.fillStyle = B.name === '이혜수의 집' ? (GS.joined ? 'rgba(95,224,138,.7)' : 'rgba(255,210,74,.8)') : B.searched ? 'rgba(120,170,220,.5)' : 'rgba(170,160,150,.55)'; rx.fillRect(X(B.x0), Y(B.z0), (B.x1 - B.x0) * k, (B.z1 - B.z0) * k); }
  const kk = GS.kim; if (kk && kk.alive) { rx.fillStyle = '#ffd24a'; rx.beginPath(); rx.arc(X(kk.x), Y(kk.z), 3, 0, TAU); rx.fill(); }
}
SW_DEF[1923] = {
  name: '효제동 포위망', kick: '되찾은 나라 · 경성 1923', sub: '1923.1.22 새벽 · 경성 효제동', h1: '효제동 <span>포위망</span>',
  story: '1923년 1월, 의열단원 김상옥은 독립운동가를 잡아 가두던 종로경찰서에 폭탄을 던졌습니다. 열흘 뒤 새벽, 일본 경찰 수백 명이 그가 숨은 효제동 골목을 겹겹이 에워쌉니다. 실제 역사에서 그는 권총 두 자루로 세 시간 넘게 홀로 싸우다 마지막 한 발로 스스로 생을 마쳤습니다. 이번에는 2026년에서 온 알파 분대가 그 골목에 있습니다. 포위망 안으로 들어가 김상옥 의사와 합류하고, 낙산 성곽 길로 함께 빠져나오세요.',
  brief: '<div class="box"><h3>진행 방식</h3><ol><li>큰길에서 골목으로 들어가 북서쪽 끝 <b>효제동 73번지</b>를 찾으세요. 소음 권총과 대검으로 조용히 가면 포위선을 덜 건드립니다.</li><li>집 안 벽장 앞에서 <kbd>G</kbd>를 누르면 김상옥 의사가 합류합니다.</li><li>합류하면 순사대 증원이 골목마다 몰려옵니다. 의사를 지키며 북동쪽 <b>낙산 성곽 길</b>까지 가면 승리합니다.</li></ol></div>',
  clock0: 300, extract: [24.4, -27.6], start: [0, 21.2], jeep: null, dog: false, fl: false, snow: 0.55, sky: SKY_GS,
  build: buildGS, setup: gsSetup, tick: gsTick, objs: gsObjs, hint: gsHint, use: gsUse, canUse: gsNearHide, radar: gsRadar, result: gsResult,
  kia: '제압 <b id="swK">0</b> · 분대 <b id="swC">3</b> / 3<b id="swT" hidden></b><b id="kiaN" hidden></b><b id="killN" hidden></b>',
  ctrl: 'WASD 이동 · 좌클릭 사격 · 1~4 무기(대검·소음 권총·K14 저격총·K1) · 우클릭 조준경 · Z 앉기 · R 재장전 · T 손전등 · G 김상옥 합류 · F 연막탄 · Q 수류탄 · SPC 구르기 · F1 1인칭·F3 쿼터뷰(V) · ESC 일시정지',
  hudVals: () => [SW.killed, 0, GS.rx.filter((a) => a.alive).length],
  pauseH2: () => (GS.joined ? '김상옥 합류 · 낙산 성곽 길로' : '효제동 73번지를 찾는 중') + ' · 분대 ' + GS.rx.filter((a) => a.alive).length + ' / 3',
  dogBox: '<div class="dg"><i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="7" r="2.6" fill="currentColor"/><circle cx="16" cy="7" r="2.6" fill="currentColor"/><path d="M3 20c0-4 2.4-7 5-7s5 3 5 7zM11 20c0-4 2.4-7 5-7s5 3 5 7z" fill="currentColor"/></svg></i><b>알파 분대 3명</b><span id="dgSt">좌우 날개 대형 · 엄호 사격</span></div>',
  intro() {
    banner('효제동 포위망', '1923.1.22 새벽 5시 · 김상옥 의사와 합류해 빠져나와라'); SFX.radio && SFX.radio();
    radio('분대장', '알파, 여긴 1923년 경성이다. 이 골목 끝 73번지에 김상옥 의사가 계신다. 역사에선 오늘 혼자 돌아가셨다.');
    radio('알파 2', '순사가 골목마다 깔렸습니다. 모닥불 피운 데가 초소입니다.');
    radio('분대장', '소음 권총으로 조용히 들어간다. 합류하면 그때부터는 뚫고 나간다.');
  },
  other: null
};
ACTS[1923] = Object.assign({}, ACTS[1], { id: 1923, snow: true, swOnly: true, kick: '되찾은 나라 · 경성 1923', sub: '1923.1.22 · 효제동 포위망', h1: '효제동 <span>포위망</span>', hud: '되찾은 나라 · 효제동', go: '출동 · 효제동', story: '' });
