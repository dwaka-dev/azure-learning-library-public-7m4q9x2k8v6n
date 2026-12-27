// Chapter switcher for all 15 lessons. Uses the shared catalog.
'use strict';
(()=>{
 const toggle=document.getElementById('chapterMenuToggle'),dialog=document.getElementById('chapterMenu');
 if(!toggle||!dialog)return;
 const close=document.getElementById('chapterMenuClose'),nav=document.getElementById('chapterMenuLessons');
 const catalog=window.COURSE_CATALOG,root=new URL('../../',document.baseURI),current=window.LESSON_DATA.lessonId;
 function add(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e;}
 function destination(lesson){if(!lesson.ready||!/^lessons\//.test(lesson.entry)||lesson.entry.includes('..')||/[\\:]/.test(lesson.entry))return null;return new URL(lesson.entry,root);}
 function withKeyword(link){const url=new URL(link.href),params=new URLSearchParams(url.hash.slice(1));const keyword=(document.getElementById('pageKeyword')?.value||'').trim().slice(0,300);if(keyword)params.set('keyword',keyword);else params.delete('keyword');url.hash=params.toString();link.href=url.href;}
 function build(){nav.replaceChildren();const intro=add('a','chapter-menu-row','学習を始める前に（オリエンテーション） →');intro.href=new URL('orientation/index.html',root).href;nav.append(intro);for(const lesson of catalog.lessons){const isCurrent=lesson.id===current,url=destination(lesson);const row=add(url&&!isCurrent?'a':'div','chapter-menu-row'+(isCurrent?' current':'')+(!url?' unavailable':''));row.dataset.lessonId=lesson.id;if(url&&!isCurrent){row.href=url.href;withKeyword(row);}if(isCurrent)row.setAttribute('aria-current','page');if(!url)row.setAttribute('aria-disabled','true');row.append(add('span','chapter-menu-number',String(lesson.number).padStart(2,'0')));const text=add('span','chapter-menu-text');text.append(add('strong',null,lesson.title));if(isCurrent)text.append(add('small',null,'閲覧中'));else if(!url)text.append(add('small',null,'閲覧ページ未制作'));row.append(text);if(url&&!isCurrent)row.append(add('span','chapter-menu-arrow','→'));nav.append(row);}document.getElementById('chapterMenuSummary').textContent='全'+catalog.lessons.length+'回 ／ 現在：第'+catalog.lessons.find(l=>l.id===current).number+'回';}
 toggle.addEventListener('click',()=>{build();dialog.showModal();toggle.setAttribute('aria-expanded','true');document.body.classList.add('chapter-menu-open');close.focus();});
 // Keep viewer arrow-key shortcuts from moving the background page while the modal is open.
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 close.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');document.body.classList.remove('chapter-menu-open');toggle.focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
 function inherit(e){const link=e.target.closest?.('a[href]');if(link&&nav.contains(link))withKeyword(link);}
 nav.addEventListener('click',inherit,true);nav.addEventListener('auxclick',inherit,true);
})();
