# 开放课程 · YoDX 公开来源示例

一个使用 [YoDX Plugin SDK](https://github.com/Song367/yodx-plugin-sdk) 的独立来源插件。两节听觉小课、两页 JSON 和两个原创合成音频都放在这个仓库。无需平台账号或模型密钥。

## 安装与体验

1. 在支持 Plugin API 1 的 YoDX 中，打开 **插件 → 从 GitHub 安装**，输入 `https://github.com/Song367/yodx-open-courses`。通过独立渠道向发布者核对 SHA-256 公钥指纹。预览权限，确认安装。
2. 在 **开放课程** 中预览第一页。确认后会保存第一课，并从本站下载对应的 WAV 文件。也可先在 **添加 → 网址** 中粘贴下方的单课链接，确认只导入这一课。
3. 预览下一页。第二页故意重复第一课，便于核对去重。重复项会跳过。打开资料查看正文、播放声音或访问原始 JSON。中断后回到插件管理页可继续下载。
4. 停用或卸载会保留已导入的资料和本地声音。删除资料后，再次导入会创建新记录。导入不会启动 AI 分析。

单课链接

```text
https://raw.githubusercontent.com/Song367/yodx-open-courses/main/courses/pitch.json
https://raw.githubusercontent.com/Song367/yodx-open-courses/main/courses/level.json
```

## 自己开发来源

使用 Node.js 22 或更高版本、Git 和 npm。在源码目录运行 `npm install` 后执行 `npm run dev -- --once` 和 `npm test`。仅编辑 plugin.json 就能调整字段和地址。运行 `npm run generate` 可根据目录及声音定义重新生成样例。发布到自己的仓库前，修改 id、publisher、scope、mediaScope 和 start，重新生成并检查公开地址。按 SDK 的发布说明用自己的密钥签名。

本插件只读取声明的公开路径。课程和音频为本项目创作。许可为 Apache-2.0。
