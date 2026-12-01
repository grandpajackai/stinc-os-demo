(function(){
  var slides=[].slice.call(document.querySelectorAll('.slide')),n=slides.length,i=0,pos=document.getElementById('pos');
  function fit(){var s=Math.min(window.innerWidth/1920,(window.innerHeight-56)/1080);document.documentElement.style.setProperty('--k',s);}
  function go(k,push){i=Math.max(0,Math.min(n-1,k));slides.forEach(function(s,j){s.classList.toggle('on',j===i);s.setAttribute('aria-hidden',j!==i)});pos.textContent=(i+1)+' / '+n;if(push!==false)history.replaceState(null,'','#'+(i+1));}
  document.getElementById('prev').onclick=function(){go(i-1)};document.getElementById('next').onclick=function(){go(i+1)};
  document.addEventListener('keydown',function(e){if(e.target.closest&&e.target.closest('a,button')&&(e.key===' '||e.key==='Enter'))return;
    if(['ArrowRight','PageDown',' '].indexOf(e.key)>-1){e.preventDefault();go(i+1)}else if(['ArrowLeft','PageUp'].indexOf(e.key)>-1){e.preventDefault();go(i-1)}else if(e.key==='Home')go(0);else if(e.key==='End')go(n-1);});
  var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  document.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(i+(d<0?1:-1));tx=null},{passive:true});
  window.addEventListener('resize',fit);fit();var h=parseInt(location.hash.slice(1),10);go(isNaN(h)?0:h-1,false);
})();
