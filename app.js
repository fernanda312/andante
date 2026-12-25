
function carrinho(){try{return JSON.parse(localStorage.andante_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.andante_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?n:'';e.style.display=n>0?'':'none';});let l=document.getElementById('loginBtn');if(l&&typeof logado==='function'&&logado())l.textContent='A minha conta';}
function adicionar(id,tamanho,q){let c=carrinho();let i=c.find(x=>x.id===id&&(x.tamanho||'')===(tamanho||''));if(i)i.q+=(q||1);else c.push({id:id,q:q||1,tamanho:tamanho||''});guardar(c);aviso('Adicionado à encomenda'+(tamanho?' · tamanho '+tamanho:'')+'.');}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2800);}
function cardHTML(p){return '<article class="card rv in"><a class="cardimg" href="produto.html?id='+p.id+'"><img src="'+((window.IMG||{})[p.img]||'')+'" alt="'+p.nome+'"></a><div class="cardinfo"><span class="eyebrow">'+(CATNOME[p.cat]||p.cat)+'</span><h3>'+p.nome+'</h3><p>'+p.cor+'</p><b>'+fmt(p.preco)+'</b><br><a class="btn small" href="produto.html?id='+p.id+'">Ver e encomendar</a></div></article>';}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.1});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 var b=document.getElementById('burger'),m=document.getElementById('menu');
 if(b&&m){b.onclick=function(){m.classList.add('open');b.setAttribute('aria-expanded','true')};m.querySelector('.fechar').onclick=function(){m.classList.remove('open');b.setAttribute('aria-expanded','false')};m.querySelectorAll('a').forEach(function(a){a.onclick=function(){m.classList.remove('open')}});addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('open')});}
 var slides=document.querySelectorAll('.hero .slide'),i=0;
 if(slides.length>1)setInterval(function(){slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on');},5200);
 document.querySelectorAll('.rail').forEach(function(r){
   var pausa=false;r.addEventListener('touchstart',function(){pausa=true},{passive:true});
   r.addEventListener('touchend',function(){setTimeout(function(){pausa=false},3000)},{passive:true});
   r.addEventListener('mouseenter',function(){pausa=true});r.addEventListener('mouseleave',function(){pausa=false});
   setInterval(function(){if(pausa)return;if(r.scrollLeft+r.clientWidth>=r.scrollWidth-8)r.scrollTo({left:0,behavior:'smooth'});else r.scrollBy({left:256,behavior:'smooth'});},3600);
 });
 document.querySelectorAll('[data-img]').forEach(function(e){e.src=(window.IMG||{})[e.dataset.img]||'';});
});
