'use strict';
const C=window.COURSE_CATALOG;const $=id=>document.getElementById(id);let onlyReady=false;
const narrationCount=C.lessons.filter(l=>l.media?.narration).length;
const radioCount=C.lessons.filter(l=>l.media?.radio).length;
const videoCount=C.lessons.filter(l=>l.media?.video).length;
if($('audioAvailability'))$('audioAvailability').textContent='読み上げ'+narrationCount+'回／ラジオ'+radioCount+'回';
if($('videoAvailability'))$('videoAvailability').textContent=videoCount+'回収録済み';
const registeredKeywordCount=C.lessons.reduce((sum,l)=>sum+(l.searchIndex?.keywords?.length||0),0);
const searchLabel='関連キーワードで探す（登録'+registeredKeywordCount.toLocaleString('ja-JP')+'項目）';
$('search').placeholder=searchLabel;$('search').setAttribute('aria-label',searchLabel);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function entry(l){return l.ready&&/^lessons\//.test(l.entry)&&!l.entry.includes('..')?l.entry:null;}
function normalizeSearch(text){return String(text).normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/[\s\-‐‑–—_・/＆&]+/g,'');}
function searchTokens(value){return value.normalize('NFKC').trim().split(/\s+/u).filter(Boolean).map(normalizeSearch).filter(Boolean);}
function searchableTerms(l){const mapped=(window.PAGE_KEYWORD_INDEX?.lessons?.[l.id]||[]).flatMap(p=>p.keywords||[]);return ['第'+l.number+'回','第'+String(l.number).padStart(2,'0')+'回',l.title,...(l.searchIndex?.keywords||[]),...mapped];}
function matchesSearch(l,tokens){const terms=searchableTerms(l).map(normalizeSearch);return tokens.every(t=>terms.some(s=>s.includes(t)));}
function render(){const tokens=searchTokens($('search').value);const rows=C.lessons.filter(l=>(!onlyReady||l.ready)&&matchesSearch(l,tokens));$('resultCount').textContent=rows.length+'件 / '+C.lessons.length+'テーマ';$('cards').replaceChildren();for(const l of rows){const card=el('article','card'+(l.ready?' ready':''));card.dataset.lessonId=l.id;const top=el('div','card-top');top.append(el('span','lesson-no','第'+String(l.number).padStart(2,'0')+'回'),el('span','badge',l.ready?'閲覧可能':'閲覧ページ未制作'));card.append(top,el('h3',null,l.title));if(tokens.length){const matched=[...new Set([...(l.searchIndex?.keywords||[]),...(window.PAGE_KEYWORD_INDEX?.lessons?.[l.id]||[]).flatMap(p=>p.keywords||[])])].filter(k=>tokens.some(t=>normalizeSearch(k).includes(t)));if(matched.length){card.append(el('p','keyword-matches','関連キーワード：'+matched.slice(0,3).join('、')+(matched.length>3?' ほか':'')));}}if(l.ready){const n=l.counts;card.append(el('p',null,'講義 '+n.lecture+'ページ ／ 補足 '+n.supplement+'ページ\n音声 '+n.audio+'種類 ／ 動画 '+n.video+'本'));const a=el('a','open','教材を開く →');a.href=entry(l);card.append(a);}else{card.append(el('span','notready','この回の閲覧ページは、まだ収録していません。'));}$('cards').append(card);}if(!rows.length)$('cards').append(el('p','empty','関連する教材が見つかりません。別の用語・略称でお試しください。'));$('all').setAttribute('aria-pressed',!onlyReady);$('ready').setAttribute('aria-pressed',onlyReady);}

$('search').oninput=render;$('all').onclick=()=>{onlyReady=false;render();};$('ready').onclick=()=>{onlyReady=true;render();};render();

// カードと同じ教材設定からメニューを生成。未制作の回にはリンクを付けない。
const menu=$('lessonMenu');const toggle=$('menuToggle');
function buildMenu(){const nav=$('menuLessons');nav.replaceChildren();const groups=[['閲覧できる教材',C.lessons.filter(l=>l.ready)],['閲覧ページ未制作',C.lessons.filter(l=>!l.ready)]];for(const [title,rows] of groups){if(!rows.length)continue;nav.append(el('h3','menu-group-title',title));for(const l of rows){const link=entry(l);const row=el(link?'a':'div','menu-row '+(link?'available':'pending'));if(link)row.href=link;else row.setAttribute('aria-disabled','true');row.dataset.lessonId=l.id;row.append(el('span','menu-number',String(l.number).padStart(2,'0')));const text=el('span','menu-text');text.append(el('strong',null,l.title),el('small',null,link?'教材を開く':'閲覧ページ未制作'));row.append(text);if(link)row.append(el('span','menu-arrow','→'));nav.append(row);}}$('menuSummary').textContent='閲覧可能 '+C.lessons.filter(l=>l.ready).length+'回 ／ 全'+C.lessons.length+'テーマ';}
toggle.onclick=()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');document.body.classList.add('menu-is-open');};
$('menuClose').onclick=()=>menu.close();
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-is-open');toggle.focus({preventScroll:true});});
menu.addEventListener('click',e=>{if(e.target!==menu)return;const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();});
const mast=document.querySelector('.mast');const updateMast=()=>mast.classList.toggle('is-scrolled',window.scrollY>8);window.addEventListener('scroll',updateMast,{passive:true});updateMast();new ResizeObserver(()=>document.documentElement.style.setProperty('--mast-height',mast.offsetHeight+'px')).observe(mast);buildMenu();
menu.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const items=[...menu.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')];const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});
// 全15回で目次の検索語を引き継ぐ。画面の回次検索は維持する。
function inheritSearchKeyword(event){
 const link=event.target.closest?.('a[href]');if(!link)return;
 const url=new URL(link.href,document.baseURI);
 const target=C.lessons.find(l=>{if(!l.ready)return false;const expected=new URL(l.entry,document.baseURI);return url.protocol===expected.protocol&&url.host===expected.host&&url.pathname===expected.pathname;});
 if(!target)return;
 const params=new URLSearchParams(url.hash.slice(1)),keyword=$('search').value.trim().slice(0,300);
 if(keyword)params.set('keyword',keyword);else params.delete('keyword');
 url.hash=params.toString();link.href=url.href;
}
document.addEventListener('click',inheritSearchKeyword,true);
document.addEventListener('auxclick',inheritSearchKeyword,true);
