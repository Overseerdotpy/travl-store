/* ---------- chrome + toast ---------- */
/* phone menu: everything but the logo and cart sits behind one button (styles.css shows the links inline on wider screens) */
const menuBtn=$('#menuBtn'),navLinks=$('#navLinks');
function setMenu(open){menuBtn.setAttribute('aria-expanded',String(open));navLinks.classList.toggle('open',open)}
const menuOpen=()=>menuBtn.getAttribute('aria-expanded')==='true';
menuBtn.addEventListener('click',()=>setMenu(!menuOpen()));
navLinks.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('pointerdown',e=>{if(menuOpen()&&!e.target.closest('#menuBtn,#navLinks'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen()){setMenu(false);menuBtn.focus()}});
navLinks.addEventListener('focusout',e=>{if(e.relatedTarget&&!e.relatedTarget.closest('#menuBtn,#navLinks'))setMenu(false)});
let toastT=0;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2400)}
function chrome(){
  const n=cartCount(),c=$('#cartCount');c.textContent=n;c.dataset.n=n;c.parentElement.setAttribute('aria-label','Cart, '+n+(n===1?' item':' items'));
  const a=acct(),l=$('#acct');l.textContent=a?a.name.split(' ')[0]:'Sign in';l.setAttribute('href',a?'#account':'#login');const fa=$('#hfAcct');if(fa)fa.setAttribute('href',a?'#account':'#login');
  const r=route();$$('[data-nav]').forEach(e=>{const k=e.dataset.nav;const on=(k==='shop'&&(r==='shop'||r.indexOf('p-')===0))||(k==='cart'&&(r==='cart'||r==='checkout'))||(k==='account'&&(r==='account'||r==='login'));on?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current')});
}
