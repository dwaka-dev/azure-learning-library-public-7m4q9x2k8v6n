'use strict';
(()=>{
 const dialog=document.getElementById('imageZoom'),image=document.getElementById('zoomImage'),title=document.getElementById('zoomTitle'),viewport=dialog.querySelector('.zoom-viewport');let opener;
 const mast=document.querySelector('.mast');
 function sizeHeader(){document.documentElement.style.setProperty('--mast-height',Math.ceil(mast.getBoundingClientRect().height)+'px');}
 new ResizeObserver(sizeHeader).observe(mast);sizeHeader();
 for(const button of document.querySelectorAll('.zoom-open'))button.addEventListener('click',()=>{
  opener=button;const source=button.querySelector('img');image.src=source.getAttribute('src');image.alt=source.alt;title.textContent=source.alt;dialog.showModal();viewport.scrollTop=0;viewport.scrollLeft=0;
 });
 document.getElementById('zoomClose').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{if(opener)opener.focus({preventScroll:true});});
})();
