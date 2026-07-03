/* =========================================================
   🔥 FIREBASE CONFIG — এখানে আপনার নিজের কনফিগ বসান
   ========================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyAk-pcUlXXmpcWb7VZkx5kgtV-rzC5rXwI",
  authDomain: "prinde-72994.firebaseapp.com",
  projectId: "prinde-72994",
  storageBucket: "prinde-72994.firebasestorage.app",
  messagingSenderId: "813347328209",
  appId: "1:813347328209:web:7bcd7384284ab485fd35f0"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {

/* ================= PRELOADER ================= */
window.addEventListener('load', () => {
  document.getElementById('preloader').classList.add('hide');
});

/* ================= DATA ================= */
const categories = [
  {name:"Business Cards",icon:"fa-address-card"},
  {name:"Premium Cards",icon:"fa-gem"},
  {name:"Letterhead",icon:"fa-file-lines"},
  {name:"Envelope",icon:"fa-envelope"},
  {name:"ID Card",icon:"fa-id-badge"},
  {name:"PVC Card",icon:"fa-credit-card"},
  {name:"Brochure",icon:"fa-book-open"},
  {name:"Flyer",icon:"fa-file-image"},
  {name:"Leaflet",icon:"fa-scroll"},
  {name:"Poster",icon:"fa-image"},
  {name:"Banner",icon:"fa-flag"},
  {name:"Roll Up Banner",icon:"fa-grip-lines-vertical"},
  {name:"Sticker",icon:"fa-tags"},
  {name:"Packaging",icon:"fa-box-open"},
  {name:"Shopping Bag",icon:"fa-bag-shopping"},
  {name:"Notebook",icon:"fa-book"},
  {name:"Mug",icon:"fa-mug-hot"},
  {name:"T-Shirt",icon:"fa-shirt"},
  {name:"Cap",icon:"fa-hat-cowboy"},
  {name:"Calendar",icon:"fa-calendar-days"},
  {name:"Menu Card",icon:"fa-utensils"},
  {name:"Invitation",icon:"fa-envelope-open-text"},
  {name:"Corporate Kit",icon:"fa-briefcase"},
  {name:"Brand Identity Package",icon:"fa-palette"},
  {name:"Social Media Kit",icon:"fa-share-nodes"},
  {name:"Logo Design",icon:"fa-paintbrush"},
  {name:"Website Design",icon:"fa-laptop-code"},
  {name:"UI Design",icon:"fa-mobile-screen-button"},
  {name:"Marketing Package",icon:"fa-bullhorn"},
  {name:"Digital Branding",icon:"fa-globe"}
];

/* ================= UTILITIES ================= */
const $ = (id) => document.getElementById(id);
const LS = {
  get:(k,def)=>JSON.parse(localStorage.getItem(k)) || def,
  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v))
};

function toast(msg,type='success'){
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon = type==='success' ? 'fa-circle-check' : type==='error' ? 'fa-circle-xmark' : 'fa-circle-info';
  el.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
  $('toastContainer').appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; setTimeout(()=>el.remove(),300); }, 3500);
}

function openModal(id){ $(id).classList.add('show'); document.body.style.overflow='hidden'; }
function closeModal(id){ $(id).classList.remove('show'); document.body.style.overflow=''; }

document.querySelectorAll('.modal-close').forEach(btn=>{
  btn.addEventListener('click', ()=> closeModal(btn.dataset.close));
});
document.querySelectorAll('.modal-overlay').forEach(overlay=>{
  overlay.addEventListener('click', e=>{ if(e.target === overlay) closeModal(overlay.id); });
});
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape'){ document.querySelectorAll('.modal-overlay.show').forEach(m=>closeModal(m.id)); }
});

/* ================= NAVBAR ================= */
const navbar = $('navbar');
window.addEventListener('scroll', ()=>{
  navbar.style.boxShadow = window.scrollY > 40 ? '0 4px 20px rgba(0,0,0,.08)' : 'none';
  $('backToTop').classList.toggle('show', window.scrollY > 500);
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  $('scrollProgress').style.width = scrolled + '%';
});

const hamburger = $('hamburger');
const navMenu = $('navMenu');
hamburger.addEventListener('click', ()=> navMenu.classList.toggle('show'));
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', ()=> navMenu.classList.remove('show'));
});

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', ()=>{
  let current = '';
  sections.forEach(sec=>{
    if(window.scrollY >= sec.offsetTop - 150) current = sec.id;
  });
  document.querySelectorAll('.nav-link').forEach(link=>{
    link.classList.toggle('active', link.getAttribute('href') === '#'+current);
  });
});

$('backToTop').addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

/* ================= THEME TOGGLE ================= */
const themeToggle = $('themeToggle');
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.innerHTML = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  localStorage.setItem('prinde_theme', theme);
}
applyTheme(localStorage.getItem('prinde_theme') || 'light');
themeToggle.addEventListener('click', ()=>{
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ================= SCROLL REVEAL ================= */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('active'); revealObserver.unobserve(entry.target); }
  });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

