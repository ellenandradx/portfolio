(function(){
  /* ---------- galeria: ampliar imagens ---------- */
  var d=document.getElementById('lb'), im=d.querySelector('img');
  document.querySelectorAll('img.zoom').forEach(function(el){
    el.tabIndex=0;
    function open(){im.src=el.src;im.alt=el.alt;if(d.showModal)d.showModal();}
    el.addEventListener('click',open);
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  });
  d.querySelector('button').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){if(e.target===d)d.close();});
  /* ---------- menu fixo e hambúrguer ---------- */
  var bar=document.getElementById('topbar'), burger=bar.querySelector('.burger'), menu=document.getElementById('menu');
  var heroNav=document.querySelector('.hero-nav'), small=window.matchMedia('(max-width:640px)');
  function setMenu(open){
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    menu.classList.toggle('open',open);
  }
  burger.addEventListener('click',function(){setMenu(burger.getAttribute('aria-expanded')!=='true');});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);burger.focus();}});
  document.addEventListener('click',function(e){if(menu.classList.contains('open')&&!bar.contains(e.target))setMenu(false);});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
  // a barra aparece quando o menu do topo sai da tela (no celular, fica sempre visível)
  if('IntersectionObserver' in window&&heroNav){
    new IntersectionObserver(function(en){
      var hidden=!en[0].isIntersecting;
      bar.classList.toggle('show',hidden||small.matches);
      if(!hidden&&!small.matches)setMenu(false);
    }).observe(heroNav);
  } else { bar.classList.add('show'); }
  // destaca no menu a seção que está na tela
  var links=[].slice.call(menu.querySelectorAll('a'));
  if('IntersectionObserver' in window){
    var spy=new IntersectionObserver(function(en){
      en.forEach(function(x){
        if(!x.isIntersecting) return;
        links.forEach(function(l){
          var on=l.getAttribute('href')==='#'+x.target.id;
          l.classList.toggle('active',on);
          if(on) l.setAttribute('aria-current','true'); else l.removeAttribute('aria-current');
        });
      });
    },{rootMargin:'-45% 0px -50% 0px'});
    links.forEach(function(l){var s=document.querySelector(l.getAttribute('href'));if(s)spy.observe(s);});
  }

  /* ---------- transição de cortina entre seções ---------- */
  var cur=document.getElementById('curtain'), rm=window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var el=document.getElementById(a.getAttribute('href').slice(1));
      if(!el) return;
      e.preventDefault();
      if(rm.matches){el.scrollIntoView();return;}
      cur.className='in';
      setTimeout(function(){
        el.scrollIntoView({behavior:'instant',block:'start'});
        cur.className='out';
        setTimeout(function(){cur.className='';},650);
      },800);
    });
  });
})();
