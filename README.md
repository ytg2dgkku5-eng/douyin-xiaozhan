# 新春套福羊 · 三十一羊如意喜结版

等福羊跑到画面中央附近，点击或按空格抛绳。套中后连续点击或按空格拉紧绳索，收集 31 种福羊，点亮图鉴。

## 本地试玩

下载并解压仓库，在项目根目录使用 Python 3 和 Pillow 构建。

```sh
python -m pip install Pillow
python build.py
```

在浏览器中打开生成的 `新春套福羊-三十一羊如意喜结试玩版.html`。这个文件内嵌图片和音频，可单独离线运行。

## 抖音小站

`web/` 是小站项目目录，使用平台提供的详情页入口。信息流与详情页依赖宿主环境，本地直接试玩请使用上面的离线版。

- `src/` 与 `new-epics.js` 包含玩法、图鉴、特效与音频逻辑。
- `epics/` 和 `templates/` 存放角色配置及离线页面模板。
- `web/assets/` 包含 43 个图片和音频文件，资源映射见 `assets.json` 和 `build.py`。
- `bridge/input.js` 处理平台输入。`web/host.js` 和 `web/save.js` 处理场景切换与存档。

构建时会重新生成 `web/stars.js`、`web/rare.js` 和 `web/album.js`。修改玩法后，请重新构建再测试。

## 测试

构建完成后，在项目根目录用 Node.js 运行捕获、回放和出场规则测试。

```sh
node test.cjs
node spawn-test.cjs
```
