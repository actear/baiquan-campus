#!/usr/bin/env node
// 母校模型自动验收基线：五项检查中可程序化的部分（截图项由浏览器人工确认）。
// 用法: node scripts/verify-campus.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = name => fs.readFileSync(path.join(root, 'src', name), 'utf8')
const grounds = read('grounds.js')
const gate = read('gate.js')
const town = read('town.js')
const motion = read('motion.js')

let failed = 0
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`)
  if (!ok) failed++
}
const has = (text, needle) => text.includes(needle)

// 0. 构建与源码一致
const build = spawnSync(process.execPath, ['build.cjs', '--check'], { cwd: root, encoding: 'utf8' })
check('构建产物与源码一致 (build.cjs --check)', build.status === 0, (build.stdout + build.stderr).trim())

// 1. 落地高度 / 削地边界
check('upper 多边形沿 x=-123 切开',
  has(grounds, 'const upper=[[-54,-74],[170,-74],[170,76],[-123,76],[-123,35],[-117,35],[-117,25],[-123,25],[-123,-23],[-60,-23],[-60,-68],[-54,-68]]'))
check('floorY: x<-123 返回 low', grounds.includes('if(x< -123)return low'))
check('floorY: 台阶口 x=-123..-117, z=25..35 从 low 升到 0',
  has(grounds, 'if(x>=-123&&x<=-117&&z>=25&&z<=35)return low+1.44*clamp((x+123)/6)'))
// floorY 数值连续性：直接求值 grounds.js 的 floorY 本体
{
  const src = grounds.slice(grounds.indexOf('function floorY'), grounds.indexOf('function terrain'))
  const floorY = new Function('low', 'clamp', 'courtY', src + ';return floorY')(-1.44, v => Math.max(0, Math.min(1, v)), 1.2)
  let maxJump = 0, prev = floorY(-5, -72)
  for (let z = -72.05; z >= -78; z -= .05) { const y = floorY(-5, z); maxJump = Math.max(maxJump, Math.abs(y - prev)); prev = y }
  check('floorY 北门坡道连续 x=-5, z=-72..-78 无跳变',
    maxJump < .05 && floorY(-5, -72) === 0 && Math.abs(floorY(-5, -77) + .72) < 1e-9 &&
    floorY(-5, -80.5) === -1.44 && floorY(-5, -89) === -1.44 && floorY(20, -75) === -1.44,
    `maxJump=${maxJump.toFixed(4)} y(-77)=${floorY(-5, -77)} y(-89)=${floorY(-5, -89)}`)
}
check('坡道侧墙碰撞 solid x=-11.65/1.65, z=-80..-74',
  gate.includes('solid(-11.65,-77,.3,6,2)') && gate.includes('solid(1.65,-77,.3,6,2)'))
check('北楼两翼端部蓝屋面+红色檐口框架+腰线带',
  gate.includes('box(wx,22.12,-43,12.4,.35,24.4') && gate.includes('22.55,-54.9') &&
  gate.includes('3.52*j,-55.02'))
check('挡墙/栏杆统一到 x=-123，无 x=-122 旧挡墙',
  !grounds.includes('box(-122,') && !gate.includes('box(-122,') &&
  grounds.includes('box(-123,-.73') && grounds.includes('rail(-123,a,-123,b,0,1.17)'))
check('x=-123 南段挡墙/栏杆与台阶口之间留空',
  gate.includes("box(-123,-.72,52.5,.4,1.44,35,'#a8a199');rail(-123,35,-123,70,0,1.15)"))

// 2. 关系等式
check('第三门 GLB 接入，门柱 solid z=25/35',
  gate.includes('GLTFLoader') && gate.includes('__WEST_GLB_B64__') &&
  gate.includes('for(let pz of [25,35])solid(-149.8,pz,1.3,1.3,4.4)'))
check('保安室 solid x=-149.8..-139.8, z=36..54',
  gate.includes('solid(-144.8,45,10,18,3.1)'))
check('旧门/保安室/两棚代码几何已删，无重影',
  !gate.includes('building(-144.8,45') && !gate.includes('for(let cz of [40,50])') &&
  !gate.includes('ground(-136.4,29.5'))
check('GLB 全部加载完成后统一刷新阴影 shadowMap.needsUpdate=true',
  gate.includes('glbPending++') && gate.includes('if(--glbPending===0)renderer.shadowMap.needsUpdate=true') &&
  gate.includes("console.error(label+' GLB load failed',e);done()"))
check('west-gate-detail.glb 存在于 src',
  fs.existsSync(path.join(root, 'src/west-gate-detail.glb')))
const guardRect = { x1: -149.8, x2: -139.8, z1: 36, z2: 54 }
const shedN = { x1: -138.8, x2: -124, z1: 36, z2: 44 }
const shedS = { x1: -138.8, x2: -124, z1: 46, z2: 54 }
const overlaps = (a, b) =>
  Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) > 1e-9 &&
  Math.min(a.z2, b.z2) - Math.max(a.z1, b.z1) > 1e-9
check('保安室与棚 x 间 1m、两棚 z 间 2m、矩形不相交',
  Math.abs(shedN.x1 - guardRect.x2 - 1) < 1e-9 &&
  Math.abs(shedS.z1 - shedN.z2 - 2) < 1e-9 &&
  !overlaps(guardRect, shedN) && !overlaps(guardRect, shedS) && !overlaps(shedN, shedS))
// 3. 通道净空：树
const treeRow = town.match(/for\(let j=0;j<7;j\+\+\)\{let th=rn\(8,10\);if\(j>=1&&j<=3\)continue;tree\(-146\+j\*4\.79,([-\d.]+),th,j%3===0\)\}/)
const treeZ = treeRow ? parseFloat(treeRow[1]) : NaN
const treeXs = [0, 4, 5, 6].map(j => -146 + j * 4.79)
const inRect = (x, z, x1, x2, z1, z2) => x > x1 && x < x2 && z > z1 && z < z2
check('z=33.4 通道树 j=1..3 已删，剩余四棵移到 z=58',
  !!treeRow && treeZ === 58 && JSON.stringify(treeXs.map(v => +v.toFixed(2))) === JSON.stringify([-146, -126.84, -122.05, -117.26]),
  `treeZ=${treeZ}`)
check('无树落在门/台阶/门前通道 x=-154..-117, z=25..36',
  Number.isFinite(treeZ) && !treeXs.some(x => inRect(x, treeZ, -154, -117, 25, 36)))
check('x=-161 树排已移到 x=-166',
  town.includes('tree(-166,-72+i*8.25,rn(7,12),false,0)'))
// 排水篦子条
const strips = [[-15.5, -24.87, 89, 0.36], [-77, 32, 80, 0.36], [41, 34, 80, 0.36], [84, 1, 0.38, 63]]
const stripSource = grounds.match(/for\(let \[x,z,w,d\] of \[\[([^\]]+)\]/)
const stripOk = !!stripSource
const stepRect = [-123, -117, 25, 35]
const stripHitsSteps = strips.some(([cx, cz, w, d]) => {
  const x1 = cx - w / 2, x2 = cx + w / 2, z1 = cz - d / 2, z2 = cz + d / 2
  return Math.min(x2, stepRect[1]) - Math.max(x1, stepRect[0]) > 1e-9 &&
         Math.min(z2, stepRect[3]) - Math.max(z1, stepRect[2]) > 1e-9
})
const stripBelow = strips.some(([cx, cz, w, d]) => cx - w / 2 < -123 && cx + w / 2 > -127)
check('排水篦子只剩 x=-61.8..-37', grounds.includes('[-49.4,32,24.8,.36]') && !grounds.includes('[-77,32,80'))

// 4. 朝向与开口对齐
check('西围栏 x=-154 只在 z=25..35 开口',
  gate.includes("rail(-154,-73,-154,25,low,2.01,'#474444',false)") &&
  gate.includes("rail(-154,35,-154,74,low,2.01,'#474444',false)") &&
  !gate.includes('rail(-154,-73,-154,74'))
check('校外南北路 x=-164..-154, z=-70..70',
  gate.includes("patch(-159,0,10,140,low+.01,'#626366')"))
check('旧假第三门/旧保安室/旧棚已移除',
  !gate.includes('box(62+t*6.5') && !gate.includes('building(51.5,-70.5') &&
  !gate.includes('for(let cx of [-108,-90])') && !gate.includes('solid(-136.4'))
check('8 级台阶 at z=25..35, x=-123..-117',
  gate.includes("for(let i=0;i<8;i++)box(-122.6+i*.75,low+(i+1)*.18-.09,30,.76,.18,10,'#a9a49a')"))
check('西门可出：校外路 x=-164..-154,z=-70..70 与门洞 z=25..35 都放行',
  motion.includes('x>=-164&&x<=-154&&z>=-70&&z<=70') && motion.includes('x>=-164&&z>=25&&z<=35'))
const glbBuf = fs.readFileSync(path.join(root, 'src/north-detail.glb'))
const glbJson = JSON.parse(glbBuf.subarray(20, 20 + glbBuf.readUInt32LE(12)).toString())
const nodeNames = (glbJson.nodes || []).map(n => n.name || '')
const tower = (glbJson.nodes || []).find(n => n.name === 'TowerBlue')
check('TowerBlue 在 GLB 且 z 在墙外', !!tower && tower.translation && tower.translation[2] < -55.8)
check('SchoolName 节点在 GLB', nodeNames.includes('SchoolName'))
check('GLB 无 Pilaster/GatePillar/GateBeam/RoofBlue', !nodeNames.some(n => /Pilaster|GatePillar|GateBeam|RoofBlue/.test(n)))
{
  const mgBuf = fs.readFileSync(path.join(root, 'src/main-gate-detail.glb'))
  const mgJson = JSON.parse(mgBuf.subarray(20, 20 + mgBuf.readUInt32LE(12)).toString())
  const mgNames = (mgJson.nodes || []).map(n => n.name || '')
  check('主校门 GLB 内嵌且含 SignChar/ClockFace',
    gate.includes('__MAIN_GATE_GLB_B64__') && mgNames.includes('ClockFace') &&
    [0,1,2,3,4,5,6].every(i => mgNames.includes('SignChar' + i)),
    mgNames.filter(n => /SignChar|Clock/.test(n)).join(','))
  check('旧主校门 typeplate 调用已删、碰撞保留',
    !gate.includes('typeplate(nameCN,x,b+6.67') &&
    gate.includes('solid(x+6.47,z,1.66,1.41,6)') &&
    gate.includes('solid(x-7.73,z-.14,4.12,4.1,7)') &&
    gate.includes('solid(x+s*5-s*.42,z,2.41,.72,1.4)'))
}
check('草坪加长到北墙 L 形四至',
  gate.includes('ground(-40,-61.5,40,13') && gate.includes('ground(-17,-61.9,6,12.2') &&
  gate.includes('ground(6.5,-61.9,7,12.2') && gate.includes('ground(30,-61.5,40,13') &&
  gate.includes('curbSeg(-60,-55,-20,-55)') && gate.includes('curbSeg(10,-55,50,-55)') &&
  !gate.includes('-59.85') && gate.includes('[-59.2,-55.85,-20.8,-55.85]'))
{
  const groundsSrc = fs.readFileSync(path.join(root, 'src/grounds.js'), 'utf8')
  const townSrc = fs.readFileSync(path.join(root, 'src/town.js'), 'utf8')
  const parkSrc = fs.readFileSync(path.join(root, 'src/park.js'), 'utf8')
  check('收尾零碎: 绿草带/褐色patch已删, z=-48裙边覆盖x=55..61',
    !gate.includes('#6f9a52') && !gate.includes("patch(-29,53") &&
    groundsSrc.includes('box(58,courtY/2,-48,6,courtY,.28'))
  const wBuf = fs.readFileSync(path.join(root, 'src/west-gate-detail.glb'))
  const wJson = JSON.parse(wBuf.subarray(20, 20 + wBuf.readUInt32LE(12)).toString())
  const wNames = (wJson.nodes || []).map(n => n.name || '')
  check('GateGround已删, GuardWindow玻璃材质亮灯',
    !wNames.includes('GateGround') && wNames.includes('GuardWindow') &&
    gate.includes("o.name==='GuardWindow')o.visible=false") && gate.includes('facade(-144.8,low+1.7,35.85,2.4,1.3,PI,gm)') && gate.includes('lampGlows.push(gm)'))
  check('两门电动伸缩门节点/位置',
    gate.includes('retractableGate(-5,-73.1,0,false,6.4)') &&
    gate.includes('retractableGate(-149.8,30,low,true,5)'))
  check('两门伸缩门碰撞不挡通道',
    gate.includes('solid(-9.15,-73.1,4.5,.72,1.4)') && gate.includes('solid(-0.85,-73.1,4.5,.72,1.4)') &&
    gate.includes('solid(-149.8,27.0,.72,4.1,1.4)') && gate.includes('solid(-149.8,33.0,.72,4.1,1.4)'))
  check('树排南移z=-57.9, 鹿石头北移草地',
    townSrc.includes('tree(x,-57.9,rn(7.6,10.7)') && gate.includes('tree(M-50+i*10,-57.9,4.5)') &&
    gate.includes('g.scene.position.z-=3') && parkSrc.includes('solid(11.5,-61.5,5.6,1.8,2.1)'))
  check('新西草地矩形与雪层裁切',
    gate.includes('ground(-116.65,-61.85,74.7,13.1,low+.02') &&
    groundsSrc.includes('ground(-70.15,-61.85,18.3,13.1,low+.03') &&
    !groundsSrc.includes('ground(-108,-49,94,50'))
}
{
  const groundsSrc = fs.readFileSync(path.join(root, 'src/grounds.js'), 'utf8')
  const townSrc = fs.readFileSync(path.join(root, 'src/town.js'), 'utf8')
  const fy = new Function('clamp', 'const low=-1.44,courtY=1.2;' + groundsSrc.match(/function floorY[\s\S]*?\n}/)[0] + ';return floorY')(v => Math.max(0, Math.min(1, v)))
  check('坡道 z=-73..-68 窄槽，floorY 坡度同步',
    groundsSrc.includes('x>=-60&&x<=-54&&z>=-73&&z<=-68') &&
    Math.abs(fy(-57, -68) + 0.72) < 1e-9 && fy(-57, -67.9) === 0 &&
    groundsSrc.includes('box(-57,-.72,-67.93,6,1.44') &&
    !groundsSrc.includes('-62.93'))
  check('两棵树已删（-57.6,-65.45 与围栏树排 i=0）',
    !townSrc.includes('tree(-57.6,-65.45') &&
    townSrc.includes('if(i>0)tree(x,-73.235+r,th,pine,2)'))
  check('西台阶侧裙边封口',
    groundsSrc.includes('box(-120,-.72,24.93,6,1.44') &&
    groundsSrc.includes('box(-120,-.72,35.07,6,1.44'))
}
{
  const groundsSrc = fs.readFileSync(path.join(root, 'src/grounds.js'), 'utf8')
  const poly = [...groundsSrc.match(/const upper=\[(.*?)\]/)[1].matchAll(/\[(-?[\d.]+),(-?[\d.]+)\]/g)].map(m => [+m[1], +m[2]])
  const inPoly = (x, z) => { let inside = false
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i], [xj, zj] = poly[j]
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside }
    return inside }
  const snowRects = [...groundsSrc.matchAll(/ground\((-?[\d.]+),(-?[\d.]+),([\d.]+),([\d.]+),\.029/g)]
    .map(m => [+m[1], +m[2], +m[3], +m[4]])
  const snowCovers = (x, z) => snowRects.some(([cx, cz, w, d]) => Math.abs(x - cx) <= w / 2 && Math.abs(z - cz) <= d / 2)
  check('西楼梯口无地面覆盖 (-121,30)/(-120,32)',
    !inPoly(-121, 30) && !inPoly(-120, 32) && !snowCovers(-121, 30) && !snowCovers(-120, 32),
    'snow rects=' + snowRects.length)
  const wallSegs = [...groundsSrc.matchAll(/\[(-?[\d.]+),(-?[\d.]+)\]/g)]
  const segMatch = groundsSrc.match(/for\(let \[a,b\] of \[(.*?)\]\)/)
  const segs = [...segMatch[1].matchAll(/\[(-?[\d.]+),(-?[\d.]+)\]/g)].map(m => [+m[1], +m[2]])
  const covers = (list, a, b) => { let cur = a
    for (const [s, e] of list.sort((p, q) => p[0] - q[0])) { if (s > cur + 1e-9) return false; cur = Math.max(cur, e) }
    return cur >= b - 1e-9 }
  check('x=-123 挡墙/栏杆连续 z=-23..25，楼梯口 z=25..35',
    covers(segs, -23, 25) && groundsSrc.includes('rail(-123,a,-123,b') &&
    groundsSrc.includes('solid(-123,(a+b)/2,.36,b-a,1.2)'))
  const wall60 = [...groundsSrc.matchAll(/box\(-59\.98,-\.73,(-?[\d.]+),\.21,1\.46,([\d.]+)/g)].sort((a,b)=>+b[2]-+a[2])[0]
  const solid60 = groundsSrc.match(/solid\(-59\.98,(-?[\d.]+),\.3,([\d.]+),1\)(?!.*solid\(-59\.98,-73)/)
  const ends = m => [+m[1] - +m[2] / 2, +m[1] + +m[2] / 2]
  const [wa, wb] = ends(wall60)
  check('x=-60 南段挡墙覆盖 z=-68..-23', Math.abs(wa + 68) < 1e-9 && Math.abs(wb + 23) < 1e-9, wa + '..' + wb)
  const nBuf = fs.readFileSync(path.join(root, 'src/north-detail.glb'))
  const nJson = JSON.parse(nBuf.subarray(20, 20 + nBuf.readUInt32LE(12)).toString())
  const deco = (nJson.nodes || []).filter(n => /WindowMullion|WaistLine/.test(n.name || ''))
  check('GLB 装饰条不悬空翼楼、中段贴墙',
    deco.length > 0 && deco.every(n => { const [x, , z] = n.translation || [0, 0, 0]
      return x >= -20 && x <= 10 && z >= -55.95 && z <= -55.7 }),
    deco.map(n => n.name + '@' + (n.translation || []).join(',')).join(' '))
  check('gate 壁柱/檐口按墙面贴齐无 -55.95 翼楼件',
    gate.includes('px>=-20&&px<=10?-55.85:-55.05') &&
    gate.includes('px>=-20&&px<=10?-55.86:-55.06') &&
    !gate.includes('11,-55.95') && !gate.includes('21.55,-55.95'))
}
{
  const motion = fs.readFileSync(path.join(root, 'src/motion.js'), 'utf8')
  const legalBody = motion.match(/function legal\(x,z\)\{[\s\S]*?\n\}/)[0]
  const legal = new Function('solids', legalBody + ';return legal')([])
  const walk = [[-120,-77],[-120,-87],[30,-87],[160,-77],[-120,-73.8],[0,72.7],[-153.6,0],[167.6,0],[-68,-73.5],[-5,-73.5],[-160,30],[-68,-80],[-5,-77],[-154.5,0],[-160,0],[-160,60],[-154.5,30],[-160,30],[-154.5,25],[-154.5,60]]
  const block = [[-120,-73.5],[0,73.0],[168.0,0],[-120,-96],[-153.8,0],[-153.8,60],[-165,0]]
  let cont = true; for (let x = -68; x <= 160; x += 4) if (!legal(x, -77)) cont = false
  check('legal 去空气墙采样', walk.every(([x,z]) => legal(x,z)) && block.every(([x,z]) => !legal(x,z)) && cont,
    'walk=' + walk.map(([x,z]) => legal(x,z)).join(',') + ' block=' + block.map(([x,z]) => legal(x,z)).join(','))
  check('蹲伏 KeyC/眼高/速度/按钮',
    motion.includes("keys.has('KeyC')") && motion.includes('crouchNow?1.05:1.7') &&
    motion.includes('crouching?2.6') && motion.includes("crouchBtn.textContent='蹲'"))
}
check('旧 YZ 黑牌已删', !gate.includes('box(M,15.5,-56.0,5.2,5.2'))
// 5. 同机位截图：自动化检查只能声明手动项
console.log('SKIP  同机位 HUD 截图：需浏览器实拍确认（不参与自动 PASS/FAIL）')

console.log(failed ? `\n${failed} 项未通过` : '\n全部自动检查通过')
process.exit(failed ? 1 : 0)
