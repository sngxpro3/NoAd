// 直播吧去广告：改写广告配置响应，关闭全部广告位
let body = $response.body;
try {
  const obj = JSON.parse(body);
  if (obj && obj.advert_config) {
    const cfg = obj.advert_config;
    cfg.splash_bk = "disable";
    cfg.splash_bk_show_times = 0;
    cfg.splash_bk_duration = 0;
    cfg.splash_bk_duration_ms = 0;
    cfg.inter_bk = "disable";
    if (cfg.cache_pool_config) {
      Object.keys(cfg.cache_pool_config).forEach((k) => {
        if (cfg.cache_pool_config[k]) cfg.cache_pool_config[k].num = 0;
      });
    }
  }
  if (obj && Array.isArray(obj.advert_list)) {
    obj.advert_list.forEach((item) => {
      if (!item) return;
      item.enable = false;
      item.content = [];
      item.api_pre_enable = false;
      item.tt_cache_num = 0;
      item.cache_num = 0;
      item.sdk_cache_num = 0;
      if (Array.isArray(item.toutiao_advert_list)) item.toutiao_advert_list = [];
      if (item.gdt_advert) item.gdt_advert = {};
    });
  }
  body = JSON.stringify(obj);
} catch (e) {}
$done({ body });