/* ================= COUNTER ANIMATION ================= */
const counters = document.querySelectorAll('.hero-stats h3');
const counterObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const el = entry.target;
      const target = +el.dataset.count;
      let count = 0;
      const step = Math.ceil(target/60);
      const interval = setInterval(()=>{
        count += step;
        if(count >= target){ count = target; clearInterval(interval); }
        el.textContent = count;
      },25);
      counterObserver.unobserve(el);
    }
  });
},{threshold:0.5});
counters.forEach(c=>counterObserver.observe(c));

/* ================= AUTH STATE (Firebase) ================= */
let currentUserData = null; // Firestore profile data cache

auth.onAuthStateChanged(async (user)=>{
  if(user){
    document.body.classList.add('logged-in');
    await loadUserProfile(user.uid, user.email);
    if($('notifDot')) $('notifDot').classList.add('show');
  } else {
    document.body.classList.remove('logged-in');
    currentUserData = null;
  }
  renderCategories();
});

async function loadUserProfile(uid, email){
  try{
    const doc = await db.collection('users').doc(uid).get();
    if(doc.exists){
      currentUserData = { uid, email, ...doc.data() };
    } else {
      currentUserData = { uid, email, fullName: email.split('@')[0] };
    }
  }catch(err){
    currentUserData = { uid, email, fullName: email.split('@')[0] };
  }
}

function getCurrentUser(){ return auth.currentUser; }

/* ================= LOGIN / SIGNUP MODALS ================= */
$('loginNavBtn').addEventListener('click', ()=> openModal('loginModal'));
$('signupNavBtn').addEventListener('click', ()=> openModal('signupModal'));
$('logoutBtn').addEventListener('click', logoutUser);
$('switchToSignup').addEventListener('click', (e)=>{ e.preventDefault(); closeModal('loginModal'); openModal('signupModal'); });
$('switchToLogin').addEventListener('click', (e)=>{ e.preventDefault(); closeModal('signupModal'); openModal('loginModal'); });

function logoutUser(){
  auth.signOut().then(()=>{
    toast('Logged out successfully');
    $('dashboardPage').classList.remove('show');
    document.body.style.overflow = '';
  });
}

/* PASSWORD TOGGLE */
document.querySelectorAll('.toggle-pass').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const input = $(btn.dataset.target);
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.innerHTML = isPass ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
  });
});

/* SIGNUP */
$('signupForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const email = $('suEmail').value.trim().toLowerCase();
  const password = $('suPassword').value;
  const confirm = $('suConfirmPassword').value;
  const btn = $('signupSubmitBtn');

  if(password !== confirm){ toast('Passwords do not match','error'); return; }
  if(password.length < 6){ toast('Password must be at least 6 characters','error'); return; }

  btn.disabled = true; btn.innerHTML = 'Creating Account...';

  try{
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    const userData = {
      fullName: $('suFullName').value,
      businessName: $('suBusinessName').value,
      phone: $('suPhone').value,
      email,
      country: $('suCountry').value,
      city: $('suCity').value,
      address: $('suAddress').value,
      postal: $('suPostal').value,
      tradeLicense: $('suTradeLicense').value,
      tin: $('suTIN').value,
      newsletter: $('suNewsletter').checked,
      wishlist: [],
      joined: new Date().toLocaleDateString()
    };
    await db.collection('users').doc(cred.user.uid).set(userData);
    currentUserData = { uid: cred.user.uid, ...userData };

    closeModal('signupModal');
    e.target.reset();
    toast('Account created successfully! Welcome to Prindé 🎉');
  }catch(err){
    toast(friendlyFirebaseError(err), 'error');
  }finally{
    btn.disabled = false; btn.innerHTML = 'Create Account <i class="fa-solid fa-user-plus"></i>';
  }
});

/* LOGIN */
$('loginForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const email = $('loginEmail').value.trim().toLowerCase();
  const password = $('loginPassword').value;
  const remember = $('rememberMe').checked;
  const btn = $('loginSubmitBtn');

  btn.disabled = true; btn.innerHTML = 'Logging in...';
  try{
    await auth.setPersistence(remember ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION);
    const cred = await auth.signInWithEmailAndPassword(email, password);
    await loadUserProfile(cred.user.uid, cred.user.email);
    closeModal('loginModal');
    e.target.reset();
    toast('Welcome back, ' + (currentUserData?.fullName || 'User') + '!');
  }catch(err){
    toast(friendlyFirebaseError(err), 'error');
  }finally{
    btn.disabled = false; btn.innerHTML = 'Login <i class="fa-solid fa-arrow-right-to-bracket"></i>';
  }
});

