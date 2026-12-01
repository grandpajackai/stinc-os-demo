(function(){
  var KEY='ralfy-bv2-walkthrough', st={};
  try{st=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){st={}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){} tally();}
  var choices=[].slice.call(document.querySelectorAll('.choice'));
  choices.forEach(function(f){var k=f.dataset.key;
    [].slice.call(f.querySelectorAll('input[type=radio]')).forEach(function(r){
      if(st[k]===r.value){r.checked=true}
      r.addEventListener('change',function(){st[k]=r.value;save()});});});
  [].slice.call(document.querySelectorAll('[data-note]')).forEach(function(t){var k='note:'+t.dataset.note;
    if(st[k])t.value=st[k]; t.addEventListener('input',function(){st[k]=t.value;save()});});
  function tally(){var n=choices.filter(function(f){return st[f.dataset.key]}).length;document.getElementById('done').textContent=n;
    [].slice.call(document.querySelectorAll('.steps a')).forEach(function(a){var k=a.getAttribute('href').slice(1);a.classList.toggle('ok',!!st[k]||!!st['note:'+k])});}
  function text(){var out=['Ralfy the Plug brand system: walkthrough picks','Exported '+new Date().toLocaleString(),''];
    [].slice.call(document.querySelectorAll('.step[id]')).forEach(function(s){if(s.id==='finish')return;var h=s.querySelector('h2').textContent;var k=s.id;var line=h+': ';
      if(st[k]){var lab=s.querySelector('input[value="'+st[k]+'"]').closest('.opt').querySelector('.ol').textContent;line+=lab}else if(s.querySelector('.choice')){line+='no pick'}else{line+='seen'}
      out.push(line); if(st['note:'+k])out.push('  Note: '+st['note:'+k].replace(/\n/g,' '));});
    return out.join('\n')+'\n';}
  function msg(t){var m=document.getElementById('msg');m.textContent=t;setTimeout(function(){m.textContent=''},4000)}
  function exp(){var blob=new Blob([text()],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ralfy-brand-picks.txt';document.body.appendChild(a);a.click();a.remove();msg('Saved ralfy-brand-picks.txt');}
  document.getElementById('export').addEventListener('click',exp);
  [].slice.call(document.querySelectorAll('[data-export]')).forEach(function(b){b.addEventListener('click',exp)});
  document.getElementById('copy').addEventListener('click',function(){var t=text();if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){msg('Copied')},function(){msg('Copy blocked. Use Export.')})}else{msg('Copy not available. Use Export.')}});
  tally();
})();
