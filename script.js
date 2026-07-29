gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- DATA ---------- */
const PRODUCTS = [
  {id:1, tag:'Best Seller', name:'Serum No. 02', desc:'Bakuchiol renewal serum for overnight repair.', price:78, img:'https://images.unsplash.com/photo-1642162225900-8d4e658252c9?auto=format&fit=crop&w=700&q=80', img2:'https://images.unsplash.com/photo-1749599018738-b8fb6c4a83e0?auto=format&fit=crop&w=700&q=80'},
  {id:2, tag:'New', name:'Overnight Cream', desc:'Rich squalane cream that locks in moisture.', price:92, img:'https://images.unsplash.com/photo-1638609927252-9982beed7af8?auto=format&fit=crop&w=700&q=80', img2:'https://images.unsplash.com/photo-1762493869228-79b1383867b2?auto=format&fit=crop&w=700&q=80'},
  {id:3, tag:'Cult Favorite', name:'Cloud Cleansing Balm', desc:'Melts away makeup without stripping skin.', price:54, img:'https://images.unsplash.com/photo-1638609927040-8a7e97cd9d6a?auto=format&fit=crop&w=700&q=80', img2:'https://images.unsplash.com/photo-1778357692030-307a2e0a1497?auto=format&fit=crop&w=700&q=80'},
  {id:4, tag:'Best Seller', name:'Sage Root Toner', desc:'Cooling toner that preps skin for actives.', price:46, img:'https://images.unsplash.com/photo-1642162229036-cc0617ea36fc?auto=format&fit=crop&w=700&q=80', img2:'https://images.unsplash.com/photo-1762760625095-a8401a4206ed?auto=format&fit=crop&w=700&q=80'},
  {id:5, tag:'Limited', name:'Centella Repair Mask', desc:'Weekly barrier mask for reactive skin.', price:64, img:'https://images.unsplash.com/photo-1614859475514-80ff0e8bae40?auto=format&fit=crop&w=700&q=80', img2:'https://images.unsplash.com/photo-1743931112522-42cb833567fb?auto=format&fit=crop&w=700&q=80'},
];
const TESTIMONIALS = [
  {q:'The first serum that never once irritated my skin — and the results showed within two weeks.', n:'M. Alvarez', r:'Verified Buyer'},
  {q:'It feels like it was formulated by someone who actually reads ingredient labels.', n:'J. Okafor', r:'Verified Buyer'},
  {q:'Quietly the most effective routine I have used. The jar alone is worth the shelf space.', n:'S. Laurent', r:'Verified Buyer'},
  {q:'Glowera is what happens when a lab and a design studio actually talk to each other.', n:'R. Whitfield', r:'Verified Buyer'},
];

let cart = [];
let wishlist = [];

function productThumb(p){
  return `<img src="${p.img}" alt="${p.name}" loading="lazy">`;
}
function productVisual(p){
  return `<img class="img-primary" src="${p.img}" alt="${p.name}" loading="lazy"><img class="img-alt" src="${p.img2}" alt="${p.name}, alternate view" loading="lazy">`;
}

/* ---------- RENDER PRODUCTS ---------- */
const productRow = document.getElementById('productRow');
PRODUCTS.forEach(p=>{
  const card = document.createElement('div');
  card.className = 'pcard reveal';
  card.innerHTML = `
    <span class="tag">${p.tag}</span>
    <button class="wish" data-id="${p.id}" aria-label="Add to wishlist"><svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg></button>
    <div class="pcard-visual">${productVisual(p)}</div>
    <h3>${p.name}</h3>
    <p class="desc">${p.desc}</p>
    <div class="pcard-foot">
      <span class="price">$${p.price}</span>
      <button class="addcart" data-id="${p.id}" aria-label="Add to cart"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg></button>
    </div>`;
  productRow.appendChild(card);
});

/* ---------- RENDER TESTIMONIALS ---------- */
const testTrack = document.getElementById('testTrack');
[...TESTIMONIALS, ...TESTIMONIALS].forEach(t=>{
  const c = document.createElement('div');
  c.className = 'tcard';
  c.innerHTML = `
    <div class="stars">${'<svg viewBox="0 0 20 20"><path d="M10 1l2.6 5.9L19 7.6l-4.6 4.3L15.6 19 10 15.6 4.4 19l1.2-7.1L1 7.6l6.4-.7z"/></svg>'.repeat(5)}</div>
    <p>"${t.q}"</p>
    <div class="who"><div class="avatar"></div><div><b>${t.n}</b><span>${t.r}</span></div></div>`;
  testTrack.appendChild(c);
});
if(!reduceMotion){
  gsap.to(testTrack, {xPercent:-50, duration:34, ease:'none', repeat:-1});
}

/* ---------- CART / WISHLIST LOGIC ---------- */
const cartBody = document.getElementById('cartBody');
const wishBody = document.getElementById('wishBody');
const cartCount = document.getElementById('cartCount');
const wishCount = document.getElementById('wishCount');
const cartSubtotal = document.getElementById('cartSubtotal');

