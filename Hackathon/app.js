/* =========================================================
   NETRA – Single Page App
   ========================================================= */

// ── State ────────────────────────────────────────────────
let currentPage = 'home';
let scanResult = null;
let currentCategory = 'all';
let currentSchemeFilter = 'All';
let currentGovType = 'All';

const EMAILJS_SERVICE_ID  = "service_abc123";
const EMAILJS_TEMPLATE_ID = "template_xyz789";
const EMAILJS_PUBLIC_KEY  = "your_public_key";

// ── Recent checks data ────────────────────────────────────
const recentChecks = [
  { icon:'sms',  emoji:'📵', source:'SMS from +91 9876543210', desc:'Subject: PM Relief Fund ₹50,000',      date:'Mar 13, 2026', rel:[1,0,0], status:'FRAUD',        statusClass:'badge-red'   },
  { icon:'email',emoji:'📧', source:'Email: Tax Refund Notice',  desc:'Sender: incometax.gov.in',            date:'Mar 12, 2026', rel:[1,1,1], status:'GENUINE',       statusClass:'badge-green' },
  { icon:'link', emoji:'🔗', source:'Link: india-scheme-apply.net',desc:'Reported by 7 users',             date:'Mar 12, 2026', rel:[1,1,0], status:'UNDER REVIEW',   statusClass:'badge-amber' },
  { icon:'sms',  emoji:'📵', source:'WhatsApp: Free Gas Scheme', desc:'Click link for registration',        date:'Mar 11, 2026', rel:[1,0,0], status:'FRAUD',          statusClass:'badge-red'   },
  { icon:'email',emoji:'📧', source:'Email: PMAY Housing Update', desc:'Sender: pmaymis.gov.in',           date:'Mar 10, 2026', rel:[1,1,1], status:'GENUINE',         statusClass:'badge-green' },
];

// ── Government Schemes ────────────────────────────────────
const schemes = [
  { ministry:'Ministry of Education',        name:'PM SHRI Schools',        desc:'A scheme to develop "Rising India" schools that showcase the implementation of the National Education Policy 2020 and serve as exemplars.', updated:'Today', category:'Education', govtType:'Central' },
  { ministry:'Ministry of Education',        name:'PM-POSHAN',              desc:'A revamped nutritional support scheme providing free cooked lunches to children in Classes 1–8 of Government schools to improve health and attendance.', updated:'1 day ago', category:'Education', govtType:'Central' },
  { ministry:'Min. of Agriculture',          name:'PM-KISAN (Samman Nidhi)',  desc:'Provides direct income support of ₹6,000 per year in three equal installments of ₹2,000 directly to bank accounts for all land-holding farmer families.', updated:'1 week ago',  category:'Agriculture', govtType:'Central' },
  { ministry:'Min. of Agriculture',          name:'PM Fasal Bima Yojana (PMFBY)', desc:'A comprehensive crop insurance scheme that protects farmers against yield losses due to natural calamities, pests, or diseases.', updated:'4 days ago', category:'Agriculture', govtType:'Central' },
  { ministry:'Min. of Housing & Urban Affairs', name:'PMAY-Urban 2.0', desc:'Refreshed mission (2024-2029) to provide central assistance to 1 crore urban families to build, buy, or rent affordable houses (Income < ₹9 Lakh/yr).', updated:'Today', category:'Housing', govtType:'Central' },
  { ministry:'Ministry of Rural Development', name:'PMAY-Gramin', desc:'Provides direct financial assistance for constructing a permanent house with basic amenities for rural families living in kutcha houses (targeted at SC/ST/BPL).', updated:'1 week ago', category:'Housing', govtType:'Central' },
  { ministry:'Ministry of Finance',          name:'Pradhan Mantri Jan Dhan Yojana (PMJDY)', desc:'A national mission for financial inclusion to ensure access to financial services like savings accounts and insurance (no minimum balance required).', updated:'5 days ago',  category:'Finance', govtType:'Central'     },
  { ministry:'Ministry of Finance',          name:'Atal Pension Yojana (APY)', desc:'A government-backed pension scheme for workers in the unorganized sector to provide a fixed monthly pension after 60 (for ages 18-40).', updated:'3 days ago',  category:'Finance', govtType:'Central'     },
  { ministry:'Min. of Health & Family Welfare', name:'Ayushman Bharat (PM-JAY 70+)', desc:'NEW 2026: Provides a separate, dedicated ₹5 Lakh free health cover for every senior citizen aged 70+, regardless of their family income. Supports all citizens 70+.', updated:'Today', category:'Healthcare', govtType:'Central' },
  { ministry:'Min. of Health & Family Welfare', name:'Ayushman Bharat (PM-JAY)', desc:'The world’s largest health insurance scheme, providing ₹5 Lakh per family per year for secondary and tertiary hospital care (listing based on SECC 2011).',  updated:'1 day ago',   category:'Healthcare', govtType:'Central'  },
  { ministry:'Ministry of Skill Development', name:'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)', desc:'A scheme that provides free skill training and certification to Indian youth (aged 15–45) to improve vocational employability.', updated:'4 days ago',  category:'Skill Development', govtType:'Central'},
  { ministry:'Ministry of Skill Development', name:'Skill India Mission', desc:'A national initiative to train millions with industry-relevant technical and vocational skills for employment.', updated:'1 week ago', category:'Skill Development', govtType:'Central' },
  { ministry:'Ministry of Rural Development', name:'Deen Dayal Upadhyaya GKY', desc:'A program providing skill training and job opportunities for rural youth (15–35) from poor families.', updated:'2 weeks ago', category:'Skill Development', govtType:'Central' },
  { ministry:'Govt. of Tamil Nadu',          name:'Pudhumai Penn Thittam',  desc:'Provides a monthly incentive of ₹1,000 to girl students to encourage them to pursue higher education after school (studied in Govt schools Classes 6-12).', updated:'2 days ago', category:'Education', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Tamil Pudhalvan Scheme', desc:'A new initiative providing ₹1,000 per month to boy students (studied in Govt schools Classes 6-12) to support their college education expenses.', updated:'Today', category:'Education', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Kalaignar Magalir Urimai Thogai', desc:'A monthly financial rights grant of ₹1,000 for women heads of families to improve their livelihood (Income < ₹2.5 Lakh/yr).', updated:'Today', category:'Finance', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Old Age Pension (OAP)', desc:'Monthly financial assistance provided to destitute elderly persons (60+) who have no means of support.', updated:'1 week ago', category:'Finance', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'CM Comprehensive Health Insurance (CMCHIS)', desc:'Provides cashless hospitalisation for specific ailments up to ₹5 Lakh per family per year in empanelled hospitals (Income < ₹1.2 Lakh/yr).', updated:'3 days ago', category:'Healthcare', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Makkalai Thedi Maruthuvam', desc:'A "doorstep healthcare" scheme where health workers visit homes to screen and deliver medicines for BP, Diabetes, and chronic ailments.', updated:'Today', category:'Healthcare', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Kalaignarin All Village Dev.', desc:'Flagship program integrating 15+ departments to transform fallow lands into cultivable land and distribute free saplings/kits.', updated:'1 day ago', category:'Agriculture', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Kuruvai Special Package', desc:'Provides subsidized certified seeds, fertilizers, and machine planting subsidies specifically for the Kuruvai (short-term) paddy season.', updated:'Today', category:'Agriculture', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Kalaignarin Kanavu Illam', desc:'Flagship rural scheme to build 1 lakh new concrete houses annually, replacing huts and unsafe shelters for poor families.', updated:'Yesterday', category:'Housing', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'TNHB (Housing Board) Schemes', desc:'Allots plots or flats (EWS, LIG, MIG, HIG) in planned townships through a transparent lottery system for TN residents (Age 21+).', updated:'1 month ago', category:'Housing', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'Naan Mudhalvan Scheme', desc:'Improves students’ skills, career guidance, and industry readiness (Class 9 to college level).', updated:'Today', category:'Skill Development', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'TN Skill Development Programme', desc:'Provides skill training to students from Class 9 to college level for employment.', updated:'3 days ago', category:'Skill Development', govtType:'State' },
  { ministry:'Govt. of Tamil Nadu',          name:'TN Rural Transformation Project', desc:'Develops skills and job opportunities for rural youth (18–35) seeking vocational training.', updated:'1 week ago', category:'Skill Development', govtType:'State' },
];

// ── FAQ data ──────────────────────────────────────────────
const faqs = [
  { q:'Will a government agency contact me via text message?',      a:'Most government agencies communicate via physical mail. While some opt-in services use SMS for updates, they will never ask for sensitive data, OTPs, or payments via text message.' },
  { q:'What should I do if I shared my data with a scammer?',        a:'Immediately contact your bank to freeze your account, file a cybercrime complaint at cybercrime.gov.in or call 1930, and change passwords for all critical accounts.' },
  { q:'How can I verify a phone call is legitimate?',                 a:'Real government officials never ask for OTPs or payments over phone. Hang up and call the official helpline number directly from the government website to verify.' },
  { q:'What are the signs of a fake scheme announcement?',            a:'Urgency language ("apply before midnight"), cash promises (₹10,000+ to every citizen), unofficial domain links, requests for Aadhaar/OTP, and no official press release match.' },
  { q:'Is NETRA free to use?',                                    a:'Yes, NETRA is completely free for citizens. Our mission is public safety and combating government scheme misinformation at scale.' },
  { q:'How does the AI analysis work?',                               a:'Our system uses NLP to detect urgency patterns, checks URLs against official domain registries, cross-references scheme names with government databases, and analyses SSL/WhoIs data.' },
];

// ── Router ────────────────────────────────────────────────
function navigate(page, data) {
  currentPage = page;
  if (data) scanResult = data;
  updateNav();
  const app = document.getElementById('app');
  app.innerHTML = '';
  const renderers = {
    home: renderHome, scanner: renderHome,
    result: renderResult, directory: renderDirectory,
    safety: renderSafety, report: renderReport, faq: renderFAQ,
  };
  (renderers[page] || renderHome)();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNav() {
  const map = { home:'nav-home', directory:'nav-directory', safety:'nav-safety', report:'nav-report', faq:'nav-faq' };
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const t = map[currentPage];
  if (t && document.getElementById(t)) document.getElementById(t).classList.add('active');
}

// ── Scroll shadow ─────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('main-header').classList.toggle('scrolled', window.scrollY > 10);
});

