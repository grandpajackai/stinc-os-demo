(function(){
  'use strict';
  var d=document;
  // menu
  var mb=d.querySelector('.menu-btn'), nav=d.querySelector('.nav');
  if(mb&&nav){mb.addEventListener('click',function(){var on=nav.classList.toggle('on');mb.setAttribute('aria-expanded',on?'true':'false');mb.textContent=on?'Close':'Menu';});}
  // the one orchestrated motion: the hero tag swings once
  var ht=d.querySelector('.hero-tag');
  if(ht&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){ht.classList.add('swing');}
  // video facade: loads YouTube only when asked and online
  d.querySelectorAll('[data-yt]').forEach(function(b){
    b.addEventListener('click',function(){
      if(b.querySelector('iframe'))return;
      if(!navigator.onLine){var m=d.createElement('p');m.className='yt-msg';m.textContent='You are offline. The video plays here once you are connected.';b.appendChild(m);return;}
      var f=d.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0';
      f.title=b.getAttribute('aria-label')||'Video';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
      b.appendChild(f);
    });
  });
  // spotify facade
  d.querySelectorAll('[data-spotify]').forEach(function(b){
    b.addEventListener('click',function(){
      var box=b.closest('.spot');
      if(!navigator.onLine){b.textContent='Offline. The player loads once you are connected.';return;}
      var f=d.createElement('iframe');f.src='https://open.spotify.com/embed/artist/'+b.getAttribute('data-spotify')+'?theme=0';
      f.title='Ralfy the Plug on Spotify';f.loading='lazy';f.allow='encrypted-media';box.appendChild(f);b.remove();
    });
  });

  // song previews: one audio element, real play and pause state per row
  var au=null, cur=null;
  d.querySelectorAll('[data-player] .pl').forEach(function(b){
    b.addEventListener('click',function(){
      var li=b.closest('li');
      if(cur===li&&au&&!au.paused){au.pause();return;}
      if(!navigator.onLine){li.classList.add('off');b.setAttribute('aria-label','Offline. Previews play once you are connected.');return;}
      if(!au){au=new Audio();au.addEventListener('ended',function(){cur&&cur.classList.remove('on');});au.addEventListener('pause',function(){cur&&cur.classList.remove('on');});au.addEventListener('play',function(){cur&&cur.classList.add('on');});}
      if(cur)cur.classList.remove('on');
      cur=li;au.src=b.getAttribute('data-src');au.play().catch(function(){});
    });
  });
  // clip players: custom poster button, play and pause state
  d.querySelectorAll('.clip .cv').forEach(function(cv){
    var v=cv.querySelector('video'),btn=cv.querySelector('.cplay'),lbl=btn.querySelector('.lbl');
    function sync(){var on=!v.paused&&!v.ended;cv.classList.toggle('playing',on);lbl.textContent=on?'Pause':(v.currentTime>0&&!v.ended?'Resume':'Play');btn.setAttribute('aria-label',(on?'Pause ':'Play ')+(cv.parentNode.querySelector('b')||{}).textContent);}
    btn.addEventListener('click',function(){
      d.querySelectorAll('.clip video').forEach(function(o){if(o!==v)o.pause();});
      if(v.paused||v.ended)v.play();else v.pause();});
    v.addEventListener('click',function(){v.pause();});
    ['play','pause','ended'].forEach(function(ev){v.addEventListener(ev,sync);});
  });
  // local-only forms
  d.querySelectorAll('form[data-local]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      if(!f.reportValidity())return;
      var data={};new FormData(f).forEach(function(v,k){data[k]=v;});
      try{var k='rtp_'+f.getAttribute('data-local');var all=JSON.parse(localStorage.getItem(k)||'[]');all.push(data);localStorage.setItem(k,JSON.stringify(all));}catch(err){}
      var ok=f.querySelector('.form-ok');if(ok){ok.classList.add('on');ok.focus();}
      f.querySelectorAll('input:not([type=checkbox]):not([type=radio]),textarea').forEach(function(i){i.value='';});
    });
  });
  // bag
  var KEY='rtp_bag', bag=d.querySelector('.bag');
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){return [];}}
  function save(b){try{localStorage.setItem(KEY,JSON.stringify(b));}catch(e){}}
  function render(){
    var b=load();d.querySelectorAll('.bag-count').forEach(function(c){c.textContent=b.length;});
    if(!bag)return;var ul=bag.querySelector('ul');ul.innerHTML='';
    if(!b.length){ul.innerHTML='<li style="display:block;color:var(--chrome)">Your bag is empty.</li>';}
    b.forEach(function(it,i){var li=d.createElement('li');li.innerHTML='<img alt="" src="'+it.img+'"><div><b>'+it.title+'</b><br><span style="color:var(--chrome)">Size '+it.size+'</span></div>';
      var rm=d.createElement('button');rm.type='button';rm.textContent='Remove';rm.addEventListener('click',function(){var x=load();save(x.filter(function(_,j){return j!==i}));render();});li.appendChild(rm);ul.appendChild(li);});
    var co=bag.querySelector('[data-checkout]');if(co&&b.length){co.href=b[b.length-1].url;}
  }
  function open(){if(bag){bag.classList.add('on');bag.setAttribute('aria-hidden','false');var x=bag.querySelector('.x');x&&x.focus();}}
  function close(){if(bag){bag.classList.remove('on');bag.setAttribute('aria-hidden','true');}}
  d.querySelectorAll('.bag-btn').forEach(function(b){b.addEventListener('click',open);});
  if(bag){bag.querySelector('.x').addEventListener('click',close);d.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}
  var add=d.querySelector('form.add');
  if(add){add.addEventListener('submit',function(e){e.preventDefault();var s=add.querySelector('input[name=size]:checked');
    var msg=add.querySelector('.need-size');if(!s){msg.hidden=false;return;}msg.hidden=true;
    var b=load();b.push({title:add.dataset.title,size:s.value,img:add.dataset.img,url:add.dataset.url});save(b);render();open();});}
  render();
})();