function friendlyFirebaseError(err){
  const code = err.code || '';
  if(code.includes('email-already-in-use')) return 'An account with this email already exists';
  if(code.includes('invalid-email')) return 'Invalid email address';
  if(code.includes('weak-password')) return 'Password is too weak (min 6 characters)';
  if(code.includes('user-not-found') || code.includes('wrong-password') || code.includes('invalid-credential')) return 'Invalid email or password';
  if(code.includes('network-request-failed')) return 'Network error. Check your internet connection';
  return err.message || 'Something went wrong. Please try again';
}

$('googleLoginBtn').addEventListener('click', ()=> toast('Google Login: Enable it in Firebase Console → Authentication first','info'));
$('fbLoginBtn').addEventListener('click', ()=> toast('Facebook Login: Enable it in Firebase Console → Authentication first','info'));

$('forgotPasswordLink').addEventListener('click', (e)=>{ e.preventDefault(); closeModal('loginModal'); openModal('forgotModal'); });
$('forgotSubmitBtn').addEventListener('click', async ()=>{
  const email = $('forgotEmail').value.trim().toLowerCase();
  if(!email){ toast('Please enter your email','error'); return; }
  try{
    await auth.sendPasswordResetEmail(email);
    toast('Password reset link sent to your email!');
    closeModal('forgotModal');
  }catch(err){
    toast(friendlyFirebaseError(err), 'error');
  }
});

/* ================= CATEGORIES RENDER ================= */
function renderCategories(){
  const grid = $('categoryGrid');
  const wishlist = currentUserData?.wishlist || [];
  grid.innerHTML = categories.map(cat=>`
    <div class="cat-card glass-card" data-name="${cat.name}">
      <button class="wish-btn ${wishlist.includes(cat.name)?'active':''}" data-wish="${cat.name}"><i class="fa-solid fa-heart"></i></button>
      <i class="fa-solid ${cat.icon} cat-icon"></i>
      <h4>${cat.name}</h4>
      <button class="cat-order-btn" data-product="${cat.name}">Order Now <i class="fa-solid fa-arrow-right"></i></button>
    </div>
  `).join('');

  grid.querySelectorAll('.cat-order-btn').forEach(btn=>{
    btn.addEventListener('click', (e)=>{ e.stopPropagation(); openOrderModal(btn.dataset.product); });
  });
  grid.querySelectorAll('.wish-btn').forEach(btn=>{
    btn.addEventListener('click', (e)=>{ e.stopPropagation(); toggleWishlist(btn.dataset.wish, btn); });
  });
  grid.querySelectorAll('.cat-card').forEach(card=>{
    card.addEventListener('click', ()=> openProductDetail(categories.find(c=>c.name===card.dataset.name)));
  });
}

async function toggleWishlist(name, btn){
  const user = getCurrentUser();
  if(!user){ toast('Please login to use wishlist','error'); openModal('loginModal'); return; }
  let list = currentUserData?.wishlist || [];
  if(list.includes(name)){ list = list.filter(i=>i!==name); btn.classList.remove('active'); }
  else { list.push(name); btn.classList.add('active'); toast(name+' added to wishlist'); }
  currentUserData.wishlist = list;
  try{ await db.collection('users').doc(user.uid).update({wishlist: list}); }catch(e){}
}

/* ================= SERVICE ORDER BUTTONS ================= */
document.querySelectorAll('.order-package').forEach(btn=>{
  btn.addEventListener('click', ()=> openOrderModal(btn.dataset.package));
});
document.querySelectorAll('.scroll-appt').forEach(btn=>{
  btn.addEventListener('click', ()=> $('appointment').scrollIntoView({behavior:'smooth'}));
});

/* ================= SERVICE TABS ================= */
document.querySelectorAll('.service-tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.service-tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.service-panel').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.service-panel[data-panel="${tab.dataset.service}"]`).classList.add('active');
  });
});

/* ================= ORDER SYSTEM ================= */
let currentStep = 1;
function openOrderModal(productName){
  const user = getCurrentUser();
  if(!user){
    toast('Please login first to place an order','error');
    openModal('loginModal');
    return;
  }
  $('orderForm').reset();
  $('orderProductName').textContent = productName;
  $('orderProductInput').value = productName;
  goToStep(1);
  openModal('orderModal');
}

function goToStep(step){
  currentStep = step;
  document.querySelectorAll('.step').forEach(s=> s.classList.toggle('active', +s.dataset.step <= step));
  document.querySelectorAll('.step-panel').forEach(p=> p.classList.toggle('active', +p.dataset.panel === step));
}

document.querySelectorAll('.next-step').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(currentStep === 1){
      const required = ['orderPhone','orderAddress'];
      for(const id of required){ if(!$(id).value){ toast('Please fill all required fields','error'); return; } }
    }
    goToStep(currentStep + 1);
  });
});
document.querySelectorAll('.prev-step').forEach(btn=>{
  btn.addEventListener('click', ()=> goToStep(currentStep - 1));
});

document.querySelectorAll('.pay-tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.pay-tab').forEach(t=>t.classList.remove('active'));
    document.querySelectorAll('.pay-panel').forEach(p=>p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.pay-panel[data-paypanel="${tab.dataset.pay}"]`).classList.add('active');
  });
});