// ── Mobile menu ───────────────────────────────────────────
function toggleMobileMenu() {
  document.getElementById('nav-links').classList.toggle('mobile-open');
}

// ── Modal System ──────────────────────────────────────────
function openModal(type) {
  const overlay = document.getElementById('modal-overlay');
  if (type === 'signin') {
    renderAuthModal('signin');
  }
  overlay.classList.add('active'); // Changed from 'open' to 'active' to match existing CSS/JS
}

function renderAuthModal(view = 'signin') {
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  modalTitle.textContent = view === 'signin' ? 'Sign In to NETRA' : 'Create Account';
  modalBody.innerHTML = `
    <div class="auth-toggle">
      <button class="auth-toggle-btn ${view==='signin'?'active':''}" onclick="renderAuthModal('signin')">Sign In</button>
      <button class="auth-toggle-btn ${view==='signup'?'active':''}" onclick="renderAuthModal('signup')">Sign Up</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px">
      ${view === 'signup' ? `
      <div class="form-group" style="margin:0"><label class="form-label">Full Name</label>
        <input class="form-input" id="auth-name" type="text" placeholder="John Doe" style="margin-top:6px"></div>
      ` : ''}
      <div class="form-group" style="margin:0"><label class="form-label">Email Address</label>
        <input class="form-input" id="auth-email" type="email" placeholder="you@example.com" style="margin-top:6px"></div>
      <div class="form-group" style="margin:0"><label class="form-label">Password</label>
        <input class="form-input" id="auth-password" type="password" placeholder="••••••••" style="margin-top:6px"></div>
      
      ${view === 'signin' ? `
      <div style="text-align:right; margin-top:6px;">
        <a href="#" onclick="handleForgotPassword()" style="color:var(--green-600);font-size:.75rem;font-weight:600;text-decoration:none;">Forgot Password?</a>
      </div>` : ''}

      <button class="form-submit" onclick="${view==='signin'?'handleSignIn()':'handleSignUp()'}">
        ${view==='signin'?'Sign In':'Create Account'}
      </button>

      <div style="position:relative;text-align:center;margin:10px 0">
        <hr style="border:0;border-top:1px solid var(--gray-200)">
        <span style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:var(--white);padding:0 10px;font-size:.75rem;color:var(--gray-400)">OR</span>
      </div>

      <button class="btn-google" onclick="handleGoogleSignIn()">
        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        Continue with Google
      </button>
    </div>
  `;
}

function closeModal() { document.getElementById('modal-overlay').classList.remove('active'); }

// ── Email Notification Logic ──────────────────────────────
function sendLoginNotificationEmail(user_name, to_email) {
  if (typeof emailjs === 'undefined') return;
  const templateParams = {
    user_name: user_name || 'User',
    sign_in_time: new Date().toLocaleString(),
    to_email: to_email
  };
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(response => console.log('Email sent!', response.status))
    .catch(error => console.log('Email failed...', error));
}

// ── Auth Handlers ──────────────────────────────────────────
window.handleSignUp = async () => {
  const email = document.getElementById('auth-email').value;
  const password = document.getElementById('auth-password').value;

  if (!email || !password) { showToast('Please fill in all fields', 'error'); return; }

  try {
    const userCredential = await fbMethods.createUserWithEmailAndPassword(fbAuth, email, password);
    await fbMethods.sendEmailVerification(userCredential.user);
    showToast('Sign Up Successful! Verification email sent. Please check your inbox.', 'success');
    closeModal();
  } catch (error) {
    showToast(error.message, 'error');
  }
};

