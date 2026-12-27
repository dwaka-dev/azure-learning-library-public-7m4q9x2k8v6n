'use strict';
(()=>{
 const pages=window.ORIENTATION_PAGES,$=id=>document.getElementById(id);let current=0;
 for(const [i,p] of pages.entries()){const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+' / '+pages.length+' '+p.part+'：'+p.title;$('pageSelect').append(o);}
 function show(index){if(!Number.isInteger(index)||index<0||index>=pages.length)return;current=index;const p=pages[index];$('slide').src=p.image;$('slide').alt='企画時資料 '+(index+1)+'ページ：'+p.title;$('pageTitle').textContent=p.title;$('caption').textContent='企画時の資料：'+p.part+' ／ PDF '+(index+1)+'ページ（本文は変更していません）';$('note').textContent=p.note;$('pageSelect').value=String(index);$('pageCount').textContent=(index+1)+' / '+pages.length;$('previous').disabled=index===0;$('next').disabled=index===pages.length-1;}
 $('previous').addEventListener('click',()=>show(current-1));$('next').addEventListener('click',()=>show(current+1));$('pageSelect').addEventListener('change',()=>show(Number($('pageSelect').value)));
 $('slide').addEventListener('error',()=>{$('caption').textContent='画像を読み込めません。フォルダ構成を確認するか、原本PDFを開いてください。';});show(0);
})();