document.querySelectorAll('.copy-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    navigator.clipboard.writeText(btn.dataset.copy).then(()=> toast('Number copied to clipboard'));
  });
});

$('orderForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const user = getCurrentUser();
  if(!user){ toast('Please login first','error'); return; }
  if(!$('transactionId').value){ toast('Please enter Transaction ID','error'); return; }

  const btn = $('orderSubmitBtn');
  btn.disabled = true; btn.innerHTML = 'Submitting...';

  const checklist = Array.from(document.querySelectorAll('input[name="checklist"]:checked')).map(c=>c.value);
  const activePayTab = document.querySelector('.pay-tab.active').dataset.pay;
  const orderId = 'PRD-' + Date.now().toString().slice(-6);

  const order = {
    orderId,
    uid: user.uid,
    email: user.email,
    product: $('orderProductInput').value,
    qty: $('orderQty').value,
    delivery: $('orderDelivery').value,
    details: $('orderDetails').value,
    phone: $('orderPhone').value,
    address: $('orderAddress').value,
    checklist,
    designFile: $('orderDesignFile').value || '',
    paymentMethod: activePayTab,
    transactionId: $('transactionId').value,
    paymentScreenshot: $('paymentScreenshot').value || '',
    status: 'Pending',
    date: new Date().toLocaleString(),
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };

  try{
    await db.collection('orders').add(order);
    closeModal('orderModal');
    toast('Order placed successfully! Order ID: ' + orderId);
    renderDashboard();
  }catch(err){
    toast('Failed to place order: ' + err.message, 'error');
  }finally{
    btn.disabled = false; btn.innerHTML = 'Submit Order <i class="fa-solid fa-check"></i>';
  }
});

/* ================= APPOINTMENT ================= */
$('appointmentForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const user = getCurrentUser();
  const appt = {
    apptId: 'APT-' + Date.now().toString().slice(-6),
    uid: user ? user.uid : null,
    email: user ? user.email : $('apEmail').value,
    name: $('apName').value,
    phone: $('apPhone').value,
    emailField: $('apEmail').value,
    date: $('meetingDate').value,
    time: $('meetingTime').value,
    type: $('meetingType').value,
    duration: $('meetingDuration').value,
    topic: $('meetingTopic').value,
    note: $('meetingNote').value,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  try{
    await db.collection('appointments').add(appt);
    e.target.reset();
    toast('Appointment confirmed! We will contact you shortly 📅');
    renderDashboard();
  }catch(err){
    toast('Failed to book appointment: ' + err.message, 'error');
  }
});

/* ================= CONTACT FORM ================= */
$('contactForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  try{
    await db.collection('messages').add({
      name: $('cName').value, email: $('cEmail').value,
      subject: $('cSubject').value, message: $('cMessage').value,
      date: new Date().toLocaleString(),
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    e.target.reset();
    toast('Message sent! We will get back to you soon.');
  }catch(err){
    toast('Failed to send message: ' + err.message, 'error');
  }
});

/* ================= NEWSLETTER ================= */
$('newsletterForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const email = $('newsletterEmail').value;
  try{
    await db.collection('newsletter').add({ email, date: new Date().toLocaleString() });
    toast('Subscribed successfully! 🎉');
    e.target.reset();
  }catch(err){
    toast('Failed to subscribe: ' + err.message, 'error');
  }
});

/* ================= FAQ ACCORDION ================= */
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click', ()=>{
    const item = q.parentElement;
    document.querySelectorAll('.faq-item').forEach(i=>{ if(i!==item) i.classList.remove('open'); });
    item.classList.toggle('open');
  });
});

/* ================= INFO MODAL ================= */
const infoData = {
  shipping: { title: 'Shipping & Delivery', content: `<p>We deliver across Bangladesh through trusted courier partners.</p><h4>Delivery Time</h4><p>Inside Chattogram: 1-2 business days. Outside Chattogram: 3-5 business days.</p><h4>Delivery Charge</h4><p>Calculated based on location and order size — confirmed before final payment.</p>` },
  returns: { title: 'Returns & Refunds', content: `<p>Since most of our products are custom-made, we only accept returns for defective or misprinted items.</p><h4>Refund Process</h4><p>Report any issue within 48 hours of delivery with photo proof. Approved refunds are processed within 5-7 business days.</p>` },
  privacy: { title: 'Privacy Policy', content: `<p>Prindé respects your privacy. Any information you share with us is used only to process your orders, appointments, and communication.</p><p>We do not sell or share your personal data with third parties.</p>` },
  terms: { title: 'Terms & Conditions', content: `<p>By using Prindé's services, you agree to provide accurate information for orders and appointments.</p><p>Full or partial payment may be required before starting a project. All designs remain the property of Prindé until final payment is completed.</p>` }
};
document.querySelectorAll('[data-info]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    const data = infoData[link.dataset.info];
    $('infoTitle').textContent = data.title;
    $('infoContent').innerHTML = data.content;
    openModal('infoModal');
  });
});

