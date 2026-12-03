# Little Today Support

网站总入口 / Website: [Little Today](https://yuribling123.github.io/little-today-support/)

## English

The standalone support and privacy policy website for Little Today.

- Home: `support/index.html`
- Support: `support/support.html`
- Privacy policy: `support/privacy.html`

The original bilingual English and Chinese content and contact email are preserved. GitHub Actions deploys the `support` directory to GitHub Pages.

In the repository's Settings → Pages, set Source to GitHub Actions. Changes to the `support` directory or deployment workflow pushed to `main` trigger automatic deployment.

Once deployment succeeds, use these URLs:
- Home: https://yuribling123.github.io/little-today-support/
- Support: https://yuribling123.github.io/little-today-support/support.html
- Privacy policy: https://yuribling123.github.io/little-today-support/privacy.html

## 中文

Little Today 的独立技术支持与隐私政策网站。

- 首页：`support/index.html`
- 技术支持：`support/support.html`
- 隐私政策：`support/privacy.html`

保留原有中英双语内容和联系邮箱。GitHub Actions 将 `support` 目录部署到 GitHub Pages。

在仓库 Settings → Pages 中将 Source 设为 GitHub Actions，推送至 main 后自动部署。

部署成功后使用：
- 首页：https://yuribling123.github.io/little-today-support/
- 技术支持：https://yuribling123.github.io/little-today-support/support.html
- 隐私政策：https://yuribling123.github.io/little-today-support/privacy.html

## Design / 页面设计

Both pages share `support/style.css` and locally bundled app illustrations in `support/assets/`. No external fonts or scripts are loaded.

两个页面共用 `support/style.css`，App 原有插画保存在 `support/assets/`，不加载外部字体或脚本。

## Terms of Use / 用户协议

- Page / 页面：`support/terms.html`
- URL: https://yuribling123.github.io/little-today-support/terms.html

The bilingual terms cover lifetime membership, feature and content changes, and one month’s advance in-app notice before ending maintenance or major services, subject to the exceptions stated in the terms.

中英双语协议说明永久会员权益、功能与内容调整，以及停止维护或终止主要服务时提前一个月通过 App 内公告通知的安排及例外。

## Resources & Copyright / 资源与版权说明

- Page: `support/credits.html` (linked from every page footer).
- English by default; shares the existing Chinese/English switch and language preference.
- Commercial-use descriptions and resource names are supplied by the developer; no independent license verification is implied.