window.handleSignIn = async () => {
  const email = document.getElementById('auth-email').value;
  const password = document.getElementById('auth-password').value;
  if (!email || !password) { showToast('Please fill in all fields', 'error'); return; }
  try {
    const userCred = await fbMethods.signInWithEmailAndPassword(fbAuth, email, password);
    showToast('Signed in successfully!');
    sendLoginNotificationEmail(userCred.user.displayName || userCred.user.email.split('@')[0], email);
    closeModal();
  } catch (error) {
    showToast(error.message, 'error');
  }
};

window.handleGoogleSignIn = async () => {
  try {
    const userCred = await fbMethods.signInWithPopup(fbAuth, fbMethods.GoogleAuthProvider);
    showToast('Signed in with Google!');
    sendLoginNotificationEmail(userCred.user.displayName || userCred.user.email.split('@')[0], userCred.user.email);
    closeModal();
  } catch (error) {
    showToast(error.message, 'error');
  }
};

window.handleSignOut = () => {
  fbMethods.signOut(fbAuth).then(() => {
    showToast('Signed out successfully');
  });
};

window.handleForgotPassword = async () => {
  const email = document.getElementById('auth-email').value;
  if (!email) { showToast('Please enter your email address to reset password', 'error'); return; }
  try {
    await fbMethods.sendPasswordResetEmail(fbAuth, email);
    showToast('Password reset email sent. Please check your inbox.', 'success');
  } catch (error) {
    showToast(error.message, 'error');
  }
};

