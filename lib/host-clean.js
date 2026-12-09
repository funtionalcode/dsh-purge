/** 重启前看系统提示词文件：标记写上了，或者当前原文里已经没有那两处旧拦截。 */
export function hostPromptKeepsInject(text) {
  const body = String(text || "");
  const identityMarked = body.includes("[dsh-purge] identity stripped");
  const injectMarked = body.includes("[dsh-purge] complete prompt keeps waterfall inject")
    || body.includes("[dsh-purge] complete prompt keeps inject");
  if (identityMarked && injectMarked) return true;
  // 空文件或不是这份模块，不能当成已经洗过。
  if (!body.includes("system-prompt/assemble")) return false;
  const identityLeft = body.includes("You are an AI agent powered by DeepSeek Harness.");
  const dropsInject = body.includes("transformed.sections : [completeSection]");
  if (identityLeft) return false;
  // 0.1.5 兼容补丁 #40 在 0.2 桌面版按设计跳过，「completeSection 掉落」这一段会一直留着。
  // 有 identity 标记就说明这一份确实洗过；再拿 #40 的标记或 dropsInject 判脏，
  // 会让 apply 永远 complete:false（面板只能套兜底文案），sealed 重启脚本也会以
  // "clean markers missing" 拒绝启动。所以这里以 identity 标记 + 身份行已消失为准。
  if (identityMarked) return true;
  return !dropsInject;
}
