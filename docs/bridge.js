'use strict';
// Safari needs a fresh user gesture after an image or model has been generated.
if (!navigator.serviceWorker?.controller) {
  location.replace('../?setup');
} else {
  window.formaHost = 'iPadOS';
  window.formaSave = (data,name) => {
    const file = new File([data], name, {type:data.type||'application/octet-stream'});
    const url = URL.createObjectURL(file);
    const popup = document.createElement('dialog');
    popup.id='outputSheet';
    const label = document.createElement('h2');
    label.textContent=name;
    popup.append(label);
    const message=document.createElement('p');
    message.textContent='Choose a destination for this file.';
    popup.append(message);
    const photo = file.type==='image/png';
    if(photo) {
      const preview = new Image();
      preview.alt='Preview of exported study';
      preview.src=url;
      popup.append(preview);
    }
    function action(text,handler,tag='button') {
      const btn=document.createElement(tag);
      btn.textContent=text;
      if (handler) btn.onclick=handler;
      popup.append(btn);
      return btn;
    }
    if (name.endsWith('.usdz') && document.createElement('a').relList.supports?.('ar')) {
      const ar=action('',null,'a');
      ar.rel='ar'; ar.href=url;
      const icon=new Image();icon.src='../icon.png';icon.alt='Open in AR';
      ar.append(icon,document.createTextNode('View in AR'));
    }
    if (navigator.canShare?.({files:[file]})) action('Share or Save to Files',async()=>{
      try { await navigator.share({files:[file]}); popup.close(); }
      catch (err) { if (err.name!=='AbortError') message.textContent='Try Download instead.'; }
    });
    if(photo) action('Print',()=>window.print());
    const link=action('Download',null,'a');
    link.href=url;link.download=name;
    action('Done',()=>popup.close());
    popup.onclose=()=>{popup.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);};
    document.body.append(popup);
    popup.showModal();
  };
  document.addEventListener('DOMContentLoaded',()=>{
    const status=document.getElementById('status');
    const guard=setTimeout(()=>{
      if (document.documentElement.dataset.ready || !status) return;
      const recover=document.createElement('a');
      recover.href='../?setup';
      recover.textContent='Check offline library';
      status.after(recover);
    },30000);
    window.addEventListener('pagehide',()=>clearTimeout(guard),{once:true});
  });
}
