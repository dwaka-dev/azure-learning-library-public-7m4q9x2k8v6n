// 全回共通。通常の一覧検索・ページ送り・保存位置とは別に検索結果を管理。
'use strict';
(()=>{
 const input=document.getElementById('pageKeyword'),form=document.getElementById('pageSearchForm'),status=document.getElementById('pageSearchStatus'),previous=document.getElementById('previousSearchResult'),next=document.getElementById('nextSearchResult');
 const normalize=s=>String(s).normalize('NFKC').toLocaleLowerCase('ja-JP').replace(/[\s\-‐‑–—_・/＆&]+/g,'');
 let results=[],resultIndex=-1,submitted='';
 function message(brief,detail=brief){status.textContent=brief;status.title=detail;status.setAttribute('aria-label',detail);}
 const pageKeywords=window.PAGE_KEYWORD_INDEX?.lessons?.[D.lessonId]||[];
 const inherited=new URLSearchParams(location.hash.slice(1)).get('keyword');
 if(inherited){input.value=inherited.slice(0,300);message('検索待ち','目次のキーワードを引き継ぎました。「検索」でページを表示します。');}
 function navigation(){previous.hidden=results.length<=1;next.hidden=results.length<=1;previous.disabled=resultIndex<=0;next.disabled=resultIndex<0||resultIndex>=results.length-1;}
 function displayResult(index){
  if(index<0||index>=results.length)return;
  resultIndex=index;const r=results[index];
  // 左一覧のフィルタを解除し、検索先が一覧内でも見える状態にする。
  manual=false;switchKind(r.kind);go(r.page);
  message((index+1)+'／'+results.length+'件',(r.kind==='main'?'講義':'補足')+' p.'+(r.page+1)+'：'+D.titles[r.kind][r.page]+'（'+r.reason+'）');navigation();
 }
 form.onsubmit=e=>{
  e.preventDefault();const query=input.value.trim();submitted=query;results=[];resultIndex=-1;
  const tokens=query.normalize('NFKC').split(/\s+/u).map(normalize).filter(Boolean);
  if(!tokens.length){message('入力してください','検索キーワードを入力してください。');navigation();return;}
  for(const type of ['main','extra'])D.titles[type].forEach((title,page)=>{
   const aliases=pageKeywords.filter(x=>x.kind===type&&Number.isInteger(x.page)&&x.page===page+1).flatMap(x=>x.keywords||[]);
   const titleText=normalize(title),terms=[titleText,...aliases.map(normalize)];
   if(tokens.every(t=>terms.some(s=>s.includes(t))))results.push({kind:type,page,reason:tokens.every(t=>titleText.includes(t))?'タイトル一致':(pageKeywords.some(x=>x.kind===type&&x.page===page+1&&Object.entries(x.termEvidence||{}).some(([term,ev])=>tokens.some(t=>normalize(term).includes(t))&&ev.some(e=>e.referenceOnly)))?'参考ページ・登録語一致':'登録語一致')});
  });
  if(!results.length){
   const pending=(window.PAGE_KEYWORD_INDEX?.unmapped||[]).some(x=>x.lessonId===D.lessonId&&tokens.every(t=>normalize(x.keyword).includes(t)));
   if(pending)message('ページ未対応','関連キーワードには登録されていますが、対応する資料ページは未設定です。別の用語で検索するか、資料一覧をご確認ください。');
   else message('一致0件','タイトル・ページに紐づけ済みの登録語に一致しません。別の用語をお試しください。');
   navigation();return;
  }
  displayResult(0);
 };
 input.oninput=()=>{if(input.value.trim()!==submitted){results=[];resultIndex=-1;navigation();message('検索待ち','「検索」を押すと講義・補足のタイトルと紐づけ済み登録語からページを表示します。');}};
 previous.onclick=()=>displayResult(resultIndex-1);next.onclick=()=>displayResult(resultIndex+1);navigation();
})();
