(() => {
  const toggle = document.querySelector('.language-toggle');
  let language = 'zh';
  try { language = localStorage.getItem('little-today-language') === 'en' ? 'en' : 'zh'; } catch {}
  function apply(next) {
    language = next;
    document.documentElement.lang = next === 'zh' ? 'zh-Hans' : 'en';
    document.querySelectorAll('[data-language]').forEach(element => {
      element.hidden = element.dataset.language !== next;
    });
    document.querySelectorAll('[data-en]').forEach(element => {
      element.textContent = element.dataset[next];
    });
    toggle.textContent = next === 'en' ? '简体中文' : 'English';
    toggle.setAttribute('aria-label', next === 'en' ? 'Switch to Chinese' : '切换为英文');
    const titles = { 'credits.html': ['Resources & Copyright', '资源与版权说明'], 'support.html': ['Support', '支持'], 'privacy.html': ['Privacy Policy', '隐私政策'], 'terms.html': ['Terms of Use', '用户协议'] };
    const title = titles[location.pathname.split('/').pop()] || ['Home', '首页'];
    document.title = `${title[next === 'zh' ? 1 : 0]} · Little Today`;
    try { localStorage.setItem('little-today-language', next); } catch {}
  }
  function followHash() {
    const hash = location.hash.slice(1);
    if (/^(chinese|zh-)/.test(hash)) apply('zh');
    else if (/^(english|en-)/.test(hash)) apply('en');
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView();
  }
  toggle.addEventListener('click', () => {
    apply(language === 'en' ? 'zh' : 'en');
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });
  apply(language);
  followHash();
  window.addEventListener('hashchange', followHash);
})();
