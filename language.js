const languageSwitch = document.querySelector('#language-switch');
const navigation = document.querySelector('.nav');
const portrait = document.querySelector('.portrait');
const researchImage = document.querySelector('.research-illustration img');
const translations = document.querySelectorAll('[data-lang]');

function renderLanguage() {
  const url = new URL(window.location.href);
  const chinese = url.searchParams.get('lang') === 'zh-CN';
  const currentLanguage = chinese ? 'zh-CN' : 'en';
  const nextLanguage = chinese ? 'en' : 'zh-CN';

  document.documentElement.lang = currentLanguage;
  document.title = chinese ? '黄俊杰 | Junjie Huang' : 'Junjie Huang | 黄俊杰';
  navigation.setAttribute('aria-label', chinese ? '主导航' : 'Main navigation');
  portrait.alt = chinese ? '黄俊杰的头像' : 'Portrait of Junjie Huang';
  researchImage.alt = chinese
    ? '人工智能加速可持续发展：农业病害识别、城市水文模拟与医学影像分析'
    : 'Accelerating sustainable development with AI in agriculture, hydrology, and medicine';

  for (const translation of translations) {
    translation.hidden = translation.dataset.lang !== currentLanguage;
  }

  url.searchParams.set('lang', nextLanguage);
  languageSwitch.href = url.href;
  languageSwitch.lang = nextLanguage;
  languageSwitch.textContent = chinese ? 'English' : '中文';
  languageSwitch.hidden = false;
}

languageSwitch.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const url = new URL(window.location.href);
  url.searchParams.set('lang', languageSwitch.lang);
  try {
    window.history.pushState(null, '', url);
  } catch {
    return;
  }
  event.preventDefault();
  renderLanguage();
});

window.addEventListener('popstate', renderLanguage);
renderLanguage();
