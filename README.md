# 云游拜泉一中

[直接进入校园](https://actear.github.io/baiquan/) · [原作者 Feiye-Ye 的项目](https://github.com/Feiye-Ye/baiquan-campus) · [离线版](./game/campus.html)

这是 actear 基于 [Feiye-Ye 的四景漫游版 v1.2.0](https://github.com/Feiye-Ye/baiquan-campus/releases/tag/v1.2.0) 做的改版。喜欢这个校园的话，欢迎到[原仓库](https://github.com/Feiye-Ye/baiquan-campus)点个 Star。

手机打开后横过来就能玩。微信窗口保持竖屏时，游戏会自己转成横屏，摇杆、拖动视角和点球瞄准也跟着转。这个版本还调整了教学楼窗户的反光和灯光、操场草坪和跑道、雨雪天的明暗，以及留影时显示的地点。

![游戏里夕阳下的拜泉一中教学楼和操场](./src/baiquan-campus.webp)

从校门走到孔子像，绕着红色跑道走一圈，再去东侧篮球场投篮。切换晴天、雨天、夕阳和雪天，或从天气菜单进入「光影巡游」，看看同一个操场在四种光照下的变化。

| 入口 | 文件 | 使用方式 |
| --- | --- | --- |
| **游戏本地 HTML** | [game/campus.html](./game/campus.html) | 下载这一个文件，用浏览器打开即可离线玩 |
| **源代码** | [src/](./src/) · [构建脚本](./build.cjs) | 查看三维场景、光影、交互和球场挑战的实现，修改后可重新生成游戏 |

## 下载游戏本地 HTML

1. 打开 [campus.html 文件页](./game/campus.html)，点击右上角的下载图标 **Download raw file**。
2. 把下载的 `campus.html` 保存在本地，双击后用支持 WebGL 2 的浏览器打开。建议开启硬件加速并横屏体验。
3. 也可以在仓库首页选择 **Code → Download ZIP**，解压后进入 `game` 文件夹，打开 `campus.html`。

游戏、Three.js、场景和加载封面都在同一个文件里，游玩无需安装 Node.js。博客和资料链接需要联网。手机文件预览器如果打不开，可以直接用[网页版](https://actear.github.io/baiquan/)。

## 怎样逛校园

| 操作 | 按键或入口 |
| --- | --- |
| 行走和环顾 | WASD 移动，Shift 奔跑，拖动画面转向，滚轮调节视野。手机用左下摇杆移动，右下角是跳跃、蹲下和俯瞰 |
| 前往地点 | M 打开地图，选地点直达。点击「自动导览」从校门出发 |
| 空中俯瞰 | F 切换视角，滚轮或 R / V 调高度 |
| 切换天气 | 右上角天气图标选择晴天、雨天、夕阳或雪天 |
| 光影巡游 | 自由漫游时打开天气菜单，选择「光影巡游」。点画面或按空格暂停，按 Esc 退出并恢复原位置和天气 |
| 集章和拍照 | 步行靠近地点后按 E 盖章，B 打开集章册，P 拍照。集齐九枚可保存纪念卡 |
| 球场挑战 | 在足球场、篮球场或体育馆附近按 K 开始。用指针瞄准球门，或等投篮指针进入绿区后按空格出手 |
| 退出当前模式 | Esc |

进度和最佳成绩保存在当前浏览器的本地存储中。隐私模式、清除浏览器数据或移动 HTML 文件都可能影响存档。

## 获取源代码和构建

下载并解压整个仓库，或通过 Git 克隆。使用 Node.js 18 或更高版本，在包含 `package.json` 的仓库根目录运行以下命令。

```sh
npm ci
npm run build
npm run check
```

首次安装依赖需要网络或已有的 npm 缓存。构建会把 [加载封面](./src/baiquan-campus.webp) 和脚本打包进 [game/campus.html](./game/campus.html)。`npm run check` 会重新编译并比对结果，不会写入文件。如果只想核对下载的 HTML 和本仓库源码是否一致，在 `npm ci` 后直接运行 `npm run check`。

[源代码目录](./src/)中的 [index.html](./src/index.html) 是页面模板。请修改模板和下列脚本，再运行构建命令。

| 文件 | 作用 |
| --- | --- |
| [base.js](./src/base.js) | 场景、相机、光源和几何工具 |
| [weather.js](./src/weather.js) · [optics.js](./src/optics.js) | 天空、雨雪、积雪、窗灯、倒影、涟漪和光束 |
| [cinema.js](./src/cinema.js) | 光影巡游的镜头与播放控制 |
| [grounds.js](./src/grounds.js) · [park.js](./src/park.js) | 田径场、球场和凉亭 |
| [walls.js](./src/walls.js) · [side.js](./src/side.js) · [gate.js](./src/gate.js) | 楼群、体育馆、校门和旗台 |
| [statue.js](./src/statue.js) · [town.js](./src/town.js) | 孔子像、树木和周边建筑 |
| [icons.js](./src/icons.js) · [points.js](./src/points.js) · [motion.js](./src/motion.js) | 图标、地图、移动、集章和导览 |
| [game.js](./src/game.js) · [hoops.js](./src/hoops.js) | 点球、投篮和环境音 |
| [app.js](./src/app.js) | 初始化、天气切换、输入和拍照 |

## 还原范围与资料

这是一款非官方校园漫游游戏，仅供游览与回忆。室外景观参考校园实拍和翻修后的照片。东侧体育馆按篮球场旁的灰楼建模。部分建筑的高度、进深、背面、绿化和街景为估算，校徽及孔子像为近似重绘和建模。游戏未开放建筑内部，场景不能用于实地导航。

- 校区轮廓参考 [OpenStreetMap](https://www.openstreetmap.org/way/1232669806)，[© OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，ODbL。
- 楼群、操场与树带的相对位置参考 [Esri World Imagery](https://www.arcgis.com/home/webmap/viewer.html?center=126.0968,47.6093&level=18&basemap=satellite)。
- 校史及建筑变化参考[学校简介](https://www.gx211.cn/school/schoolcontent2485.shtml)、[学校旧照](https://www.gx211.cn/school/school2485.shtml)、[校友图文](https://www.zdushi.com/news/show_2208565.html)与[教学楼建设报道](https://hlj.people.com.cn/n2/2021/0727/c220075-34839303.html)。

仓库不含实拍视频、聊天截图、原始照片、地图瓦片或原声。

## 开源许可

项目代码采用 [MIT 许可证](./LICENSE)。游戏内嵌的 Three.js 0.171.0 保留其[原始 MIT 许可声明](./THREE-LICENSE.txt)。引用资料及学校标识的相关权利归各自权利人所有。

## 声明与许可

- 非官方粉丝作品，仅供校友回忆与个人非商业展示，与拜泉县第一中学无关；场景为近似重建，不可用于实地导航。
- 参考照片只用于建模参考，原始照片、作者用户名/头像/评论截图不随项目或博客发布。
- OpenStreetMap 数据 © OpenStreetMap contributors，ODbL 许可。
- Three.js / esbuild 以 MIT 许可使用。
- 不打包微软雅黑等第三方字体文件。