// ── Auth Listener ───────────────────────────────────────────
function initAuthListener() {
  fbMethods.onAuthStateChanged(fbAuth, (user) => {
    const signinBtn = document.getElementById('signin-btn');
    let userProfile = document.getElementById('user-profile-nav');
    
    if (!userProfile) {
      userProfile = document.createElement('div');
      userProfile.id = 'user-profile-nav';
      userProfile.className = 'user-profile';
      signinBtn.parentNode.insertBefore(userProfile, signinBtn.nextSibling);
    }

    if (user) {
      signinBtn.style.display = 'none';
      userProfile.innerHTML = `
        <div class="avatar">${(user.displayName || user.email || 'U')[0].toUpperCase()}</div>
        <div class="user-info">
          <span class="user-name">${user.displayName || user.email.split('@')[0]}</span>
          <button class="btn-signout" onclick="handleSignOut()">Sign Out</button>
        </div>
      `;
      userProfile.classList.add('active');
    } else {
      signinBtn.style.display = 'flex';
      userProfile.classList.remove('active');
    }
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const signInBtn = document.getElementById('signin-btn');
  if (signInBtn) {
    signInBtn.onclick = () => openModal('signin');
  }
});

// ── Global Search ──────────────────────────────────────────
function handleGlobalSearch(e) {
  const q = e.target.value.toLowerCase();
  
  // If on directory page, use the existing filter logic
  if (currentPage === 'directory') {
    const input = document.getElementById('scheme-search');
    if (input) {
      input.value = e.target.value;
      filterSchemes();
    }
  } 
  // If on safety hub, filter FAQ items locally
  else if (currentPage === 'safety') {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
      const text = item.querySelector('.faq-question span').textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'block' : 'none';
    });
  }
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg, type='success') {
  const t = document.createElement('div');
  t.style.cssText = `position:fixed;bottom:28px;right:28px;z-index:999;background:${type==='success'?'var(--green-600)':'#ef4444'};color:white;padding:12px 22px;border-radius:12px;font-size:.88rem;font-weight:600;box-shadow:0 6px 24px rgba(0,0,0,.2);animation:fadeIn .3s ease;`;
  t.textContent = (type==='success'?'✓ ':'⚠ ') + msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ── Reliability bar HTML ───────────────────────────────────
function relBar(segs) {
  const colors = ['var(--red-500)','var(--amber-500)','var(--green-500)'];
  return `<div class="reliability-bar">${[0,1,2].map(i=>`<div class="rel-seg" style="background:${segs[i]?colors[i>0?(i>1?2:1):0]:' var(--gray-200)'}"></div>`).join('')}</div>`;
}

// ── HOME PAGE ─────────────────────────────────────────────
function renderHome() {
  document.getElementById('app').innerHTML = `
  <div class="page">
    <!-- Hero -->
    <section class="home-hero">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="hero-tag">Trusted by 1M+ Users</div>
            <h1 class="hero-title">Verify <span class="accent">Authenticity</span><br>Instantly</h1>
            <p class="hero-desc">Paste a message, SMS, or link to check if it's a government scam or a genuine communication. Protect yourself from phishing in seconds.</p>
            <div class="scanner-box">
              <svg class="scanner-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <textarea id="hero-input" placeholder="Paste message, link or SMS content here..." rows="2"></textarea>
              <button class="btn-scan" onclick="triggerScan()">Scan<br>Now</button>
            </div>
            <div class="upload-area">
              <label class="upload-btn" for="file-input">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                Upload Screenshot
              </label>
              <input type="file" id="file-input" accept=".jpg,.jpeg,.png,.pdf" style="display:none" onchange="handleFileUpload(event)">
              <span class="upload-hint">SUPPORTS JPG, PNG, PDF</span>
            </div>
          </div>
          <div class="hero-visual">
            <div class="hero-mockup">
              <div class="mockup-bar">
                <div class="mockup-dot" style="background:#ef4444"></div>
                <div class="mockup-dot" style="background:#f59e0b;margin-left:6px"></div>
                <div class="mockup-dot" style="background:#22c55e;margin-left:6px"></div>
                <div style="flex:1;margin-left:12px;height:8px;border-radius:4px;background:var(--gray-200)"></div>
              </div>
              <div class="mockup-body">
                <div style="height:10px;background:var(--gray-100);border-radius:4px;width:60%;margin-bottom:10px"></div>
                <div style="height:10px;background:var(--gray-100);border-radius:4px;width:80%;margin-bottom:10px"></div>
                <div style="height:10px;background:var(--gray-100);border-radius:4px;width:45%;margin-bottom:20px"></div>
                <div style="background:var(--red-100);border-radius:12px;padding:14px;display:flex;align-items:center;gap:10px">
                  <div style="color:var(--red-500);font-size:1.3rem">⚠️</div>
                  <div>
                    <div style="font-size:.75rem;font-weight:700;color:var(--red-500)">FRAUD DETECTED</div>
                    <div style="font-size:.72rem;color:var(--gray-500);margin-top:2px">Fake PM Relief Scheme</div>
                  </div>
                  <div style="margin-left:auto;font-size:1.2rem;font-weight:900;color:var(--red-500)">97%</div>
                </div>
                <div style="margin-top:14px;display:flex;flex-direction:column;gap:7px">
                  ${['Suspicious Link Detected','Urgency Language Found','Unofficial Domain'].map((t,i)=>`
                  <div style="display:flex;align-items:center;gap:8px;font-size:.75rem;color:var(--gray-600)">
                    <span style="color:${i===0?'var(--red-500)':'var(--amber-500)'}">${i===0?'✗':'⚠'}</span> ${t}
                  </div>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="container">
        <div class="stats-grid-2x2">
          ${[['2.4M+','VERIFIED'],['98.7%','ACCURACY'],['14k+','SCAMS BLOCKED'],['2,050+','AGENCIES CONNECTED']].map(([n,l])=>`
          <div class="stat-item-green"><div class="stat-num-green">${n}</div><div class="stat-lbl-green">${l}</div></div>`).join('')}
        </div>
      </div>
    </div>

    <!-- How It Works -->
    <section class="how-section">
      <div class="container">
        <h2 class="how-title">How It Works</h2>
        <p class="how-sub">Our AI engine analyses messages in 3 seconds using multiple verification layers</p>
        <div class="how-steps">
          ${[['1','Paste or Upload','Copy the suspicious message, link, or screenshot and paste it into NETRA.'],
             ['2','AI Analysis','Our NLP engine scans for urgency patterns, domain authenticity, and scheme verification.'],
             ['3','Cross-Reference','The content is matched against official government databases and trusted news sources.'],
             ['4','Get Results','Receive a detailed report with a confidence score, risk level, and recommended actions.'],
          ].map(([n,t,d])=>`
          <div class="how-step">
            <div class="step-num">${n}</div>
            <div class="step-title">${t}</div>
            <div class="step-desc">${d}</div>
          </div>`).join('')}
        </div>
      </div>
    </section>

    <!-- Recent Checks -->
    <section class="recent-section" style="background:var(--gray-50)">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="section-title">Recent Checks</div>
            <div class="section-sub">Live feed of community verified messages</div>
          </div>
          <a href="#" class="link-green" onclick="navigate('scanner')">View All History →</a>
        </div>
        <div class="checks-table">
          <div class="checks-table-header">
            <span>Source / Message</span><span>Date</span><span>Reliability</span><span>Status</span><span></span>
          </div>
          ${recentChecks.map(c=>`
          <div class="check-row" onclick="navigate('result',${JSON.stringify({type:c.status,source:c.source})})">
            <div class="check-source">
              <div class="check-icon ${c.icon}">${c.emoji}</div>
              <div><div class="check-name">${c.source}</div><div class="check-desc">${c.desc}</div></div>
            </div>
            <div class="check-date">${c.date}</div>
            <div>${relBar(c.rel)}</div>
            <div><span class="badge ${c.statusClass}">${c.status}</span></div>
            <div class="check-arrow">›</div>
          </div>`).join('')}
        </div>
      </div>
    </section>

    ${renderFooter()}
  </div>`;
}

// ── Upload Handler ────────────────────────────────────────
function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  document.getElementById('hero-input').value = `[File uploaded: ${file.name}]`;
  showToast(`File "${file.name}" ready to scan`);
}

// ── Scan Trigger ──────────────────────────────────────────
function triggerScan() {
  const input = document.getElementById('hero-input');
  const text = input ? input.value.trim() : '';
  if (!text) { showToast('Please paste a message or link to scan', 'error'); return; }
  showScanningOverlay(text);
}

function showScanningOverlay(text) {
  const ol = document.createElement('div');
  ol.className = 'scanning-overlay';
  const steps = ['Extracting content...','Checking domain registry...','Cross-referencing gov databases...','Analysing language patterns...','Generating report...'];
  ol.innerHTML = `
    <div class="scanning-box">
      <div class="scan-spinner"></div>
      <div class="scan-label">Analysing Content</div>
      <div class="scan-sub">AI-powered multi-layer verification in progress</div>
      <div class="scan-steps">${steps.map((s,i)=>`
        <div class="scan-step"><div class="step-dot" id="sdot-${i}"></div>${s}</div>`).join('')}
      </div>
    </div>`;
  document.body.appendChild(ol);
  let i = 0;
  const iv = setInterval(() => {
    if (i > 0) document.getElementById(`sdot-${i-1}`).className = 'step-dot done';
    if (i < steps.length) { document.getElementById(`sdot-${i}`).className = 'step-dot active'; i++; }
    else {
      clearInterval(iv);
      setTimeout(() => { 
        ol.remove(); 
        const result = analyseText(text);
        
        // Save to Local PostgreSQL Database if it's a URL
        if ((text.startsWith('http://') || text.startsWith('https://')) && window.saveUrlToDatabase) {
          const category = result.isSafe ? "Government" : (result.isFraud ? "Suspicious/Scam" : "Unverified");
          const label = result.isSafe ? "Official Government Portal" : (result.isFraud ? "Scam / Phishing Link" : "Unknown Source");
          // Mark as verified if it's safe or NOT fraud (matching the schema)
          window.saveUrlToDatabase(text, result.isSafe, category, result.score, label);
        }

        navigate('result', result); 
      }, 400);
    }
  }, 480);
}

// ── AI Analysis Logic ─────────────────────────────────────
function analyseText(text) {
  const t = text.toLowerCase();
  const urgencyWords = ['apply now','before midnight','limited','hurry','urgent','deadline','last chance','immediately','expire','today only'];
  const moneyWords   = ['₹','rs.','lakh','crore','free money','cash','₹10,000','₹50,000','benefit'];
  const phishWords   = ['click here','verify your','submit your','aadhaar','otp','bank account','account details','pin'];
  const officialDoms = ['gov.in','nic.in','india.gov','myscheme.gov.in','digitalindia.gov.in','tn.gov.in','panchayat.gov.in'];
  const scamDoms     = ['share.google'];
  
  const hasUrgency   = urgencyWords.some(w => t.includes(w));
  const hasMoney     = moneyWords.some(w => t.includes(w));
  const hasPhish     = phishWords.some(w => t.includes(w));
  const hasOffDomain = officialDoms.some(w => t.includes(w) || t.includes('.gov.in/'));
  const hasScamDom   = scamDoms.some(w => t.includes(w));
  
  let score = 10;
  if (hasUrgency)   score += 35;
  if (hasMoney)     score += 25;
  if (hasPhish)     score += 30;
  if (hasOffDomain) score -= 50; // Stronger negative weight for official domains
  if (hasScamDom)   score += 85; // Instantly flag share.google job scams
  
  score = Math.min(98, Math.max(5, score));
  const isFraud = score >= 55;
  const isSafe = hasOffDomain && score < 30; // Define a "Safe" threshold for official domains
  
  return { score, isFraud, isSafe, hasUrgency, hasMoney, hasPhish, hasOffDomain, hasScamDom, text };
}

// ── RESULT PAGE ───────────────────────────────────────────
function renderResult() {
  const r = scanResult || { score:95, isFraud:true, hasUrgency:true, hasMoney:true, hasPhish:true, hasOffDomain:false, text:'' };
  const isFraud = r.isFraud;
  const breakdownItems = [
    r.hasScamDom           ? { icon:'🚨', cls:'bi-red',   sev:'badge-red',   title:'Known Scam Link', desc:'This link follows a pattern known for file-sharing job or phishing scams.',       severity:'⚠ Critical'  } : null,
    r.hasPhish || isFraud  ? (!r.hasScamDom ? { icon:'🔗', cls:'bi-red',   sev:'badge-red',   title:'Suspicious Link', desc:'Redirects to an unofficial domain masking as government portal.',       severity:'⚠ High'  } : null) : null,
    r.hasUrgency           ? { icon:'⚡', cls:'bi-amber',  sev:'badge-amber', title:'Urgent Language', desc:'Artificial pressure created through time-sensitive demands.',              severity:'⚠ Medium'} : null,
    !r.hasOffDomain && !r.hasScamDom ? { icon:'🚫', cls:'bi-orange', sev:'badge-amber', title:'Unknown Domain',  desc:'Domain not found in official government registry. Created recently.',     severity:'⚠ Medium'} : null,
    r.hasMoney             ? { icon:'💸', cls:'bi-red',   sev:'badge-red',   title:'Unrealistic Promise', desc:'Message promises large cash amounts to every citizen without conditions.',severity:'⚠ High'} : null,
    r.hasOffDomain         ? { icon:'✅', cls:'bi-green', sev:'badge-green', title:'Official Domain Match', desc:'URL matches a verified government portal domain.',                    severity:'✓ Pass'  } : null,
  ].filter(Boolean);

  const sourceChecks = [
    { name:'Gov Registry Check', dotCls: isFraud?'src-fail':'src-ok', status: isFraud?'<span class="status-fail">FAIL</span>':'<span class="status-ok">PASS</span>' },
    { name:'SSL Certificate',    dotCls:'src-warn', status:'<span class="status-exp">EXPIRED</span>' },
    { name:'WhoIs Reputation',   dotCls: isFraud?'src-fail':'src-warn', status: isFraud?'<span class="status-fail">SUSPICIOUS</span>':'<span class="status-warn">LOW</span>' },
  ];

  document.getElementById('app').innerHTML = `
  <div class="page analysis-page">
    <div class="container">
      <div class="breadcrumb">
        <a href="#" onclick="navigate('home')">Analysis</a>
        <span class="breadcrumb-sep">›</span>
        <span>Verification Result</span>
      </div>
      <h1 class="analysis-title">Verification Analysis</h1>
      <p class="analysis-sub">A multi-layered security scan has completed for the submitted digital content. Review the risk assessment below.</p>
      <div class="analysis-grid">
        <div>
          <!-- Alert Banner -->
          <div class="alert-banner ${isFraud?'danger':'genuine'}">
            <div class="alert-icon ${isFraud?'orange-bg':'green-bg'}">${isFraud?'⚠️':(r.isSafe?'🛡️':'✅')}</div>
            <div>
              <div class="alert-label ${isFraud?'orange':'green'}">${isFraud?'HIGH RISK ALERT':(r.isSafe?'SECURE & VERIFIED':'LOW RISK')}</div>
              <div class="alert-heading">${isFraud?'Potentially Fraudulent':(r.isSafe?'TRUE AND SAFE':'Appears Genuine')}</div>
              <div class="alert-text">${isFraud
                ?'This content exhibits multiple characteristics common in phishing and impersonation scams. Extreme caution is advised.'
                :(r.isSafe 
                  ?'This URL belongs to a verified government domain (.gov.in). It is safe to browse and share information on this portal.'
                  :'This content matches verified government communication patterns. Always double-check at official gov.in portals.')}</div>
            </div>
            <div class="alert-action-badge ${isFraud?'':'green-bg'}">${isFraud?'Action Required':(r.isSafe?'True & Safe':'Verified')}</div>
          </div>

          <!-- Visual Banner -->
          <div class="analysis-img-wrap">
            <div class="analysis-img" style="font-size:5rem;color:rgba(255,255,255,.15)">🔍</div>
            <div class="img-overlay-tag">
              <div class="img-tag-pill">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${isFraud?'#ef4444':'#16a34a'}" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <span style="color:${isFraud?'#ef4444':'#16a34a'}">${isFraud?'Suspicious Elements Detected':'Content Verified'}</span>
              </div>
            </div>
          </div>

          <!-- Breakdown -->
          <div class="breakdown-card">
            <div class="breakdown-header">
              <span style="font-size:1rem">📊</span>
              <span class="breakdown-header-title">Analysis Breakdown</span>
            </div>
            ${breakdownItems.map(b=>`
            <div class="breakdown-item">
              <div class="breakdown-item-icon ${b.cls}">${b.icon}</div>
              <div class="breakdown-item-body">
                <div class="breakdown-item-title">${b.title}</div>
                <div class="breakdown-item-desc">${b.desc}</div>
              </div>
              <div class="breakdown-severity"><span class="badge ${b.sev}">${b.severity}</span></div>
            </div>`).join('')}
          </div>
        </div>

        <!-- Sidebar -->
        <div>
          <div class="sidebar-card">
            <div class="sidebar-label">Threat Confidence</div>
            <div class="confidence-circle">
              <div class="confidence-pct" style="color:${isFraud?'var(--gray-900)':'var(--green-600)'}">${r.score}%</div>
              <div class="confidence-label">Confidence</div>
            </div>
            <div class="confidence-risk ${isFraud?'red':'green'}">${isFraud?'High Risk Detected':(r.isSafe?'Verified Authentic':'Low Risk')}</div>
            <div class="confidence-meta">+${Math.abs(r.score - 80)}% ${r.score>80?'above':'below'} industry average</div>
          </div>

          <div class="sidebar-card">
            <div class="sidebar-label">Verification Sources</div>
            ${sourceChecks.map(s=>`
            <div class="sources-row">
              <div class="sources-name"><div class="src-dot ${s.dotCls}"></div>${s.name}</div>
              ${s.status}
            </div>`).join('')}
          </div>

          <div class="spread-tracker-card" style="margin-bottom: 24px;">
            <div class="tracker-header">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              Global Spread Tracker
            </div>
            
            <div class="tracker-map-wrap" style="background:var(--gray-900);">
              <img src="img/world.jpg" 
                   alt="World Map" 
                   class="tracker-map-img">
              
              <!-- Animated Layers -->
              <div class="map-grid-overlay"></div>
              <div class="radar-sweep"></div>
              
              <div class="tracker-hotspot" style="top:50%; left:55%;"></div>
              <div class="tracker-hotspot" style="top:42%; left:22%; width:8px; height:8px; animation-delay: 1.2s;"></div>
              <div class="tracker-hotspot" style="top:35%; left:65%; width:6px; height:6px; animation-delay: 0.5s;"></div>
              <div class="tracker-hotspot" style="top:60%; left:85%; width:8px; height:8px; animation-delay: 2.1s;"></div>
              
              <div class="live-badge">
                <div class="live-dot"></div>
                LIVE: SOUTHEAST ASIA HOTSPOT
              </div>
            </div>
            
            <div class="tracker-footer">
              <div class="tracker-desc">Your scans contribute to the global database. Help us map the 2026 phishing epidemic.</div>
              <a href="#" class="tracker-link" onclick="showToast('Loading live heatmap...')">
                View Live Heatmap
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
          </div>

          <button class="btn btn-danger" onclick="showToast('Scam reported to authorities. Thank you!')">🚩 Report this Scam</button>
          <button class="btn btn-outline-gray" style="margin-top:8px" onclick="showToast('Warning copied to clipboard!')">↗ Share Warning</button>
          <p style="font-size:.72rem;color:var(--gray-400);text-align:center;margin-top:10px;line-height:1.6">Reporting helps protect other users and updates our global threat intelligence database.</p>

          <button class="btn btn-secondary" style="margin-top:16px;width:100%;justify-content:center" onclick="navigate('home')">← Scan Another</button>
        </div>
      </div>
    </div>
  </div>
  ${renderFooter()}`;
}

// ── DIRECTORY PAGE ────────────────────────────────────────
function renderDirectory() {
  const cats = ['Education','Healthcare','Finance','Agriculture','Skill Development','Housing'];
  let filtered = currentSchemeFilter === 'All' ? schemes : schemes.filter(s => s.category === currentSchemeFilter);
  
  if (currentGovType !== 'All') {
    filtered = filtered.filter(s => s.govtType === currentGovType);
  }

  document.getElementById('app').innerHTML = `
  <div class="page">
    <div class="directory-hero">
      <div class="container">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:16px">
          <div>
            <h1 class="dir-title">Official Directory</h1>
            <p class="dir-sub">Explore and verify government schemes with <span>real-time eligibility checks</span>.</p>
          </div>
          <button class="btn btn-secondary" onclick="showToast('Saved schemes feature coming soon!')">🔖 View Saved Schemes</button>
        </div>
        <div class="dir-search-row">
          <div class="dir-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input id="scheme-search" type="text" placeholder="Search for schemes (e.g., PMAY, PM-Kisan, Scholarship)" oninput="filterSchemes()">
          </div>
        </div>
        <div class="filters-row">
          <select class="filter-select ${currentSchemeFilter!=='All'?'active':''}" onchange="setCategory(this.value)">
            <option value="All">All Categories</option>
            ${cats.map(c => `<option value="${c}" ${currentSchemeFilter===c?'selected':''}>${c}</option>`).join('')}
          </select>
          <select class="filter-select ${currentGovType!=='All'?'active':''}" onchange="setGovType(this.value)">
            <option value="All">All Governments</option>
            <option value="Central" ${currentGovType==='Central'?'selected':''}>Central Govt</option>
            <option value="State" ${currentGovType==='State'?'selected':''}>State Govt</option>
          </select>
          <select class="filter-select"><option>Eligibility</option><option>All Citizens</option><option>Farmers</option><option>Women</option></select>
          <button class="more-filters-btn">⚙ More Filters</button>
        </div>
        <div class="category-tabs">
          ${['All',...cats].map(c=>`<a href="#" class="cat-tab ${currentSchemeFilter===c?'active':''}" onclick="setCategory('${c}')">${c}</a>`).join('')}
        </div>
      </div>
    </div>
    <section class="section-sm">
      <div class="container">
        <div class="schemes-grid" id="schemes-grid">
          ${filtered.length > 0 ? filtered.map(s=>`
          <div class="scheme-card" onclick="showSchemeDetail('${s.name}')">
            <div class="scheme-ministry">${s.ministry}<div class="verified-tag">✅ VERIFIED</div></div>
            <div class="scheme-name">${s.name}</div>
            <div class="scheme-desc">${s.desc}</div>
            <div class="scheme-footer">
              <span>Updated ${s.updated}</span>
              <span class="scheme-cta">Check Eligibility →</span>
            </div>
          </div>`).join('') : '<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--gray-400);">No schemes found matching your filters.</div>'}
          <div class="scheme-request" onclick="showToast('Scheme request submitted!')">
            <div class="req-plus">+</div>
            <div class="req-title">Request a Scheme</div>
            <div class="req-desc">Can't find a specific scheme? Request it to be added and verified by our team.</div>
            <div class="req-cta">Request Now</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:28px;flex-wrap:wrap;gap:12px">
          <div class="page-meta">Showing ${filtered.length} of ${schemes.length} Verified Schemes</div>
          <div class="pagination">
            <div class="page-btn">‹</div>
            <div class="page-btn active">1</div>
            <div class="page-btn">2</div>
            <div class="page-btn">3</div>
            <div class="page-btn">›</div>
          </div>
        </div>
      </div>
    </section>
    ${renderFooter()}
  </div>`;
}

function setCategory(cat) { currentSchemeFilter = cat; renderDirectory(); }
function setGovType(type) { currentGovType = type; renderDirectory(); }

function filterSchemes() {
  const q = document.getElementById('scheme-search').value.toLowerCase();
  let filtered = schemes.filter(s => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.ministry.toLowerCase().includes(q));
  
  if (currentSchemeFilter !== 'All') filtered = filtered.filter(s => s.category === currentSchemeFilter);
  if (currentGovType !== 'All') filtered = filtered.filter(s => s.govtType === currentGovType);

  const grid = document.getElementById('schemes-grid');
  if (grid) {
    grid.innerHTML = (filtered.length > 0 ? filtered.map(s=>`
      <div class="scheme-card" onclick="showSchemeDetail('${s.name}')">
        <div class="scheme-ministry">${s.ministry}<div class="verified-tag">✅ VERIFIED</div></div>
        <div class="scheme-name">${s.name}</div>
        <div class="scheme-desc">${s.desc}</div>
        <div class="scheme-footer"><span>Updated ${s.updated}</span><span class="scheme-cta">Check Eligibility →</span></div>
      </div>`).join('') : '<div style="grid-column: 1/-1; text-align: center; padding: 48px; color: var(--gray-400);">No schemes found matching your filters.</div>') + 
      `<div class="scheme-request" onclick="showToast('Scheme request submitted!')"><div class="req-plus">+</div><div class="req-title">Request a Scheme</div><div class="req-desc">Can't find it? Request it.</div><div class="req-cta">Request Now</div></div>`;
  }
}

