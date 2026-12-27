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
   const cn=source==='gitee';
   $('#scan img').src=cn?'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhwAAAIcAQMAAACHMOU/AAAABlBMVEUQPUD///9kqrlMAAAClUlEQVR42u2dUW6EMAxErV4g979lbpDuLiSecWj70X605SGEEJt9H0gj2xMnxPj+0QMIECBAgAABAgQIECBAfi0k1tHG43w8f95EPG8ijpHHk/M6B79+eosfOIAA+VuQqZ026s3rp/PaTHB1MNoBcm/tWNAp8WUqSG/OwWgHCNqZclipmo3pcaZtDe0AAfKZdo5SqDzRMWgHCNopJYxmbmfJs6yDOYB6BwjaufTZvjhlMNoBcnPtmI2mzsAsfDSF24xuXiyQu+dsK6as0iZztowy+UfiDhC0kzOtPfIcHnrGSEE1/QsvFsit484qdlJBOjcqdgE5GxAgsflsmZU1iUfqufkV7QAhZ1tTnxlovPbZvWvqHSBoR2scjTUWgIqBQM4GBO2sVK25q9bVTJPkTZM6tAOEuNPrfUSU8idt6jboyQGCdswimHnaqnG0LWeVRVocoR0gd9aOmgDmAxRXrYfOopKzAUE72jOgHW5mIPjCBOodIGgnG9X6h2LZapwg7gBBOytJS5l4r04qS+dJiTtA0M7ee9NGMQSyIBK7AO0AQTvaWpCxZg7Iwmd619Q7QNDOHne02LEJU118jc8GBO1IU4HWMjq5o+HpjDjWL8qLBULc8UlPWb+z97ORswFBOyYT3w7UxBLZt2OLr9EOELSj+36UFtBmc0DUO0DQTtHL6mRTey2DTlmYgHaAEHd8u+la18i6HvYrAALkIu6EfeygrN8pu7QRd4Cgnfppg75tYlCWXeOzAQFyuR+1NrZJK44abu4n8GKBoB3ppt4XxIldYDY12gGCdlw7ITM+GZXC11+jHSDUO7qA1LtxYms/YH4HCNq59tlKDPLJ0GB/NiBAgu8XAwECBAgQIECAAAEC5L9C3gFBsev61oRGQgAAAABJRU5ErkJggg==':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAewAAAHsAQMAAAAq5AwjAAAABlBMVEUQPUD///9kqrlMAAACI0lEQVR42u2dQW7DMAwEiX5A//+lfqA2tSUuaeUUoIWIMYrCcTyXYMMuV5Rr45OjGzg4ODg4ODg4ODj4v+O2jvb7st1Xfm7w34/bRv+yjw5w8L/Hp+bb8JN+i/zS9qX/15UWb0Pz4Idrfil81XZ/S97129A8eC3N3y/lJN+G5sHLaH5szq+yj+bBS/r51b1uTQ5+HryI5i02re9+yG3Aq2g+BZihmR1yku/kkwc/2dv0GUhOb6PlPfkcNA9+fJ0XSS+RX54nxJXJ/6N58MP9vMu7ucNRk6/FH82DH+/nu1uay+esUp+qPXUevIa3SQl8sjR+fdp+NA9+vLeZNTyk9CNkleuvAJoHr+BtpviDq3k3ckZuA15D892ywucIsceYTQaY0Tx4AT9vOaVfiWWKMdE8+Nl+Ppr5ENSnAL+jefA667Au8v7wNjqHZvSw4CXq/GN4fuUz6uqZPQCvM3sQE3gV+fo65E24aB788B42t7Td8j7x5l8QNA9+trcxX3tNbsdkIOE2+czbgNfwNimZTPM2PVzE24DX6GF1tEATGxW/kc+Dl9snFTrZuCyr61NoHvx4P5+ErTX/sSUWzYMX8DbbBVk1M9rk0sOCV/Dz5lu/feeIPOJjY4fQPHgJzbvJ6dK07hen+OTBS9T5EaZu/KHEOoeAtwEv5Od988iQUq/rsHgb8Fq5jcmaVHjuR2N+HryO5vl3FeDg4ODg4ODg4OAH4t+parLeH9PBUwAAAABJRU5ErkJggg==';
   $('#scanTitle').textContent=cn?'Gitee 国内下载':'双端安装页';
   $('#scan p').textContent=cn?'手机扫码打开国内发行页，再选安卓 APK 或苹果网页 ZIP。':'手机扫码打开双端安装页。苹果设备建议使用 Safari。';
   $('#fileName').textContent=v.file+' · SHA-256';$('#digest').textContent=v.sha256;
   $('#hashLink').href=url+'SHA256SUMS.txt';
 }
 all('input[type=radio]').forEach(n=>n.addEventListener('change',adjust));
 adjust();
 const packs=$('#packs');
 if(location.hash==='#packs')packs.open=true;
 $('#skipPacks').onclick=()=>{packs.open=true};
 const box=$('#scan');
 $('.qrBtn').onclick=()=>{if(box.showModal)box.showModal();else location.href=read('source')==='gitee'?sites.gitee+'/releases/tag/v5.5':'install-qr.png'};
 $('#close').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}});
})();