/* ================= ORDER TRACKING ================= */
$('trackOrderLink').addEventListener('click', (e)=>{ e.preventDefault(); openModal('trackModal'); });
$('trackBtn').addEventListener('click', async ()=>{
  const query = $('trackInput').value.trim();
  const result = $('trackResult');
  result.classList.add('show');
  result.innerHTML = 'Searching...';
  try{
    const snap1 = await db.collection('orders').where('orderId','==',query).get();
    const snap2 = snap1.empty ? await db.collection('orders').where('transactionId','==',query).get() : snap1;
    if(!snap2.empty){
      const o = snap2.docs[0].data();
      result.innerHTML = `<p><strong>Order ID:</strong> ${o.orderId}</p><p><strong>Product:</strong> ${o.product}</p><p><strong>Status:</strong> ${o.status}</p><p><strong>Date:</strong> ${o.date}</p>`;
    } else {
      result.innerHTML = `<p>No order found with this ID. Please check and try again.</p>`;
    }
  }catch(err){
    result.innerHTML = `<p>Error searching order. Please try again.</p>`;
  }
});

/* ================= SEARCH ================= */
const searchableItems = [
  ...categories.map(c => ({name:c.name, icon:c.icon, type:'Product'})),
  {name:'Branding & Identity', icon:'fa-palette', type:'Service'},
  {name:'Print & Packaging', icon:'fa-print', type:'Service'},
  {name:'Web & Digital Design', icon:'fa-laptop-code', type:'Service'},
  {name:'Digital Marketing', icon:'fa-bullhorn', type:'Service'},
  {name:'Photography & Video', icon:'fa-camera', type:'Service'}
];
$('searchBtn').addEventListener('click', ()=>{
  openModal('searchModal');
  setTimeout(()=> $('searchInput').focus(), 200);
  renderSearchResults(searchableItems);
});
function renderSearchResults(items){
  const box = $('searchResults');
  box.innerHTML = items.length ? items.map(i=>`
    <div class="search-result-item" data-name="${i.name}" data-type="${i.type}">
      <i class="fa-solid ${i.icon}"></i><span>${i.name}</span><span class="search-tag">${i.type}</span>
    </div>
  `).join('') : `<p style="text-align:center;opacity:.6;padding:20px;">No results found</p>`;

  box.querySelectorAll('.search-result-item').forEach(item=>{
    item.addEventListener('click', ()=>{
      closeModal('searchModal');
      if(item.dataset.type === 'Product'){
        openProductDetail(categories.find(c=>c.name === item.dataset.name));
      } else {
        $('services').scrollIntoView({behavior:'smooth'});
      }
    });
  });
}
$('searchInput').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase();
  renderSearchResults(searchableItems.filter(i => i.name.toLowerCase().includes(q)));
});

/* ================= LANGUAGE SWITCH ================= */
const translations = {
  navHome:{en:'Home',bn:'হোম'}, navAbout:{en:'About',bn:'আমাদের সম্পর্কে'},
  navServices:{en:'Services',bn:'সার্ভিস'}, navProducts:{en:'Products',bn:'প্রোডাক্ট'},
  navPortfolio:{en:'Portfolio',bn:'পোর্টফোলিও'},
  navAppointment:{en:'Appointment',bn:'অ্যাপয়েন্টমেন্ট'}, navContact:{en:'Contact',bn:'যোগাযোগ'},
  heroTitle:{en:'Remembered.',bn:'মনে রাখার মতো।'},
  heroDesc:{en:'Prindé is the moment an idea becomes reality. We help ideas become unforgettable brands through Strategy, Design, Print & Branding.', bn:'Prindé হলো সেই মুহূর্ত, যখন একটি আইডিয়া বাস্তবে রূপ নেয়। আমরা Strategy, Design, Print ও Branding-এর মাধ্যমে আইডিয়াকে অবিস্মরণীয় ব্র্যান্ডে পরিণত করি।'}
};
let currentLang = localStorage.getItem('prinde_lang') || 'en';
function applyLang(lang){
  currentLang = lang;
  localStorage.setItem('prinde_lang', lang);
  $('langToggle').textContent = lang === 'en' ? 'EN' : 'বাং';
  const navLinks = document.querySelectorAll('.nav-link');
  const keys = ['navHome','navAbout','navServices','navProducts','navPortfolio','navAppointment','navContact'];
  navLinks.forEach((link,i)=>{ if(translations[keys[i]]) link.textContent = translations[keys[i]][lang]; });
  const heroH1 = document.querySelector('.hero-content h1 .highlight');
  if(heroH1) heroH1.textContent = translations.heroTitle[lang];
  const heroP = document.querySelector('.hero-desc');
  if(heroP) heroP.textContent = translations.heroDesc[lang];
}
$('langToggle').addEventListener('click', ()=>{
  applyLang(currentLang === 'en' ? 'bn' : 'en');
  toast(currentLang === 'en' ? 'Switched to English' : 'বাংলায় পরিবর্তন করা হয়েছে');
});
applyLang(currentLang);

