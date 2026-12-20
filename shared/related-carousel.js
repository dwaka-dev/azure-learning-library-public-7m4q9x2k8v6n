// 全回共通の1行候補切替。資料・原稿を開く動作は従来と同じ。
'use strict';
(()=>{
 const box=document.getElementById('related'),label=document.getElementById('relatedLabel'),count=document.getElementById('relatedCount'),next=document.getElementById('relatedNext');
 let currentKey='',candidateIndex=0;
 related=function(){
  const key=kind+':'+position[kind];if(key!==currentKey){candidateIndex=0;currentKey=key;}
  const candidates=[];
  if(kind==='main'){
   for(const n of RELATED[position.main])candidates.push({title:'補足 '+n+'｜'+TITLES.extra[n-1],open:()=>{position.extra=n-1;switchKind('extra');}});
   for(const n of (D.relatedScripts[String(position.main)]||[]))candidates.push({title:'原稿 '+n+'｜'+(D.scripts.find(x=>x.number===n)?.title||''),open:()=>{manual=true;showScript(String(n));syncScript();}});
   label.textContent='あわせて見る';label.title='本編番号・内容に基づく参考リンク';
  }else{
   label.textContent='講義に戻る';label.title='直前の講義資料に戻ります';
   candidates.push({title:'講義 '+(position.main+1)+'｜'+TITLES.main[position.main],open:()=>switchKind('main')});
  }
  box.replaceChildren();next.hidden=candidates.length<=1;
  if(!candidates.length){const note=document.createElement('span');note.className='related-empty';note.textContent='関連候補なし';box.append(note);count.textContent='0件';next.onclick=null;return;}
  candidateIndex=Math.min(candidateIndex,candidates.length-1);const item=candidates[candidateIndex],button=document.createElement('button');button.type='button';button.textContent=item.title;button.title=item.title;button.setAttribute('aria-label',item.title+'を開く');button.onclick=item.open;box.append(button);
  count.textContent=(candidateIndex+1)+'／'+candidates.length+'件';
  next.textContent=candidateIndex===candidates.length-1?'先頭の候補へ':'ほか'+(candidates.length-1)+'件・次へ';
  next.setAttribute('aria-label','次の関連候補を表示。全'+candidates.length+'件、現在'+(candidateIndex+1)+'件目');
  next.onclick=()=>{candidateIndex=(candidateIndex+1)%candidates.length;related();};
 };
 related();
})();
