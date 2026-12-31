const fs = require('node:fs')
const path = require('node:path')
const esbuild = require('esbuild')

// Modules share the same scene and input state. Keep their initialization order.
const modules = [
  'base', 'walls', 'grounds', 'gate', 'side', 'statue', 'park', 'town',
  'icons', 'points', 'motion', 'game', 'hoops', 'weather', 'optics', 'app', 'cinema'
]
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8')
const source = modules.map(name => read('src/' + name + '.js')).join('\n').replace('__WEST_GLB_B64__', fs.readFileSync(path.join(__dirname, 'src/west-gate-detail.glb')).toString('base64')).replace('__NORTH_GLB_B64__', fs.readFileSync(path.join(__dirname, 'src/north-detail.glb')).toString('base64')).replace('__DEER_GLB_B64__', fs.readFileSync(path.join(__dirname, 'src/deer.glb')).toString('base64')).replace('__MAIN_GATE_GLB_B64__', fs.readFileSync(path.join(__dirname, 'src/main-gate-detail.glb')).toString('base64'))
const script = esbuild.buildSync({
  stdin: { contents: source, resolveDir: __dirname },
  bundle: true,
  minify: true,
  write: false,
  target: 'es2020',
  legalComments: 'none',
  charset: 'utf8'
}).outputFiles[0].text
// Include the loading image so game/campus.html can be moved and played offline.
const cover = fs.readFileSync(path.join(__dirname, 'src/baiquan-campus.webp')).toString('base64')
const template = read('src/index.html').replace('url(baiquan-campus.webp)', 'url(data:image/webp;base64,' + cover + ')')
const marker = '/*APP*/'
if (template.split(marker).length !== 2) throw Error('Expected one script insertion point')
const html = template.replace(marker, () =>
  '/*\n' + read('THREE-LICENSE.txt') + '*/\n' + script.replace(/<\/script/gi, '<\\/script')
)
const output = 'game/campus.html'
if (process.argv.includes('--check')) {
  if (read(output) !== html) {
    console.error('The offline HTML differs from the build. Run npm run build.')
    process.exitCode = 1
  } else {
    console.log('Verified ' + output + ' against the source files.')
  }
} else {
  fs.mkdirSync(path.join(__dirname, 'game'), { recursive: true })
  fs.writeFileSync(path.join(__dirname, output), html)
  console.log('Built ' + output)
}
