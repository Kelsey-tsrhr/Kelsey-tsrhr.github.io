const translations: Record<string,string> = {Home:'首页','Research & Projects':'研究与项目',Research:'研究',Blog:'博客',Projects:'项目','About Me':'关于我',Email:'邮箱',LinkedIn:'领英',Rednote:'小红书',Bilibili:'哔哩哔哩',WeChat:'微信',Phone:'电话',Hide:'点击收起',Categories:'分类',Tags:'标签','Project tags':'项目标签','All projects':'全部项目','PERSONAL HOMEPAGE':'个人主页','THINGS I BUILD':'动手实践','Play cover':'播放封面','All notes':'全部笔记','Archive →':'归档 →',Education:'教育背景','Internship Experience':'实习经历','Research Experience':'研究经历','Competition & Awards':'竞赛与奖项','Technical Skills':'技术能力'};
function sync(){
 const lang=localStorage.getItem('homepage-language')||'en'; document.documentElement.lang=lang==='zh'?'zh-CN':'en';
 document.querySelectorAll<HTMLElement>('[data-label]').forEach(el=>{const key=el.dataset.label!; const text=lang==='zh'?(el.dataset.zh||translations[key]||key):key;if(el.textContent!==text)el.textContent=text;});
 document.querySelectorAll<HTMLElement>('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===lang)));
 document.querySelectorAll<HTMLAnchorElement>('#navbar a[aria-label],#nav-menu-panel a').forEach(el=>{const key=el.dataset.navLabel||el.getAttribute('aria-label')||el.textContent?.trim()||'';if(!translations[key])return;el.dataset.navLabel=key;const text=lang==='zh'?translations[key]:key;const child=el.querySelector('div');if(child&&child.textContent?.trim()!==text)child.textContent=text;el.toggleAttribute('aria-current',el.pathname===location.pathname);if(el.pathname===location.pathname)el.setAttribute('aria-current','page');});
}
document.addEventListener('click',e=>{
 const el=e.target as Element;
 const language=el.closest<HTMLElement>('[data-language]');if(language){localStorage.setItem('homepage-language',language.dataset.language!);sync();}
 const dialog=document.querySelector<HTMLDialogElement>('#profile-wechat-dialog');
 if(el.closest('[data-wechat-open]')){dialog?.showModal();document.querySelector('[data-wechat-open]')?.setAttribute('aria-expanded','true');}
 if(el.closest('[data-wechat-close]')||el===dialog)dialog?.close();
});
document.addEventListener('close',e=>{if((e.target as Element).id==='profile-wechat-dialog')document.querySelector('[data-wechat-open]')?.setAttribute('aria-expanded','false');},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('#display-setting')?.classList.add('float-panel-closed');});
new MutationObserver(sync).observe(document.querySelector('main')!,{childList:true,subtree:true});
sync();
