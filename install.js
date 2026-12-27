(()=>{
 'use strict';
 const items={"android":{"file":"HalloDeutsch-5.5-Android.apk","sha256":"12da760ecce6f0127a93dc8ef54ef12d4db6d3bb8d956a481cdef3ef500a2e62","bytes":92794993},"apple":{"file":"HalloDeutsch-5.5-Apple.zip","sha256":"7e73a3647cb5abc1f31a01437c61c213b79f645450bb975bfe8d823637b5b2a5","bytes":35087621}},sites={"github":"https://github.com/cantabz/HalloDeutsch-Install","gitee":"https://gitee.com/CUMTZhangZipeng/HalloDeutsch-Install"};
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const read=name=>$('input[name="'+name+'"]:checked').value;
 const choose=(name,id)=>{const item=$('input[name="'+name+'"][value="'+id+'"]');if(item)item.checked=true};
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const cn=/^zh(?:$|[-_](?:CN|Hans|SG))/i.test(navigator.language);
 const params=new URLSearchParams(location.search);
 choose('device',params.get('device')||(ios?'apple':'android'));
 choose('source',params.get('source')||(cn?'gitee':'github'));
 function adjust(){
   const type=read('device'),source=read('source'),v=items[type],apple=type==='apple';
   const url=sites[source]+'/releases/download/v5.5/';
   $('#download').href=url+v.file;
   $('#download').download=v.file;
   $('#downloadName').textContent=apple?'下载苹果网页离线包':'下载安卓 APK';
   $('#size').textContent=(v.bytes/1e6).toFixed(1)+' MB';
   $('#howAndroid').hidden=apple;$('#howApple').hidden=!apple;
   $('#appleStart').href='play/?source='+source;
   $('#fileName').textContent=v.file+' · SHA-256';$('#digest').textContent=v.sha256;
   $('#hashLink').href=url+'SHA256SUMS.txt';
 }
 all('input[type=radio]').forEach(n=>n.addEventListener('change',adjust));
 adjust();
 const packs=$('#packs');
 if(location.hash==='#packs')packs.open=true;
 $('#skipPacks').onclick=()=>{packs.open=true};
 const box=$('#scan');
 $('.qrBtn').onclick=()=>{if(box.showModal)box.showModal();else location.href='install-qr.png'};
 $('#close').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}});
})();