function renderCart(){
  cartCount.textContent = cart.length;
  if(cart.length===0){
    cartBody.innerHTML = '<div class="drawer-empty">Your bag is currently empty.</div>';
  } else {
    cartBody.innerHTML = cart.map((p,i)=>`
      <div class="dline">
        <div class="thumb">${productThumb(p)}</div>
        <div class="info">
          <b>${p.name}</b>
          <span>$${p.price}</span>
          <div class="remove" data-i="${i}">Remove</div>
        </div>
      </div>`).join('');
  }
  const total = cart.reduce((s,p)=>s+p.price,0);
  cartSubtotal.textContent = '$'+total;
  cartBody.querySelectorAll('.remove').forEach(btn=>{
    btn.addEventListener('click', e=>{
      cart.splice(+e.target.dataset.i,1);
      renderCart();
    });
  });
}
function renderWish(){
  wishCount.textContent = wishlist.length;
  if(wishlist.length===0){
    wishBody.innerHTML = '<div class="drawer-empty">Nothing saved yet — tap the heart on any product.</div>';
  } else {
    wishBody.innerHTML = wishlist.map((p,i)=>`
      <div class="dline">
        <div class="thumb">${productThumb(p)}</div>
        <div class="info">
          <b>${p.name}</b>
          <span>$${p.price}</span>
          <div class="remove" data-i="${i}">Remove</div>
        </div>
      </div>`).join('');
  }
  wishBody.querySelectorAll('.remove').forEach(btn=>{
    btn.addEventListener('click', e=>{
      wishlist.splice(+e.target.dataset.i,1);
      renderWish();
      syncWishButtons();
    });
  });
}
function syncWishButtons(){
  document.querySelectorAll('.wish').forEach(btn=>{
    const id = +btn.dataset.id;
    btn.classList.toggle('active', wishlist.some(p=>p.id===id));
  });
}
renderCart();
renderWish();

document.addEventListener('click', e=>{
  const addBtn = e.target.closest('.addcart');
  if(addBtn){
    const id = +addBtn.dataset.id;
    const product = PRODUCTS.find(p=>p.id===id);
    cart.push(product);
    renderCart();
    if(!reduceMotion){
      gsap.fromTo(addBtn, {scale:1}, {scale:1.3, duration:.15, yoyo:true, repeat:1});
    }
    openDrawer('cart');
  }
  const wishBtn = e.target.closest('.wish');
  if(wishBtn){
    const id = +wishBtn.dataset.id;
    const idx = wishlist.findIndex(p=>p.id===id);
    if(idx>-1){ wishlist.splice(idx,1); } else { wishlist.push(PRODUCTS.find(p=>p.id===id)); }
    renderWish();
    syncWishButtons();
  }
});

/* ---------- DRAWERS ---------- */
const overlay = document.getElementById('overlay');
const cartDrawer = document.getElementById('cartDrawer');
const wishDrawer = document.getElementById('wishDrawer');
function openDrawer(which){
  overlay.classList.add('open');
  if(which==='cart') cartDrawer.classList.add('open');
  if(which==='wish') wishDrawer.classList.add('open');
}
function closeDrawers(){
  overlay.classList.remove('open');
  cartDrawer.classList.remove('open');
  wishDrawer.classList.remove('open');
}
document.getElementById('cartBtn').addEventListener('click', ()=>openDrawer('cart'));
document.getElementById('wishBtn').addEventListener('click', ()=>openDrawer('wish'));
document.getElementById('closeCart').addEventListener('click', closeDrawers);
document.getElementById('closeWish').addEventListener('click', closeDrawers);
overlay.addEventListener('click', closeDrawers);

/* ---------- CHECKOUT MODAL ---------- */
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const successState = document.getElementById('successState');
document.getElementById('checkoutBtn').addEventListener('click', ()=>{
  if(cart.length===0) return;
  closeDrawers();
  checkoutModal.classList.add('open');
});
document.getElementById('closeModal').addEventListener('click', ()=>checkoutModal.classList.remove('open'));
document.getElementById('placeOrder').addEventListener('click', (e)=>{
  e.preventDefault();
  const inputs = checkoutForm.querySelectorAll('input');
  let valid = true;
  inputs.forEach(i=>{ if(!i.value.trim()) valid=false; });
  if(!valid){ return; }
  checkoutForm.style.display='none';
  successState.style.display='block';
  cart = [];
  renderCart();
});
document.getElementById('continueShopping').addEventListener('click', ()=>{
  checkoutModal.classList.remove('open');
  setTimeout(()=>{
    checkoutForm.style.display='block';
    successState.style.display='none';
    checkoutForm.querySelectorAll('input').forEach(i=>i.value='');
  },400);
});

/* ---------- NEWSLETTER ---------- */
document.getElementById('newsForm').addEventListener('submit', e=>{
  e.preventDefault();
  const btn = e.target.querySelector('button span');
  btn.textContent = 'Subscribed ✓';
  e.target.querySelector('input').value='';
});

