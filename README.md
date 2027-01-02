# NoAd 去广告插件集合

Loon 去广告插件，总订阅 + 单订阅。作者：少年歌行 pro｜频道：https://t.me/sngxpost

## 总订阅（全部）

- [一键导入 NoAd 总订阅](https://sngxpro3.github.io/NoAd/?p=noad)
- 插件地址：`https://raw.githubusercontent.com/sngxpro3/NoAd/main/noad.lpx`

## 单订阅

### 一汽大众去开屏广告
过滤 `getBoothList` 的 MEB开屏广告位。已存本地开屏图的需删 App 重装一次，插件在位后不再存图。
- [一键导入](https://sngxpro3.github.io/NoAd/?p=fawvw)
- 插件地址：`https://raw.githubusercontent.com/sngxpro3/NoAd/main/fawvw/fawvw-splash.lpx`

### 直播吧去广告
拦截开屏/信息流广告域名并改写广告配置。
- [一键导入](https://sngxpro3.github.io/NoAd/?p=zhibo8)
- 插件地址：`https://raw.githubusercontent.com/sngxpro3/NoAd/main/zhibo8/zhibo8-ad.lpx`

## 参考上游

声明式 Rewrite 写法（reject/jq 精简、依赖拦截器配合）参考可莉插件中心 [hub.kelee.one](https://hub.kelee.one) 与 [luestr/ProxyResource](https://github.com/luestr/ProxyResource) 的插件结构；建议搭配其 HTTPDNS 拦截器与广告平台拦截器使用，域名规则才不被 HTTPDNS 绕开。代码与规则为独立实现。
