function debounce(func, wait, options = {}) {
  let timeout, result;
  let previous = 0;

  // 默认选项
  const { leading = false, trailing = true, maxWait = null } = options;

  // 取消函数
  function cancel() {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  }

  // 实际执行的函数
  function later(context, args) {
    previous = leading === false ? 0 : Date.now();
    timeout = null;
    result = func.apply(context, args);
  }

  // 防抖函数主体
  function debounced(...args) {
    const now = Date.now();
    const remaining = wait - (now - previous);
    const context = this;

    // 清除之前的定时器
    if (timeout) clearTimeout(timeout);

    // 立即执行的情况
    if (leading && !timeout && (remaining <= 0 || remaining > wait)) {
      result = func.apply(context, args);
      previous = now;
    } 
    // 正常防抖情况
    else if (trailing !== false) {
      // 如果设置了最大等待时间
      timeout = setTimeout(() => later(context, args),
        maxWait ? Math.min(remaining, maxWait) : wait);
    }

    return result;
  }

  // 添加取消方法
  debounced.cancel = cancel;

  return debounced;
}

export default debounce;