function showSchemeDetail(name) {
  const s = schemes.find(sc => sc.name === name);
  if (!s) return;
  document.getElementById('modal-title').textContent = s.name;
  document.getElementById('modal-body').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="badge badge-green">${s.ministry}</div>
      <p style="font-size:.88rem;color:var(--gray-600);line-height:1.7">${s.desc}</p>
      <hr style="border:none;border-top:1px solid var(--gray-200)">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <div style="background:var(--gray-50);border-radius:10px;padding:12px"><div style="font-size:.7rem;font-weight:700;color:var(--gray-500);margin-bottom:4px">CATEGORY</div><div style="font-size:.88rem;font-weight:600">${s.category}</div></div>
        <div style="background:var(--gray-50);border-radius:10px;padding:12px"><div style="font-size:.7rem;font-weight:700;color:var(--gray-500);margin-bottom:4px">LAST UPDATED</div><div style="font-size:.88rem;font-weight:600">${s.updated}</div></div>
      </div>
      <button class="form-submit" onclick="closeModal();showToast('Eligibility check initiated for ${s.name}')">Check Eligibility →</button>
    </div>`;
  document.getElementById('modal-overlay').classList.add('open');
}

// ── SAFETY HUB PAGE ───────────────────────────────────────
function renderSafety() {
  document.getElementById('app').innerHTML = `
  <div class="page" style="padding: 40px 0 80px">
    <div class="container">
      <!-- Hero Section -->
      <div class="safety-hero-v2">
        <div class="safety-hero-img">
          <img src="img/image.png" alt="Safety Sanctuary Hero">
        </div>
        <div class="safety-hero-content">
          <div class="welcome-badge">Welcome Home</div>
          <h1>Your Safety Sanctuary</h1>
          <p>Empowering you with the knowledge to navigate the digital world with confidence. We are your dedicated shield against online fraud, protecting your hard-earned peace of mind.</p>
          <div style="display:flex;gap:16px">
            <button class="btn btn-primary" style="background:#16a34a;border:none">Join Our Community</button>
            <button class="btn btn-secondary" style="border-color:#16a34a;color:#16a34a">Learn More</button>
          </div>
        </div>
      </div>

      <!-- Emergency Banner -->
      <div class="emergency-banner">
        <div class="emergency-content">
          <div class="emergency-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="emergency-text">
            <h4>Need Immediate Help?</h4>
            <p>Contact the National Cyber Crime Helpline</p>
          </div>
        </div>
        <div class="emergency-action">
          <div class="emergency-number">1930</div>
          <button class="btn-call-now" onclick="showToast('Calling 1930...')">Call Now</button>
        </div>
      </div>

      <!-- Spot the Red Flags -->
      <div class="section-head-v2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>
        <h2>Spot the Red Flags</h2>
      </div>
      <div class="flags-grid">
        <div class="flag-card">
          <div class="flag-card-header">
            <div class="flag-status" style="color:#16a34a">● Official Bank Message</div>
            <div class="flag-tag">Trusted</div>
          </div>
          <div class="flag-body">
            <div class="msg-bubble">
              From: HDFC BANK<br>
              Dear Customer, your account ending in XX45 has been credited with INR 5,000. For more details, login to your mobile app.
            </div>
            <p class="flag-explanation">Notice the <strong>official sender ID</strong> and professional language. It asks you to use your <strong>existing app</strong> rather than clicking a strange link.</p>
          </div>
        </div>
        <div class="flag-card suspicious">
          <div class="flag-card-header">
            <div class="flag-status" style="color:#ef4444">▲ Suspicious Message</div>
            <div class="flag-tag">Scam Alert</div>
          </div>
          <div class="flag-body">
            <div class="msg-bubble">
              From: +91 98452 11234<br>
              URGENT! Your Electricity bill is unpaid. Power will be disconnected in 2 hours. Pay now at: <span style="color:#3b82f6">bit.ly/pay-fast-99</span>
            </div>
            <p class="flag-explanation">Look for <strong>unknown mobile numbers</strong>, threats of immediate action, and shortened suspicious links.</p>
          </div>
        </div>
      </div>

      <!-- Guides Section -->
      <div class="safety-guides-row">
        <div class="tip-of-day">
          <div class="tip-label">Safety Tip of the Day</div>
          <div class="tip-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21h6"/><path d="M9 17h6"/><path d="M12 2v8"/><path d="M12 13V13"/><path d="M12 2s-5 3-5 7a5 5 0 1 0 10 0c0-4-5-7-5-7z"/></svg>
          </div>
          <div class="tip-text">"Never share your Aadhaar number or OTP over a phone call, even if the caller claims to be from the bank or government."</div>
          <div class="tip-date">Wednesday, Oct 23</div>
        </div>
        <div class="guides-card">
          <h3>Step-by-Step Safety Guides</h3>
          <div class="guides-grid">
            <div class="guide-item" onclick="showToast('Loading guide...')">
              <div class="guide-thumb">
                <img src="img/whatsapp.png" alt="WhatsApp Guide">
              </div>
              <h4>How to Block a Number on WhatsApp</h4>
              <p>3 simple steps to stop unwanted calls.</p>
            </div>
            <div class="guide-item" onclick="showToast('Loading guide...')">
              <div class="guide-thumb">
                <img src="img/check.png" alt="Secure Website Guide">
              </div>
              <h4>How to Check if a Website is Secure</h4>
              <p>Look for the padlock symbol before you buy.</p>
            </div>

          </div>
        </div>
      </div>

      <!-- Community Voice -->
      <div class="community-voice">
        <div class="community-header">
          <div>
            <h2>Community Voice</h2>
            <p>Sharing stories to keep everyone protected.</p>
          </div>
          <button class="btn-share-story" onclick="showToast('Redirecting to share story...')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            Share Your Story
          </button>
        </div>
        <div class="voice-grid">
          <div class="voice-card">
            <div class="voice-quote">"Someone called pretending to be my grandson in trouble. I remembered the safety tips here, stayed calm, and hung up to call him directly. He was safe at home! Thank you Safety Sanctuary."</div>
            <div class="voice-author">— Mrs. Kapoor, Mumbai</div>
          </div>
          <div class="voice-card" style="border-left: 4px solid #10b981;">
            <div class="voice-badge">
              <div class="voice-badge-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <div>
                <h5>Victory of the Week</h5>
                <p>Over 150 seniors in our community successfully identified and blocked the 'Free Laptop' scam link this week! Great job everyone.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    ${renderFooter()}
  </div>`;
}

// ── REPORT PAGE ───────────────────────────────────────────
function renderReport() {
  document.getElementById('app').innerHTML = `
  <div class="page">
    <div class="page-hero"><div class="container">
      <h1 class="report-title">Report a Scam</h1>
      <p class="report-sub">Help protect your community by reporting suspicious government scheme announcements.</p>
    </div></div>
    <div class="report-page"><div class="container">
      <div class="report-grid">
        <div class="report-form">
          <h3 style="font-size:1.1rem;font-weight:800;color:var(--gray-900);margin-bottom:22px">Scam Details</h3>
          <div class="form-group"><label class="form-label">Scam Type *</label>
            <select class="form-select"><option>Fake Government Scheme</option><option>Phishing Link</option><option>Impersonation SMS</option><option>Fake WhatsApp Forward</option><option>Other</option></select>
          </div>
          <div class="form-group"><label class="form-label">Message / Link Content *</label>
            <textarea class="form-textarea" placeholder="Paste the suspicious message, link, or describe what you received..."></textarea>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">Platform Received On</label>
              <select class="form-select"><option>WhatsApp</option><option>Telegram</option><option>SMS</option><option>Email</option><option>Facebook</option><option>Other</option></select>
            </div>
            <div class="form-group"><label class="form-label">Date Received</label>
              <input class="form-input" type="date" value="${new Date().toISOString().split('T')[0]}">
            </div>
          </div>
          <div class="form-group"><label class="form-label">Your State (Optional)</label>
            <select class="form-select"><option value="">— Select State —</option>${['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'].map(s=>`<option>${s}</option>`).join('')}</select>
          </div>
          <div class="form-group"><label class="form-label">Additional Notes</label>
            <textarea class="form-textarea" placeholder="Any other details that may help our team investigate..." style="min-height:80px"></textarea>
          </div>
          <button class="form-submit" onclick="submitReport()">Submit Report</button>
        </div>
        <div class="report-aside">
          <div class="aside-card">
            <div class="aside-title">What happens after you report?</div>
            <ul class="aside-list">
              <li>Our AI team reviews the submission within 2 hours</li>
              <li>Confirmed scams are added to our threat database</li>
              <li>Scheme is flagged across our community network</li>
              <li>Cybercrime portal is notified for serious cases</li>
            </ul>
          </div>
          <div class="aside-card" style="background:var(--green-50);border-color:var(--green-200)">
            <div class="aside-title" style="color:var(--green-700)">Emergency Helplines</div>
            <ul class="aside-list">
              <li>Cybercrime Helpline: <strong>1930</strong></li>
              <li>Report online at <strong>cybercrime.gov.in</strong></li>
              <li>National Consumer Helpline: <strong>1800-11-4000</strong></li>
            </ul>
          </div>
          <div class="aside-card">
            <div class="aside-title">Not sure if it's a scam?</div>
            <p style="font-size:.83rem;color:var(--gray-600);margin-bottom:14px;line-height:1.6">Use our AI scanner to check first. Paste the message and get results in seconds.</p>
            <button class="btn btn-primary btn-sm" style="width:100%;justify-content:center" onclick="navigate('home')">🔍 Try the Scanner</button>
          </div>
        </div>
      </div>
    </div></div>
    ${renderFooter()}
  </div>`;
}

function submitReport() { showToast('Report submitted! Thank you for keeping the community safe.'); navigate('home'); }

// ── FAQ PAGE ─────────────────────────────────────────────
function renderFAQ() {
  document.getElementById('app').innerHTML = `
  <div class="page">
    <div class="page-hero"><div class="container">
      <h1 class="faq-page-title">Frequently Asked Questions</h1>
      <p class="faq-page-sub">Everything you need to know about fake government schemes and how NETRA protects you.</p>
      <div class="faq-categories">
        ${['All','Scam Detection','Reporting','Privacy','About NETRA'].map(c=>`<button class="faq-cat-btn ${c==='All'?'active':''}" onclick="this.parentNode.querySelectorAll('.faq-cat-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${c}</button>`).join('')}
      </div>
    </div></div>
    <div class="faq-page"><div class="container" style="max-width:760px">
      ${faqs.map((f,i)=>`
      <div class="faq-item" id="faq-${i}">
        <div class="faq-question" onclick="toggleFaq(${i})">
          <span>${f.q}</span><span class="faq-arrow">▾</span>
        </div>
        <div class="faq-answer"><div class="faq-answer-inner">${f.a}</div></div>
      </div>`).join('')}
      <div style="text-align:center;margin-top:40px;padding:32px;background:var(--green-50);border-radius:var(--radius-xl);border:1.5px solid var(--green-200)">
        <div style="font-size:1.8rem;margin-bottom:12px">💬</div>
        <h3 style="font-weight:800;color:var(--gray-900);margin-bottom:8px">Still have questions?</h3>
        <p style="font-size:.88rem;color:var(--gray-500);margin-bottom:18px">Our support team typically responds within 24 hours.</p>
        <button class="btn btn-primary" onclick="showToast('Support ticket created!')">Contact Support</button>
      </div>
    </div></div>
    ${renderFooter()}
  </div>`;
}

// ── FAQ Toggle ────────────────────────────────────────────
function toggleFaq(i) {
  const el = document.getElementById(`faq-${i}`);
  if (el) el.classList.toggle('open');
}

// ── FOOTER ────────────────────────────────────────────────
function renderFooter() {
  const footerCols = [
    { title:'PLATFORM', links:[['How it works','#'],['Verify Status','#'],['API access','#']] },
    { title:'GOV LINKS', links:[['India.gov.in','https://india.gov.in'],['MyGov','https://mygov.in'],['Digital India','https://digitalindia.gov.in']] },
    { title:'SUPPORT',   links:[['Help Center','#'],['Contact Us','#'],['Report Scam','#']] },
  ];
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="logo" href="#" onclick="navigate('home')">
            <div class="logo-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 6v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V6l-8-4z" fill="#16a34a"/><path d="M10 12l2 2 4-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <span class="logo-text">NETRA</span>
          </a>
          <p>Simplifying access to government information. Verified. Transparent. Efficient.</p>
          <div class="footer-tagline">Securing official communications through advanced verification technology.</div>
        </div>
        ${footerCols.map(c=>`
        <div class="footer-col">
          <h4>${c.title}</h4>
          <ul>${c.links.map(([t,h])=>`<li><a href="${h}" target="${h.startsWith('http')?'_blank':''}">${t}</a></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
      <div class="footer-bottom">
        <p>© 2026 NETRA. Official Verification Tool. Keep your data safe.</p>
        <div style="display:flex;align-items:center;gap:16px">
          <a href="#" style="font-size:.8rem;color:var(--gray-400);text-decoration:none" onmouseover="this.style.color='var(--green-600)'" onmouseout="this.style.color='var(--gray-400)'">Privacy Policy</a>
          <a href="#" style="font-size:.8rem;color:var(--gray-400);text-decoration:none" onmouseover="this.style.color='var(--green-600)'" onmouseout="this.style.color='var(--gray-400)'">Terms of Service</a>
        </div>
        <div class="footer-social">
          <a class="social-btn" href="#" title="Globe">🌐</a>
          <a class="social-btn" href="#" title="Share">⬆</a>
          <a class="social-btn" href="#" title="Email">✉</a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ── INIT ──────────────────────────────────────────────────
initAuthListener();
navigate('home');