/* ================= NOTIFICATIONS ================= */
const dummyNotifications = [
  {title:'Welcome to Prindé!', msg:'Thanks for joining. Explore our services & products.', time:'Just now'},
  {title:'New Package Launched', msg:'Check out our new Digital Marketing packages.', time:'2 days ago'},
  {title:'Limited Time Offer', msg:'Get 10% off on Branding packages this month.', time:'5 days ago'}
];
const notifBtn = $('notifBtn');
const notifDropdown = $('notifDropdown');
function renderNotifications(){
  notifDropdown.innerHTML = dummyNotifications.map(n=>`
    <div class="notif-item"><strong>${n.title}</strong>${n.msg}<span>${n.time}</span></div>
  `).join('') || `<div class="notif-empty">No notifications</div>`;
}
notifBtn?.addEventListener('click', (e)=>{
  e.stopPropagation();
  renderNotifications();
  notifDropdown.classList.toggle('show');
  $('notifDot')?.classList.remove('show');
});
document.addEventListener('click', (e)=>{
  if(notifDropdown && !notifDropdown.contains(e.target) && e.target !== notifBtn){ notifDropdown.classList.remove('show'); }
});

/* ================= FLOATING CHAT ================= */
const chatBox = $('chatBox');
$('liveChatBtn').addEventListener('click', ()=> chatBox.classList.toggle('show'));
$('closeChatBox').addEventListener('click', ()=> chatBox.classList.remove('show'));
$('chatSendBtn').addEventListener('click', sendChatMsg);
$('chatInput').addEventListener('keypress', (e)=>{ if(e.key==='Enter') sendChatMsg(); });
function sendChatMsg(){
  const input = $('chatInput');
  const msg = input.value.trim();
  if(!msg) return;
  const body = $('chatBody');
  body.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  body.scrollTop = body.scrollHeight;
  setTimeout(()=>{
    body.innerHTML += `<div class="chat-msg bot">Thanks for reaching out! Our team will reply shortly. For urgent queries, please WhatsApp us at 01856-022045.</div>`;
    body.scrollTop = body.scrollHeight;
  },900);
}

/* ================= COOKIE CONSENT ================= */
if(!localStorage.getItem('prinde_cookie_consent')){
  setTimeout(()=> $('cookieConsent').classList.add('show'), 1500);
}
$('cookieAccept').addEventListener('click', ()=>{
  localStorage.setItem('prinde_cookie_consent','accepted');
  $('cookieConsent').classList.remove('show');
});
$('cookieDecline').addEventListener('click', ()=>{
  localStorage.setItem('prinde_cookie_consent','declined');
  $('cookieConsent').classList.remove('show');
});

/* ================= PORTFOLIO ================= */
const portfolioItems = [
  {name:'Cafe Rebrand', cat:'branding', icon:'fa-mug-saucer'},
  {name:'Fashion Business Cards', cat:'print', icon:'fa-address-card'},
  {name:'E-commerce Website', cat:'web', icon:'fa-laptop-code'},
  {name:'Restaurant Social Campaign', cat:'marketing', icon:'fa-bullhorn'},
  {name:'Corporate Identity Kit', cat:'branding', icon:'fa-briefcase'},
  {name:'Packaging Design', cat:'print', icon:'fa-box-open'},
  {name:'Landing Page UI', cat:'web', icon:'fa-mobile-screen'},
  {name:'Google Ads Campaign', cat:'marketing', icon:'fa-magnifying-glass-dollar'},
  {name:'Logo & Brand Guide', cat:'branding', icon:'fa-palette'}
];
function renderPortfolio(){
  $('portfolioGrid').innerHTML = portfolioItems.map(p=>`
    <div class="portfolio-card glass-card" data-cat="${p.cat}">
      <div class="portfolio-thumb"><i class="fa-solid ${p.icon}"></i></div>
      <div class="portfolio-info"><span>${p.cat}</span><h4>${p.name}</h4></div>
    </div>
  `).join('');
}
renderPortfolio();
document.querySelectorAll('.pf-filter').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.pf-filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.portfolio-card').forEach(card=>{
      card.classList.toggle('hide', filter !== 'all' && card.dataset.cat !== filter);
    });
  });
});

