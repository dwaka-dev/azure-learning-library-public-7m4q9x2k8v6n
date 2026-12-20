// 第8回の試行。通常の一覧検索・ページ送り・保存位置とは別に検索結果を管理。
'use strict';
(()=>{
 const input=document.getElementById('pageKeyword'),form=document.getElementById('pageSearchForm'),status=document.getElementById('pageSearchStatus'),previous=document.getElementById('previousSearchResult'),next=document.getElementById('nextSearchResult');
 const normalize=s=>String(s).normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/[\s\-‐‑–—_・/＆&]+/g,'');
 let results=[],resultIndex=-1,submitted='';
 function message(brief,detail=brief){status.textContent=brief;status.title=detail;status.setAttribute('aria-label',detail);}
 const inherited=new URLSearchParams(location.hash.slice(1)).get('keyword');
 if(inherited){input.value=inherited.slice(0,300);message('検索待ち','目次のキーワードを引き継ぎました。「検索」でページを表示します。');}
 function navigation(){previous.hidden=results.length<=1;next.hidden=results.length<=1;previous.disabled=resultIndex<=0;next.disabled=resultIndex<0||resultIndex>=results.length-1;}
 function displayResult(index){
  if(index<0||index>=results.length)return;
  resultIndex=index;const r=results[index];
  // 左一覧のフィルタを解除し、検索先が一覧内でも見える状態にする。
  manual=false;switchKind(r.kind);go(r.page);
  message((index+1)+'／'+results.length+'件',(r.kind==='main'?'講義':'補足')+' p.'+(r.page+1)+'：'+D.titles[r.kind][r.page]+'（タイトル一致）');navigation();
 }
 form.onsubmit=e=>{
  e.preventDefault();const query=input.value.trim();submitted=query;results=[];resultIndex=-1;
  const tokens=query.normalize('NFKC').split(/\s+/u).map(normalize).filter(Boolean);
  if(!tokens.length){message('入力してください','検索キーワードを入力してください。');navigation();return;}
  for(const type of ['main','extra'])D.titles[type].forEach((title,page)=>{if(tokens.every(t=>normalize(title).includes(t)))results.push({kind:type,page});});
  if(!results.length){message('一致0件','一致するタイトルはありません。別の用語・略称をお試しください。');navigation();return;}
  displayResult(0);
 };
 input.oninput=()=>{if(input.value.trim()!==submitted){results=[];resultIndex=-1;navigation();message('検索待ち','「検索」を押すと講義・補足の一致ページを表示します。');}};
 previous.onclick=()=>displayResult(resultIndex-1);next.onclick=()=>displayResult(resultIndex+1);navigation();
})();
