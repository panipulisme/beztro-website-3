const pages = ['home','products','detail','wishlist','compare','cart','checkout','blog','about','b2b','account','track'];
const navMap = { home:'nav-home', products:'nav-products', detail:'nav-products', wishlist:null, compare:null, cart:null, checkout:null, blog:'nav-blog', about:'nav-about', b2b:null, account:null, track:null };

function navigate(page) {
  pages.forEach(p => {
    const el = document.getElementById('page-'+p);
    if (el) el.classList.remove('active');
  });
  const target = document.getElementById('page-'+page);
  if (target) {
    target.classList.add('active');
    window.scrollTo({top:0, behavior:'smooth'});
  }
  Object.values(navMap).forEach(id => {
    if (id) { const el = document.getElementById(id); if(el) el.classList.remove('active'); }
  });
  const activeNav = navMap[page];
  if (activeNav) { const el = document.getElementById(activeNav); if(el) el.classList.add('active'); }
}

// Variant selection
document.querySelectorAll('.variant-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const group = this.closest('.variant-opts');
    group.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// Shipping/payment options
document.querySelectorAll('.ship-opt').forEach(opt => {
  opt.addEventListener('click', function() {
    const group = this.closest('.shipping-opts');
    group.querySelectorAll('.ship-opt').forEach(o => o.classList.remove('active'));
    this.classList.add('active');
    const radio = this.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;
  });
});

// Quantity controls
document.querySelectorAll('.qty-ctrl button').forEach(btn => {
  btn.addEventListener('click', function() {
    const ctrl = this.closest('.qty-ctrl');
    const span = ctrl.querySelector('span');
    let val = parseInt(span.textContent);
    if (this.textContent === '+') val = Math.min(val + 1, 99);
    else val = Math.max(val - 1, 1);
    span.textContent = val;
  });
});

// Account menu
document.querySelectorAll('.account-menu-item').forEach(item => {
  item.addEventListener('click', function() {
    document.querySelectorAll('.account-menu-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// Thumbnail gallery
document.querySelectorAll('.thumb').forEach(t => {
  t.addEventListener('click', function() {
    document.querySelectorAll('.thumb').forEach(th => th.classList.remove('active'));
    this.classList.add('active');
  });
});

// Wishlist toggle
function toggleWish(e, btn) {
  e.stopPropagation();
  btn.classList.toggle('active');
  btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
}

// Live chat widget
function toggleChat() {
  document.getElementById('chatWindow').classList.toggle('open');
}
document.querySelectorAll('.chat-quick').forEach(btn => {
  btn.addEventListener('click', function() {
    const body = document.querySelector('.chat-body');
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg bot';
    userMsg.style.alignSelf = 'flex-end';
    userMsg.style.background = '#FF6B4A';
    userMsg.style.color = '#fff';
    userMsg.textContent = this.textContent;
    body.appendChild(userMsg);

    const reply = document.createElement('div');
    reply.className = 'chat-msg bot';
    reply.textContent = 'Terima kasih! Tim kami akan segera membantu Anda dengan hal ini. Mohon tunggu sebentar ya 😊';
    setTimeout(() => {
      body.appendChild(reply);
      body.scrollTop = body.scrollHeight;
    }, 500);
    body.scrollTop = body.scrollHeight;
  });
});

// Spin wheel modal
function openSpinWheel() {
  document.getElementById('spinModal').classList.add('open');
}
function closeSpinWheel() {
  document.getElementById('spinModal').classList.remove('open');
}
function spinWheel() {
  const wheel = document.getElementById('bigWheel');
  const btn = document.getElementById('spinBtn');
  btn.disabled = true;
  btn.textContent = 'Memutar...';
  const segments = [
    {deg: 1170, label: '🎉 Selamat! Kamu dapat voucher diskon 25%'},
    {deg: 1305, label: '🎉 Selamat! Kamu dapat voucher diskon 15%'},
    {deg: 1440, label: '🎉 Selamat! Kamu dapat voucher diskon 50%'},
    {deg: 1080, label: '🎉 Selamat! Kamu dapat voucher diskon 10%'}
  ];
  const result = segments[Math.floor(Math.random() * segments.length)];
  wheel.style.transform = 'rotate(' + result.deg + 'deg)';
  setTimeout(() => {
    btn.textContent = result.label;
  }, 4100);
}