/* ================= REVIEWS SLIDER ================= */
const reviews = [
  {name:'Rakib Hasan', role:'Restaurant Owner', text:'Prindé completely transformed our brand identity. Professional, creative, and always on time!', stars:5},
  {name:'Nusrat Jahan', role:'Boutique Owner', text:'The packaging design they created boosted our sales significantly. Highly recommended!', stars:5},
  {name:'Tanvir Ahmed', role:'Startup Founder', text:'Their strategic approach to branding helped us stand out in a crowded market.', stars:5}
];
let reviewIndex = 0;
function renderReviews(){
  $('reviewTrack').innerHTML = reviews.map((r,i)=>`
    <div class="review-slide ${i===0?'active':''}">
      <div class="stars">${'★'.repeat(r.stars)}</div>
      <p>"${r.text}"</p>
      <h5>${r.name}</h5><span>${r.role}</span>
    </div>
  `).join('');
  $('reviewDots').innerHTML = reviews.map((_,i)=>`<span class="${i===0?'active':''}" data-i="${i}"></span>`).join('');
  $('reviewDots').querySelectorAll('span').forEach(dot=>{
    dot.addEventListener('click', ()=> showReview(+dot.dataset.i));
  });
}
function showReview(i){
  reviewIndex = i;
  document.querySelectorAll('.review-slide').forEach((s,idx)=> s.classList.toggle('active', idx===i));
  document.querySelectorAll('.review-dots span').forEach((d,idx)=> d.classList.toggle('active', idx===i));
}
$('reviewNext').addEventListener('click', ()=> showReview((reviewIndex+1) % reviews.length));
$('reviewPrev').addEventListener('click', ()=> showReview((reviewIndex-1+reviews.length) % reviews.length));
renderReviews();
setInterval(()=> showReview((reviewIndex+1) % reviews.length), 5000);

/* ================= BLOG ================= */
const blogPosts = [
  {title:'5 Branding Mistakes Startups Make', icon:'fa-lightbulb'},
  {title:'Why Print Design Still Matters in 2024', icon:'fa-print'},
  {title:'How to Choose the Right Brand Colors', icon:'fa-palette'}
];
$('blogGrid').innerHTML = blogPosts.map(b=>`
  <div class="blog-card glass-card">
    <div class="coming-soon-ribbon">Soon</div>
    <div class="blog-thumb"><i class="fa-solid ${b.icon}"></i></div>
    <div class="blog-info"><span>Branding</span><h4>${b.title}</h4></div>
  </div>
`).join('');

/* ================= RECENTLY VIEWED (localStorage — device-based) ================= */
function addRecentlyViewed(name){
  let list = LS.get('prinde_recently_viewed', []);
  list = list.filter(n => n !== name);
  list.unshift(name);
  list = list.slice(0,6);
  LS.set('prinde_recently_viewed', list);
  renderRecentlyViewed();
}
function renderRecentlyViewed(){
  const list = LS.get('prinde_recently_viewed', []);
  const section = $('recentlyViewedSection');
  if(list.length === 0){ section.style.display = 'none'; return; }
  section.style.display = 'block';
  const items = categories.filter(c => list.includes(c.name));
  $('recentlyViewedGrid').innerHTML = items.map(cat=>`
    <div class="cat-card glass-card" data-name="${cat.name}">
      <i class="fa-solid ${cat.icon} cat-icon"></i>
      <h4>${cat.name}</h4>
      <button class="cat-order-btn">View Details</button>
    </div>
  `).join('');
  $('recentlyViewedGrid').querySelectorAll('.cat-card').forEach(card=>{
    card.addEventListener('click', ()=> openProductDetail(categories.find(c=>c.name===card.dataset.name)));
  });
}
renderRecentlyViewed();

/* ================= PRODUCT DETAIL PAGE ================= */
function openProductDetail(cat){
  if(!cat) return;
  addRecentlyViewed(cat.name);
  $('pdIcon').className = 'fa-solid ' + cat.icon;
  $('pdCategory').textContent = 'Prindé Product';
  $('pdTitle').textContent = cat.name;
  $('pdDesc').textContent = `Premium quality ${cat.name} designed and produced by Prindé — crafted with precision, creativity, and consistency to make your brand unforgettable.`;
  $('pdPrice').textContent = 'Price varies — Request a Custom Quote';
  $('pdSpecs').innerHTML = ['High Quality Material','Custom Design','Fast Delivery','Bulk Order Available'].map(s=>`<span>${s}</span>`).join('');
  $('pdOrderBtn').onclick = ()=>{ closeProductDetail(); openOrderModal(cat.name); };
  $('pdWishBtn').onclick = (e)=> toggleWishlist(cat.name, e.target);
  $('productDetailPage').classList.add('show');
  document.body.style.overflow = 'hidden';
  window.scrollTo(0,0);
}
function closeProductDetail(){
  $('productDetailPage').classList.remove('show');
  document.body.style.overflow = '';
}
$('closeProductDetail').addEventListener('click', closeProductDetail);

/* ================= DASHBOARD ================= */
$('dashboardBtn').addEventListener('click', openDashboard);
$('closeDashboard').addEventListener('click', ()=> { $('dashboardPage').classList.remove('show'); document.body.style.overflow=''; });
$('dashLogout').addEventListener('click', ()=>{ logoutUser(); });