/* ---------- RITUAL VIDEO MUTE TOGGLE ---------- */
const ritualVideo = document.getElementById('ritualVideo');
const ritualMute = document.getElementById('ritualMute');
ritualMute.addEventListener('click', ()=>{
  ritualVideo.muted = !ritualVideo.muted;
  ritualMute.innerHTML = ritualVideo.muted
    ? '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M22 9 16 15M16 9l6 6"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"/></svg>';
});

/* ---------- NAVBAR SCROLL STATE ---------- */
const navEl = document.getElementById('nav');
ScrollTrigger.create({
  start: 40, end: 99999,
  onUpdate: self => navEl.classList.toggle('scrolled', self.scroll() > 40)
});

/* ---------- MOBILE MENU (simple toggle reuse of wish drawer pattern) ---------- */
document.getElementById('burgerBtn').addEventListener('click', ()=>{
  const links = document.querySelector('.navlinks');
  const open = links.style.display === 'flex';
  links.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:fixed;top:74px;left:0;right:0;background:var(--cream);padding:26px;gap:20px;z-index:400;box-shadow:0 20px 30px rgba(0,0,0,.08);';
});

/* ---------- MAGNETIC BUTTONS ---------- */
if(!reduceMotion){
  document.querySelectorAll('.magnetic').forEach(el=>{
    el.addEventListener('mousemove', e=>{
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      gsap.to(el, {x:x*0.35, y:y*0.5, duration:.4, ease:'power3.out'});
    });
    el.addEventListener('mouseleave', ()=>{
      gsap.to(el, {x:0, y:0, duration:.6, ease:'elastic.out(1,0.4)'});
    });
  });
}

/* ---------- 3D JAR DRAG ROTATE ---------- */
const jar = document.getElementById('jar3d');
let dragging=false, startX=0, startY=0, rotY=0, rotX=10, autoSpin=true;
function applyJarTransform(){
  jar.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}
jar.addEventListener('pointerdown', e=>{ dragging=true; autoSpin=false; startX=e.clientX; startY=e.clientY; jar.setPointerCapture(e.pointerId); });
jar.addEventListener('pointermove', e=>{
  if(!dragging) return;
  rotY += (e.clientX-startX)*0.5;
  rotX -= (e.clientY-startY)*0.3;
  startX=e.clientX; startY=e.clientY;
  applyJarTransform();
});
window.addEventListener('pointerup', ()=>{ dragging=false; });
if(!reduceMotion){
  gsap.ticker.add(()=>{
    if(autoSpin && !dragging){ rotY += 0.15; applyJarTransform(); }
  });
}

/* ---------- HERO PARALLAX ---------- */
if(!reduceMotion){
  document.getElementById('hero').addEventListener('mousemove', e=>{
    const x = (e.clientX / window.innerWidth - 0.5) * 24;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;
    gsap.to('.bottle-stage', {rotateY:x, rotateX:-y, duration:.8, ease:'power2.out'});
  });
}

/* ---------- SCROLL REVEALS ---------- */
gsap.utils.toArray('.reveal').forEach((el,i)=>{
  gsap.to(el, {
    opacity:1, y:0, duration:1, ease:'power3.out',
    scrollTrigger:{ trigger: el, start:'top 88%' },
    delay: (i%4)*0.05
  });
});

/* ---------- PRELOADER SEQUENCE ---------- */
window.addEventListener('load', ()=>{
  const tl = gsap.timeline({
    onComplete:()=>{
      document.getElementById('preloader').remove();
      document.body.style.overflow='';
    }
  });
  const pctEl = document.querySelector('#preloader .pct');
  const counter = {v:0};
  tl.to('#preloader .mark span', {y:'0%', duration:.8, ease:'power4.out'})
    .to(counter, {v:100, duration:1.1, ease:'power1.inOut', onUpdate:()=>{
        pctEl.textContent = 'Loading ' + Math.floor(counter.v) + '%';
      }}, '-=.3')
    .to('#preloader .bar i', {width:'100%', duration:1.1, ease:'power1.inOut'}, '<')
    .to('#preloader .mark, #preloader .bar, #preloader .pct', {opacity:0, duration:.4}, '+=.1')
    .to('#preloader .curtain', {scaleY:1, duration:.5, ease:'power4.inOut'}, '<')
    .to('#preloader .curtain', {scaleY:0, transformOrigin:'top', duration:.6, ease:'power4.inOut'}, '+=.05')
    .fromTo('.hero-copy h1 .line span', {y:'115%'}, {y:'0%', stagger:.12, duration:1, ease:'power4.out'}, '-=.4')
    .fromTo('.hero-copy .eyebrow, .hero-copy p, .hero-actions', {opacity:0,y:20}, {opacity:1,y:0, stagger:.1, duration:.8}, '-=.6');
});
document.body.style.overflow='hidden';