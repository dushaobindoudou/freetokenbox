// 联盟营销（affiliate）配置
// ---------------------------------------------------------------
// 使用方法：注册对应平台账号后，把推广 ID/链接填进下方字段，重新部署即可生效，
// 无需改动其他代码。所有字段默认空 = 不启用任何联盟改写（站点外链保持纯 UTM）。
// 合规要求：启用任一联盟后，站内会自动在页脚显示联盟披露声明。
//
// 注册入口：
//   - Amazon Associates: https://affiliate-program.amazon.com
//   - CJ (Commission Junction): https://www.cj.com
//   - ShareASale: https://www.shareasale.com
//   - OpenRouter 返佣: https://openrouter.ai/settings (Referral)
// ---------------------------------------------------------------
export const AFFILIATE = {
  // 1) 通用按域名整体替换（CJ / ShareASale / Impact / 独立联盟商家推广链接）
  //    格式：'目标域名' -> '推广链接'
  //    高佣优先推荐：
  //      - 'shopify.com': Shopify Partner 联盟（最高 $150/单）
  //      - 'digitalocean.com': DigitalOcean 联盟（$25–$200/单）
  //      - 'vultr.com': Vultr 开发者云返佣（最高 $100/单）
  //      - 'runpod.io': RunPod GPU 云算力返佣（适合本地开源大模型/租卡用户）
  //      - 'siliconflow.cn': 硅基流动邀请返佣链接
  rewrite: {},

  // 2) Amazon Associates 跟踪 ID（形如 'xxx-20'）
  //    AdSense 首次审核期间建议留空，避免被判定为薄内容联盟导流站；过审后可恢复为 'freetokenbox-20'。
  amazonTag: '',

  // 3) OpenRouter 官方返佣代码（形如 '你的ref代码'）
  //    启用后，站内 openrouter.ai 外链会自动追加 ?ref=你的代码
  openrouterRef: '',
}

// 是否已启用任一联盟（用于页脚披露声明）
export function affiliateActive() {
  return !!(
    (AFFILIATE.rewrite && Object.keys(AFFILIATE.rewrite).length) ||
    AFFILIATE.amazonTag ||
    AFFILIATE.openrouterRef
  )
}