function openDashboard(){
  const user = getCurrentUser();
  if(!user){ toast('Please login to view dashboard','error'); openModal('loginModal'); return; }
  renderDashboard();
  $('dashboardPage').classList.add('show');
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.dash-link').forEach(link=>{
  link.addEventListener('click', ()=>{
    document.querySelectorAll('.dash-link').forEach(l=>l.classList.remove('active'));
    document.querySelectorAll('.dash-tab').forEach(t=>t.classList.remove('active'));
    link.classList.add('active');
    document.querySelector(`.dash-tab[data-panel="${link.dataset.tab}"]`).classList.add('active');
  });
});

async function renderDashboard(){
  const user = getCurrentUser();
  if(!user) return;

  $('dashUserName').textContent = currentUserData?.fullName || 'User';
  $('dashUserEmail').textContent = user.email;

  let myOrders = [];
  let myAppts = [];
  try{
    const ordersSnap = await db.collection('orders').where('uid','==',user.uid).get();
    myOrders = ordersSnap.docs.map(d=>d.data());
    const apptSnap = await db.collection('appointments').where('uid','==',user.uid).get();
    myAppts = apptSnap.docs.map(d=>d.data());
  }catch(err){ console.log(err); }

  const wishlist = currentUserData?.wishlist || [];

  $('ovOrders').textContent = myOrders.length;
  $('ovAppointments').textContent = myAppts.length;
  $('ovWishlist').textContent = wishlist.length;
  $('ovInvoices').textContent = myOrders.length;

  $('ordersTable').querySelector('tbody').innerHTML = myOrders.length ? myOrders.map(o=>`
    <tr><td>${o.orderId}</td><td>${o.product}</td><td>${o.qty}</td><td><span class="status-badge pending">${o.status}</span></td><td>${o.date}</td></tr>
  `).join('') : `<tr><td colspan="5" class="empty-note">No orders yet.</td></tr>`;

  $('invoicesTable').querySelector('tbody').innerHTML = myOrders.length ? myOrders.map(o=>`
    <tr><td>INV-${o.orderId.split('-')[1]}</td><td>${o.product}</td><td>Confirm with support</td><td>${o.date}</td><td><button class="btn btn-outline btn-sm" onclick="window.print()">Print</button></td></tr>
  `).join('') : `<tr><td colspan="5" class="empty-note">No invoices yet.</td></tr>`;

  $('apptTable').querySelector('tbody').innerHTML = myAppts.length ? myAppts.map(a=>`
    <tr><td>${a.date}</td><td>${a.time}</td><td>${a.type}</td><td>${a.topic}</td><td>${a.note}</td></tr>
  `).join('') : `<tr><td colspan="5" class="empty-note">No appointments booked yet.</td></tr>`;

  const wishItems = categories.filter(c => wishlist.includes(c.name));
  $('wishlistGrid').innerHTML = wishItems.length ? wishItems.map(cat=>`
    <div class="cat-card glass-card">
      <i class="fa-solid ${cat.icon} cat-icon"></i>
      <h4>${cat.name}</h4>
      <button class="cat-order-btn" data-wname="${cat.name}">Order Now</button>
    </div>
  `).join('') : `<p class="empty-note">Your wishlist is empty.</p>`;
  $('wishlistGrid').querySelectorAll('.cat-order-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      $('closeDashboard').click();
      setTimeout(()=> openOrderModal(btn.dataset.wname), 300);
    });
  });

  $('pfFullName').value = currentUserData?.fullName || '';
  $('pfBusinessName').value = currentUserData?.businessName || '';
  $('pfPhone').value = currentUserData?.phone || '';
  $('pfEmail').value = user.email || '';

  $('adCountry').value = currentUserData?.country || '';
  $('adCity').value = currentUserData?.city || '';
  $('adAddress').value = currentUserData?.address || '';
  $('adPostal').value = currentUserData?.postal || '';
}

$('profileForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const user = getCurrentUser();
  if(!user) return;
  const updated = {
    fullName: $('pfFullName').value,
    businessName: $('pfBusinessName').value,
    phone: $('pfPhone').value
  };
  try{
    await db.collection('users').doc(user.uid).update(updated);
    Object.assign(currentUserData, updated);
    toast('Profile updated successfully');
    renderDashboard();
  }catch(err){
    toast('Failed to update profile: ' + err.message, 'error');
  }
});

$('addressForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const user = getCurrentUser();
  if(!user) return;
  const updated = {
    country: $('adCountry').value,
    city: $('adCity').value,
    address: $('adAddress').value,
    postal: $('adPostal').value
  };
  try{
    await db.collection('users').doc(user.uid).update(updated);
    Object.assign(currentUserData, updated);
    toast('Address updated successfully');
  }catch(err){
    toast('Failed to update address: ' + err.message, 'error');
  }
});

}); /* END DOMContentLoaded */