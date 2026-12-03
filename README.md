# Little Today Support

## English

The standalone support and privacy policy website for Little Today.

- Support: `support/index.html`
- Privacy policy: `support/privacy.html`

The original bilingual English and Chinese content and contact email are preserved. GitHub Actions deploys the `support` directory to GitHub Pages.

In the repository's Settings → Pages, set Source to GitHub Actions. Changes to the `support` directory or deployment workflow pushed to `main` trigger automatic deployment.

Once deployment succeeds, use these URLs:
- Support: https://yuribling123.github.io/little-today-support/
- Privacy policy: https://yuribling123.github.io/little-today-support/privacy.html

## 中文

Little Today 的独立技术支持与隐私政策网站。

- 技术支持：`support/index.html`
- 隐私政策：`support/privacy.html`

保留原有中英双语内容和联系邮箱。GitHub Actions 将 `support` 目录部署到 GitHub Pages。

在仓库 Settings → Pages 中将 Source 设为 GitHub Actions，推送至 main 后自动部署。

部署成功后使用：
- 技术支持：https://yuribling123.github.io/little-today-support/
- 隐私政策：https://yuribling123.github.io/little-today-support/privacy.html

## Design / 页面设计

Both pages share `support/style.css` and locally bundled app illustrations in `support/assets/`. No external fonts or scripts are loaded.

两个页面共用 `support/style.css`，App 原有插画保存在 `support/assets/`，不加载外部字体或脚本。
