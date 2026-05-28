/**
 * StreetSafe - Premium Personal Safety Frontend Prototype State Engine
 * fully self-contained state controller, canvas coordinate plotter, hold-to-sos triggers,
 * and live cyber monitoring logging console.
 */

// ==========================================================================
// 1. Initial State & Data Store (Prepopulated with 20 alerts & contacts)
// ==========================================================================
const state = {
  activeScreen: 'screen-splash',
  isLoggedIn: false,
  sosTriggered: false,
  silentAlertActive: false,
  gpsSimulationActive: false,
  gpsStep: 0,
  activeFilter: 'all',
  
  // Theme gradients hue controllers (preset CSS configurations)
  currentTheme: 'violet',
  themePresets: {
    violet: { h1: 271, s1: '91%', l1: '65%', h2: 340, s2: '82%', l2: '59%' },
    ocean:  { h1: 196, s1: '90%', l1: '50%', h2: 262, s2: '80%', l2: '50%' },
    sunset: { h1: 350, s1: '90%', l1: '55%', h2: 20,  s2: '90%', l2: '55%' },
    emerald:{ h1: 142, s1: '70%', l1: '45%', h2: 190, s2: '80%', l2: '40%' },
    cyber:  { h1: 230, s1: '20%', l1: '15%', h2: 230, s2: '15%', l2: '8%' }
  },

  // Personal Safe profile sheet details
  profile: {
    name: "Ananya Sharma",
    email: "ananya.sharma@email.com",
    address: "Park Street Crossing, Building 14, Kolkata",
    bloodGroup: "A+",
    dob: "2002-04-12",
    completedTrips: 247,
    reportsCount: 12
  },

  // Emergency Safety Circle Contacts
  contacts: [
    { id: 'mom', name: 'Mom', phone: '+91 98765 43210', relation: 'green', starred: true, x: 60, y: 220 },
    { id: 'dad', name: 'Dad', phone: '+91 98765 43211', relation: 'blue', starred: true, x: 260, y: 90 },
    { id: 'sister', name: 'Priya (Sister)', phone: '+91 98765 43212', relation: 'pink', starred: false, x: 190, y: 280 }
  ],

  // Live player GPS dynamic coordinates positions
  userPos: { x: 110, y: 140 },
  gpsPath: [
    { name: "Park Street Metro, Kolkata", x: 110, y: 140 },
    { name: "Park Street Crossing", x: 155, y: 175 },
    { name: "Camac Street Jn", x: 200, y: 210 },
    { name: "Theatre Road Jn", x: 240, y: 260 },
    { name: "AJC Bose Road, Kolkata", x: 275, y: 310 }
  ],

  // Prepopulated incident safety radar feed database (Exactly 20 incidents)
  incidents: [
    { id: 1, type: 'Suspicious Activity', time: '10m ago', location: 'Park Street Metro gate 1', details: 'Unidentified person loitering near metro gate for extended periods.', severity: 'high', proximity: 0.2, reports: 4 },
    { id: 2, type: 'Poor Lighting', time: '40m ago', location: 'Camac Street lane', details: 'Streetlights out for a 200m stretch. Extremely dark corridor.', severity: 'medium', proximity: 0.4, reports: 12 },
    { id: 3, type: 'Suspicious Activity', time: '1h ago', location: 'Park Street Metro gate 2', details: 'Loitering individuals shadowing pedestrian crossings.', severity: 'high', proximity: 0.3, reports: 8 }, // Same locality as 1
    { id: 4, type: 'Harassment', time: '2h ago', location: 'Howrah Station bus stand', details: 'Group pass-by verbal catcalling reported.', severity: 'high', proximity: 3.5, reports: 9 },
    { id: 5, type: 'Road Blocked', time: '3h ago', location: 'Bowbazar alley crossing', details: 'Construction debris blocking central pedestrian walkway.', severity: 'low', proximity: 1.8, reports: 2 },
    { id: 6, type: 'Poor Lighting', time: '4h ago', location: 'Park Street Lane 4', details: 'Flickering lamps causing major dark shadows.', severity: 'medium', proximity: 0.5, reports: 8 }, // Same locality as 1
    { id: 7, type: 'Other Threat', time: '5h ago', location: 'Sealdah Metro Exit A', details: 'Stray canine gathering active. Aggressive behaviour reported.', severity: 'low', proximity: 2.5, reports: 3 },
    { id: 8, type: 'Harassment', time: '6h ago', location: 'Salt Lake Sector V', details: 'Shadowing vehicle trailing lone walker reported.', severity: 'high', proximity: 5.2, reports: 7 },
    { id: 9, type: 'Road Blocked', time: '8h ago', location: 'MG Road crossing', details: 'Minor traffic gridlock blocking quick pathways.', severity: 'low', proximity: 1.1, reports: 1 },
    { id: 10, type: 'Suspicious Activity', time: '10h ago', location: 'Howrah Bridge entry', details: 'Suspicious unattended baggage spotted at pedestrian zone.', severity: 'high', proximity: 3.2, reports: 15 },
    { id: 11, type: 'Poor Lighting', time: '12h ago', location: 'Gariahat Market lane', details: 'No active lamps. Completely dark lane.', severity: 'medium', proximity: 4.8, reports: 14 },
    { id: 12, type: 'Harassment', time: '14h ago', location: 'Park Street, outside mall', details: 'Active verbal altercation on sidewalk.', severity: 'medium', proximity: 0.6, reports: 6 }, // Same locality as 1
    { id: 13, type: 'Other Threat', time: '16h ago', location: 'Kolkata Airport gate 3', details: 'Unauthorized individuals attempting taxi solicitation.', severity: 'low', proximity: 12.0, reports: 3 },
    { id: 14, type: 'Road Blocked', time: '18h ago', location: 'Camac Street Crossing', details: 'Water logging on low road paths.', severity: 'medium', proximity: 0.5, reports: 11 },
    { id: 15, type: 'Suspicious Activity', time: '20h ago', location: 'Hatibagan crossing', details: 'Suspicious vehicle parked with obscured license plate.', severity: 'medium', proximity: 6.0, reports: 4 },
    { id: 16, type: 'Poor Lighting', time: '1d ago', location: 'College Street library lane', details: 'Damp narrow dark street stretch.', severity: 'medium', proximity: 2.2, reports: 16 },
    { id: 17, type: 'Harassment', time: '1d ago', location: 'Howrah Station platform 4', details: 'Unauthorized hawkers crowd tailing travelers.', severity: 'medium', proximity: 3.4, reports: 5 },
    { id: 18, type: 'Other Threat', time: '2d ago', location: 'Salt Lake Sector III', details: 'Erratic driving reports on pathways.', severity: 'low', proximity: 5.0, reports: 2 },
    { id: 19, type: 'Suspicious Activity', time: '2d ago', location: 'Sealdah Flyover underpass', details: 'Group loitering inside underpass zone.', severity: 'high', proximity: 2.8, reports: 11 },
    { id: 20, type: 'Poor Lighting', time: '3d ago', location: 'New Alipore crossing', details: 'Isolated dark walkway stretch.', severity: 'medium', proximity: 7.2, reports: 9 }
  ]
};

// ==========================================================================
// 2. DOM Elements Mapping
// ==========================================================================
const DOM = {
  // Navigation & Screens
  screenViews: document.querySelectorAll('.screen-view'),
  simScreenItems: document.querySelectorAll('.sim-screen-item'),
  bottomNav: document.getElementById('app-bottom-nav'),
  bottomNavBtns: document.querySelectorAll('.phone-bottom-nav .nav-btn'),
  quickOptionCards: document.querySelectorAll('.quick-option-card'),
  backButtons: document.querySelectorAll('.route-back-btn'),
  btnSplashStart: document.getElementById('btn-splash-start'),
  statusTime: document.getElementById('status-time'),
  
  // Custom theme buttons
  themeBtns: document.querySelectorAll('.color-preset-btn'),
  
  // Auth Controls
  authTabEmail: document.getElementById('auth-tab-email'),
  authTabOtp: document.getElementById('auth-tab-otp'),
  formEmail: document.getElementById('form-auth-email'),
  formOtp: document.getElementById('form-auth-otp'),
  btnRequestOtp: document.getElementById('btn-request-otp'),
  otpVerifyBlock: document.getElementById('otp-verify-block'),
  otpBoxes: document.querySelectorAll('.otp-box'),
  otpTimerLbl: document.getElementById('otp-timer-lbl'),
  otpTimerCount: document.getElementById('otp-timer-count'),
  btnEmailLoginSubmit: document.getElementById('btn-login-submit'),
  btnOtpLoginSubmit: document.getElementById('btn-otp-submit'),
  authSwitchModeBtn: document.getElementById('auth-switch-mode'),

  // Home Screen
  homeSosBtn: document.getElementById('home-sos-btn'),
  homeSosProgress: document.getElementById('home-sos-progress'),

  // Live GPS Map
  mapCanvas: document.getElementById('live-map-canvas'),
  mapStreetLbl: document.getElementById('map-street-lbl'),
  btnShareGps: document.getElementById('btn-share-gps-location'),
  mapShareLblText: document.getElementById('map-share-lbl-text'),
  gpsAvatarsList: document.getElementById('gps-map-avatars-list'),

  // Safe Route Planner
  btnRecalcRoute: document.getElementById('btn-recalc-route-run'),
  routeInputTo: document.getElementById('route-input-to'),
  routeOptionsFeed: document.getElementById('route-options-feed'),
  btnStartRouteNav: document.getElementById('btn-start-route-navigation'),
  
  // Navigation Simulator Overlay
  navSimView: document.getElementById('nav-sim-view'),
  navSimCanvas: document.getElementById('active-nav-canvas'),
  navMetricTime: document.getElementById('nav-metric-time'),
  navMetricDist: document.getElementById('nav-metric-dist'),
  btnNavClose: document.getElementById('btn-nav-close'),

  // Alerts Screen
  filterPills: document.querySelectorAll('.filter-pill'),
  alertsRadarCount: document.getElementById('alerts-radar-count'),
  incidentsFeed: document.getElementById('incidents-list-container'),
  alertsAddFab: document.getElementById('btn-alerts-add-fab'),

  // Silent Alert Screen
  silentTriggerBtn: document.getElementById('silent-trigger-btn'),
  silentTriggerProgress: document.getElementById('silent-trigger-progress'),
  stealthInstructLbl: document.getElementById('stealth-instruct-lbl'),
  chkSilentCamera: document.getElementById('chk-silent-camera'),
  chkSilentAudio: document.getElementById('chk-silent-audio'),
  silentAudioVisualizer: document.getElementById('silent-audio-visualizer'),
  silentCameraPreview: document.getElementById('silent-camera-preview'),
  silentCameraFlash: document.getElementById('silent-camera-flash'),
  silentCaptureImg: document.getElementById('silent-capture-img'),
  silentCaptureWatermark: document.getElementById('silent-capture-watermark'),

  // Profile Screen
  profileName: document.getElementById('profile-lbl-name'),
  profileEmail: document.getElementById('profile-lbl-email'),
  profileStatTrips: document.getElementById('profile-stat-trips'),
  profileStatReports: document.getElementById('profile-stat-reports'),
  profileStatContacts: document.getElementById('profile-stat-contacts'),
  profileContactsList: document.getElementById('profile-contacts-list-feed'),
  btnProfileAddContact: document.getElementById('btn-profile-add-contact'),
  
  // Profile Forms
  formProfile: document.getElementById('profile-update-form'),
  profInputName: document.getElementById('prof-input-name'),
  profInputAddress: document.getElementById('prof-input-address'),
  profInputBlood: document.getElementById('prof-input-blood'),
  profInputDob: document.getElementById('prof-input-dob'),
  btnSaveProfile: document.getElementById('btn-save-profile-action'),

  // Physical overlays
  callOverlay: document.getElementById('device-call-overlay'),
  btnCallHangup: document.getElementById('btn-call-hangup'),
  callTimer: document.getElementById('call-timer'),
  pushNotificationAlert: document.getElementById('device-push-alert'),
  pushBtnAction: document.getElementById('push-btn-action'),
  pushBtnClose: document.getElementById('push-btn-close'),

  // Operator panel
  operatorLogs: document.getElementById('operator-logs-screen'),
  btnClearOperatorLogs: document.getElementById('btn-clear-operator-logs'),
  opBannerTitle: document.getElementById('op-banner-title'),
  opBannerDesc: document.getElementById('op-banner-desc'),
  simGpsBtn: document.getElementById('sim-gps-btn'),
  simReportBtn: document.getElementById('sim-report-btn'),
  simResetBtn: document.getElementById('sim-reset-btn'),

  // Modals
  modalContactAdd: document.getElementById('modal-profile-contact-add'),
  modalContactClose: document.getElementById('modal-contact-close'),
  formModalAddContact: document.getElementById('form-modal-add-contact'),
  btnSaveContactAction: document.getElementById('btn-save-contact-action'),
  
  modalAlertReportAdd: document.getElementById('modal-alerts-report-add'),
  modalAlertsClose: document.getElementById('modal-alerts-close'),
  formModalAddIncident: document.getElementById('form-modal-add-incident'),
  btnSaveIncidentAction: document.getElementById('btn-save-incident-action')
};

// Canvas references
let mapCtx = DOM.mapCanvas ? DOM.mapCanvas.getContext('2d') : null;
let navCtx = DOM.navSimCanvas ? DOM.navSimCanvas.getContext('2d') : null;

// ==========================================================================
// 3. Cyber Operator Logs Utilities
// ==========================================================================
function addOpLog(message, type = 'info') {
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  
  const logLine = document.createElement('div');
  logLine.className = `log-line ${type}`;
  logLine.innerHTML = `<span class="timestamp">[${timeStr}]</span> ${message}`;
  
  DOM.operatorLogs.appendChild(logLine);
  DOM.operatorLogs.scrollTop = DOM.operatorLogs.scrollHeight;
}

function updateOpStatus(title, desc, isActive = false) {
  DOM.opBannerTitle.innerText = `System Status: ${title}`;
  DOM.opBannerDesc.innerText = desc;
  
  const card = document.getElementById('operator-alert-state-card');
  if (isActive) {
    card.style.background = 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))';
    card.style.borderColor = 'rgba(239, 68, 68, 0.4)';
  } else {
    card.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.02), rgba(255, 255, 255, 0.01))';
    card.style.borderColor = 'rgba(255, 255, 255, 0.06)';
  }
}

// Clear operator logs click
DOM.btnClearOperatorLogs.addEventListener('click', () => {
  DOM.operatorLogs.innerHTML = '';
  addOpLog('Operator screen logs console reset.', 'system');
});

// Update device status clock
function tickClock() {
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  document.getElementById('status-time').innerText = timeStr;
}
setInterval(tickClock, 1000);
tickClock();

// ==========================================================================
// 4. Onboarding Login & Register Flow State Machine
// ==========================================================================
DOM.btnSplashStart.addEventListener('click', () => {
  navigateApp('screen-auth');
});

// Tabs switching logic
DOM.authTabEmail.addEventListener('click', () => {
  DOM.authTabEmail.classList.add('active');
  DOM.authTabOtp.classList.remove('active');
  DOM.formEmail.classList.add('active');
  DOM.formOtp.classList.remove('active');
  addOpLog('Auth Mode changed: Email credentials sign in', 'info');
});

DOM.authTabOtp.addEventListener('click', () => {
  DOM.authTabOtp.classList.add('active');
  DOM.authTabEmail.classList.remove('active');
  DOM.formOtp.classList.add('active');
  DOM.formEmail.classList.remove('active');
  addOpLog('Auth Mode changed: Mobile number & OTP dispatch', 'info');
});

// Simulated Login flows
DOM.btnEmailLoginSubmit.addEventListener('click', () => {
  const emailInput = document.getElementById('login-email').value;
  const passInput = document.getElementById('login-pass').value;
  
  if (emailInput && passInput) {
    state.isLoggedIn = true;
    addOpLog(`Successfully logged in user: ${emailInput}`, 'success');
    addOpLog('User profile loaded from StreetSafe safety grids.', 'success');
    
    // Smooth unlock animations transition
    DOM.bottomNav.style.display = 'flex';
    navigateApp('screen-home');
  }
});

// OTP simulated dispatcher triggers
let otpCountdownTimer = null;
let currentMockOTP = "";

DOM.btnRequestOtp.addEventListener('click', () => {
  const mobileVal = document.getElementById('login-mobile').value;
  if (!mobileVal) {
    addOpLog('Failed: Please input a valid mobile number.', 'warn');
    return;
  }
  
  // Generate random 4-digit code
  currentMockOTP = String(Math.floor(1000 + Math.random() * 9000));
  addOpLog(`SMS Dispatcher: OTP code generated successfully!`, 'info');
  addOpLog(`[SMS Code Sent to ${mobileVal}]: "Your StreetSafe verification pin is ${currentMockOTP}"`, 'success');
  
  DOM.otpVerifyBlock.classList.add('active');
  DOM.btnRequestOtp.innerText = "Resend Code";
  
  // Start 30s countdown labels
  let count = 30;
  DOM.otpTimerLbl.style.display = 'block';
  DOM.otpTimerCount.innerText = count;
  
  clearInterval(otpCountdownTimer);
  otpCountdownTimer = setInterval(() => {
    count--;
    DOM.otpTimerCount.innerText = count;
    if (count <= 0) {
      clearInterval(otpCountdownTimer);
      DOM.otpTimerLbl.style.display = 'none';
      addOpLog('OTP Code expired. You may request a resend.', 'warn');
    }
  }, 1000);
});

// Auto focus switching between OTP input fields
DOM.otpBoxes.forEach((box, index) => {
  box.addEventListener('keyup', (e) => {
    if (box.value.length >= 1 && index < DOM.otpBoxes.length - 1) {
      DOM.otpBoxes[index + 1].focus();
    }
    if (e.key === 'Backspace' && index > 0 && box.value.length === 0) {
      DOM.otpBoxes[index - 1].focus();
    }
  });
});

DOM.btnOtpLoginSubmit.addEventListener('click', () => {
  const codeEntered = Array.from(DOM.otpBoxes).map(b => b.value).join('');
  if (codeEntered === currentMockOTP && currentMockOTP !== "") {
    state.isLoggedIn = true;
    addOpLog('Mobile verified successfully! Access granted.', 'success');
    clearInterval(otpCountdownTimer);
    
    DOM.bottomNav.style.display = 'flex';
    navigateApp('screen-home');
  } else {
    addOpLog('Verification Failed: Invalid OTP digits entered.', 'danger');
  }
});

DOM.authSwitchModeBtn.addEventListener('click', () => {
  addOpLog('Toggled authentication state machine layout.', 'info');
  const actionTitle = DOM.authSwitchModeBtn.innerText === "Register here" ? "Login here" : "Register here";
  DOM.authSwitchModeBtn.innerText = actionTitle;
  document.querySelector('.auth-header-block h2').innerText = actionTitle === "Login here" ? "Register safe account" : "Sign in to continue";
});

// ==========================================================================
// 5. App View Navigation & Dynamic Background Color Customizer
// ==========================================================================
function navigateApp(screenId) {
  // Slide out former active screens smoothly
  DOM.screenViews.forEach(view => {
    if (view.id === screenId) {
      view.classList.remove('slide-left');
      view.classList.add('active');
    } else if (view.classList.contains('active')) {
      view.classList.remove('active');
      view.classList.add('slide-left');
    } else {
      view.classList.remove('slide-left');
    }
  });

  state.activeScreen = screenId;
  addOpLog(`Virtual Screen routed: ${screenId}`, 'system');

  // Adjust phone status bar themes
  const statusBar = DOM.statusTime.parentElement;
  statusBar.style.background = 'rgba(255,255,255,0.45)';
  DOM.bottomNav.style.display = 'flex';

  // Highlight Left Sidebar Selector states
  DOM.simScreenItems.forEach(item => {
    if (item.getAttribute('data-target') === screenId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Highlight Phone Bottom Navigation states
  DOM.bottomNavBtns.forEach(btn => {
    if (btn.getAttribute('data-target') === screenId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Unique screen initialization draws
  if (screenId === 'screen-gps') {
    setTimeout(initMapPlotter, 100);
  }
  if (screenId === 'screen-alerts') {
    renderIncidentsFeed();
  }
  if (screenId === 'screen-profile') {
    renderProfileContacts();
  }
}

// Side selection controls
DOM.simScreenItems.forEach(item => {
  item.addEventListener('click', () => {
    navigateApp(item.getAttribute('data-target'));
  });
});

DOM.bottomNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navigateApp(btn.getAttribute('data-target'));
  });
});

DOM.quickOptionCards.forEach(card => {
  card.addEventListener('click', () => {
    navigateApp(card.getAttribute('data-screen'));
  });
});

DOM.backButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    navigateApp(btn.getAttribute('data-prev'));
  });
});

// Dynamic background color preset triggers
DOM.themeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    DOM.themeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const presetName = btn.getAttribute('data-preset');
    state.currentTheme = presetName;
    
    // Apply CSS HSL changes
    const config = state.themePresets[presetName];
    const root = document.documentElement;
    
    root.style.setProperty('--theme-h1', config.h1);
    root.style.setProperty('--theme-s1', config.s1);
    root.style.setProperty('--theme-l1', config.l1);
    root.style.setProperty('--theme-h2', config.h2);
    root.style.setProperty('--theme-s2', config.s2);
    root.style.setProperty('--theme-l2', config.l2);
    
    addOpLog(`Dynamic HSL Customization: Theme gradient shifted to "${presetName.toUpperCase()}" preset.`, 'warn');
  });
});

// ==========================================================================
// 6. Click-and-Hold active SOS and Silent SOS Engine
// ==========================================================================
function bindHoldAction(buttonEl, progressEl, threshold, successCallback) {
  let holdInterval = null;
  let progressPct = 0;
  const tickMs = 25;
  const steps = threshold / tickMs;
  const strokeMax = 289;

  function holdStart(e) {
    e.preventDefault();
    if (state.sosTriggered && buttonEl.id === 'home-sos-btn') {
      addOpLog('SOS State already active. Accessing terminal dispatch controls...', 'warn');
      return;
    }
    
    buttonEl.style.transform = 'scale(0.92)';
    addOpLog('Trigger hold initialized. Confirming continuous connection...', 'info');

    holdInterval = setInterval(() => {
      progressPct++;
      const currentDash = strokeMax - ((progressPct / steps) * strokeMax);
      progressEl.style.strokeDashoffset = Math.max(0, currentDash);

      if (progressPct >= steps) {
        clearInterval(holdInterval);
        holdInterval = null;
        progressPct = 0;
        holdClean();
        successCallback();
      }
    }, tickMs);
  }

  function holdEnd() {
    if (holdInterval) {
      clearInterval(holdInterval);
      holdInterval = null;
      addOpLog('Trigger Aborted: Device key released early.', 'warn');
    }
    progressPct = 0;
    holdClean();
  }

  function holdClean() {
    buttonEl.style.transform = '';
    progressEl.style.strokeDashoffset = strokeMax;
  }

  buttonEl.addEventListener('mousedown', holdStart);
  buttonEl.addEventListener('mouseup', holdEnd);
  buttonEl.addEventListener('mouseleave', holdEnd);
  buttonEl.addEventListener('touchstart', holdStart, { passive: false });
  buttonEl.addEventListener('touchend', holdEnd);
}

// 6.1 Active SOS Hold execution
bindHoldAction(DOM.homeSosBtn, DOM.homeSosProgress, 3000, () => {
  triggerActiveSOS();
});

function triggerActiveSOS() {
  state.sosTriggered = true;
  addOpLog('🚨 CRITICAL EMERGENCY SOS ACTIVATED!', 'danger');
  addOpLog('Broadcasting sirens visual and triggers high vibration mock loop.', 'danger');
  
  // SMS dispatch logs to contacts
  state.contacts.forEach(contact => {
    addOpLog(`[SMS TRANSMISSION] Recipient: ${contact.name} (${contact.phone}). Text: "STREETSAFE: Ananya is in critical danger! Live tracking: https://streetsafe.org/track/ananya"`, 'danger');
  });

  DOM.homeSosBtn.style.background = '#ef4444';
  DOM.homeSosBtn.querySelector('span').innerText = 'ACTIVE';
  
  // Open Physical Outgoing Dialer window overlay
  DOM.callOverlay.classList.add('active');
  let duration = 0;
  DOM.callTimer.innerText = 'Call connected. Dispatched location.';
  
  updateOpStatus(
    '🆘 SOS MODE ACTIVE',
    'Emergency SOS dispatch links active. Directing police interceptors. Starring GPS maps tracking satellites.',
    true
  );
  
  // restyle device header
  document.getElementById('device-status-bar').style.background = '#fef2f2';
}

DOM.btnCallHangup.addEventListener('click', () => {
  DOM.callOverlay.classList.remove('active');
  addOpLog('Outgoing police emergency dispatch line closed.', 'warn');
});

// 6.2 Silent SOS Hold execution
bindHoldAction(DOM.silentTriggerBtn, DOM.silentTriggerProgress, 3000, () => {
  triggerSilentSOS();
});

function triggerSilentSOS() {
  state.silentAlertActive = !state.silentAlertActive;
  
  if (state.silentAlertActive) {
    addOpLog('🤫 STEALTH SILENT PROTECTION ACTIVATED!', 'danger');
    addOpLog('Encrypted location vectors transmitted to guardian contact circles.', 'warn');
    
    DOM.silentTriggerBtn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
    DOM.stealthInstructLbl.innerText = 'STEALTH ACTIVE';
    
    // Check toggle visualizers
    if (DOM.chkSilentAudio.checked) {
      DOM.silentAudioVisualizer.classList.add('active');
      addOpLog('[Stealth Recorder] Initializing continuous background audio capture stream...', 'warn');
    }
    
    if (DOM.chkSilentCamera.checked) {
      // Shutter snap flash animation
      DOM.silentCameraFlash.classList.add('active');
      setTimeout(() => {
        DOM.silentCameraFlash.classList.remove('active');
        DOM.silentCameraPreview.classList.add('active');
        
        // Dynamic stamp dates
        const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
        DOM.silentCaptureWatermark.innerText = `STREETSAFE MOCK EVIDENCE CAPTURE • ${dateStr}`;
        addOpLog('[Stealth Lens] Camera frame captured silently. Evidence record cataloged.', 'success');
      }, 500);
    }
    
    updateOpStatus(
      '🤫 STEALTH ALARM RUNNING',
      'Silent Protection Loop active. Transmission feeds encrypted. Continuous audio capturing and frame snappers streaming.',
      true
    );
  } else {
    addOpLog('Stealth Protection deactivated. Feeds closed.', 'success');
    DOM.silentTriggerBtn.style.background = '';
    DOM.stealthInstructLbl.innerText = 'Hold for 3s';
    DOM.silentAudioVisualizer.classList.remove('active');
    DOM.silentCameraPreview.classList.remove('active');
    updateOpStatus('Idle Monitor', 'Waiting for device logs updates.');
  }
}

// ==========================================================================
// 7. Interactive Canvas Maps Drawing (Euclid Green highlight route)
// ==========================================================================
function initMapPlotter() {
  if (!DOM.mapCanvas || !mapCtx) return;
  
  const box = DOM.mapCanvas.parentElement;
  DOM.mapCanvas.width = box.clientWidth;
  DOM.mapCanvas.height = box.clientHeight;
  
  drawCanvasMap();
}

function drawCanvasMap() {
  if (!mapCtx) return;
  const w = DOM.mapCanvas.width;
  const h = DOM.mapCanvas.height;

  // Clear Map viewport
  mapCtx.fillStyle = '#faf9fe';
  mapCtx.fillRect(0, 0, w, h);

  // Draw cybersecurity grid overlays
  mapCtx.strokeStyle = '#ebe7f7';
  mapCtx.lineWidth = 1;
  const step = 30;
  for (let x = 0; x < w; x += step) {
    mapCtx.beginPath(); mapCtx.moveTo(x, 0); mapCtx.lineTo(x, h); mapCtx.stroke();
  }
  for (let y = 0; y < h; y += step) {
    mapCtx.beginPath(); mapCtx.moveTo(0, y); mapCtx.lineTo(w, y); mapCtx.stroke();
  }

  // Draw grey major transit pathways roads background
  mapCtx.strokeStyle = 'rgba(168, 85, 247, 0.12)';
  mapCtx.lineWidth = 22;
  mapCtx.lineCap = 'round';
  mapCtx.lineJoin = 'round';
  mapCtx.beginPath();
  state.gpsPath.forEach((pt, index) => {
    if (index === 0) mapCtx.moveTo(pt.x, pt.y);
    else mapCtx.lineTo(pt.x, pt.y);
  });
  mapCtx.stroke();

  // Road center markings
  mapCtx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
  mapCtx.lineWidth = 1.5;
  mapCtx.setLineDash([5, 8]);
  mapCtx.beginPath();
  state.gpsPath.forEach((pt, index) => {
    if (index === 0) mapCtx.moveTo(pt.x, pt.y);
    else mapCtx.lineTo(pt.x, pt.y);
  });
  mapCtx.stroke();
  mapCtx.setLineDash([]); // clear dash

  // EUCLID CALCULATOR: Find closest emergency contact to draw green route
  let closestDistance = Infinity;
  let closestContact = null;
  const player = state.userPos;

  state.contacts.forEach(contact => {
    const dist = Math.sqrt(Math.pow(contact.x - player.x, 2) + Math.pow(contact.y - player.y, 2));
    contact._currentDist = dist;
    if (dist < closestDistance) {
      closestDistance = dist;
      closestContact = contact;
    }
  });

  // Plot transit path lines to all contacts
  state.contacts.forEach(contact => {
    const isClosest = closestContact && (contact.id === closestContact.id);
    
    // Line style: Closest = glowing green line, Others = dotted purple lines
    mapCtx.lineWidth = isClosest ? 3 : 2;
    mapCtx.strokeStyle = isClosest ? '#22c55e' : 'rgba(168, 85, 247, 0.5)';
    if (!isClosest) {
      mapCtx.setLineDash([4, 6]);
    }
    
    mapCtx.beginPath();
    mapCtx.moveTo(player.x, player.y);
    mapCtx.lineTo(contact.x, contact.y);
    mapCtx.stroke();
    mapCtx.setLineDash([]); // clear dash
    
    // Draw contact avatar dots on map
    const colorCode = contact.relation === 'green' ? '#22c55e' : (contact.relation === 'blue' ? '#3b82f6' : '#ec4899');
    mapCtx.fillStyle = colorCode;
    mapCtx.beginPath();
    mapCtx.arc(contact.x, contact.y, 13, 0, Math.PI * 2);
    mapCtx.fill();
    
    // White text overlay initials
    mapCtx.fillStyle = '#ffffff';
    mapCtx.font = 'bold 9px Outfit';
    mapCtx.textAlign = 'center';
    mapCtx.textBaseline = 'middle';
    mapCtx.fillText(contact.name.charAt(0), contact.x, contact.y);

    // Green ring border for closest contact
    if (isClosest) {
      mapCtx.strokeStyle = '#22c55e';
      mapCtx.lineWidth = 2.5;
      mapCtx.beginPath();
      mapCtx.arc(contact.x, contact.y, 16, 0, Math.PI * 2);
      mapCtx.stroke();
    }
  });

  // Plot User glowing position dot
  mapCtx.fillStyle = 'rgba(59,130,246,0.18)';
  mapCtx.beginPath();
  mapCtx.arc(player.x, player.y, 15, 0, Math.PI * 2);
  mapCtx.fill();
  
  mapCtx.fillStyle = '#3b82f6';
  mapCtx.strokeStyle = '#ffffff';
  mapCtx.lineWidth = 3;
  mapCtx.beginPath();
  mapCtx.arc(player.x, player.y, 8, 0, Math.PI * 2);
  mapCtx.fill();
  mapCtx.stroke();

  // Dynamically load the GPS Avatars list on the bottom card
  renderGpsContactRow(closestContact);
}

function renderGpsContactRow(closestContact) {
  DOM.gpsAvatarsList.innerHTML = '';
  
  state.contacts.forEach(contact => {
    const isClosest = closestContact && (contact.id === closestContact.id);
    const initial = contact.name.charAt(0);
    const grad = contact.relation === 'green' ? 'linear-gradient(135deg, #10b981, #059669)' : (contact.relation === 'blue' ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' : 'linear-gradient(135deg, #ec4899, #f43f5e)');
    
    const node = document.createElement('div');
    node.className = `gps-contact-node ${isClosest ? 'green-highlight' : ''}`;
    node.innerHTML = `
      <div class="avatar-circle" style="background: ${grad}">
        ${initial}
        ${isClosest ? '<div class="closest-label" title="Closest Guardian">★</div>' : ''}
      </div>
      <span>${contact.name}</span>
    `;
    
    DOM.gpsAvatarsList.appendChild(node);
  });
}

// Share current coordinates trigger
DOM.btnShareGps.addEventListener('click', () => {
  addOpLog(`[Map Module] Dispatched live coordinates to emergency contacts. Longitude/Latitude: 88.3512 / 22.5489`, 'success');
  DOM.mapShareLblText.innerText = "Location Shared Successfully!";
  DOM.btnShareGps.style.background = '#22c55e';
  setTimeout(() => {
    DOM.mapShareLblText.innerText = "Share Live Location";
    DOM.btnShareGps.style.background = '';
  }, 2500);
});

// ==========================================================================
// 8. AI Route Planner & Active Turn-by-Turn GPS Animator
// ==========================================================================
DOM.btnRecalcRoute.addEventListener('click', () => {
  const destVal = DOM.routeInputTo.value;
  if (!destVal) {
    addOpLog('Please input destination.', 'warn');
    return;
  }
  
  addOpLog(`[AI Route Engine] Recalculating safety weights to "${destVal}"...`, 'info');
  addOpLog('Optimizing routes based on street illumination and police post metrics.', 'success');
});

// Selecting route cards
DOM.routeOptionsFeed.addEventListener('click', (e) => {
  const card = e.target.closest('.route-option-card');
  if (!card) return;
  
  DOM.routeOptionsFeed.querySelectorAll('.route-option-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  addOpLog(`AI Safe Route: Selected path "${card.querySelector('h4').innerText}"`, 'info');
});

// Active turn-by-turn simulation engine
let navAnimationInterval = null;
let navStep = 0;
const mockNavCoords = [
  { text: "Head north on Park Street", time: "25 min", dist: "3.2 km", x: 60, y: 320 },
  { text: "In 200m, Turn Left on MG Road", time: "21 min", dist: "2.7 km", x: 120, y: 260 },
  { text: "Keep straight past police post", time: "16 min", dist: "2.0 km", x: 180, y: 190 },
  { text: "Approaching illuminated bridge crossing", time: "10 min", dist: "1.2 km", x: 230, y: 130 },
  { text: "Arrived safely at Howrah Station!", time: "0 min", dist: "0 km", x: 290, y: 80 }
];

DOM.btnStartRouteNav.addEventListener('click', () => {
  const selectedCard = DOM.routeOptionsFeed.querySelector('.route-option-card.selected');
  const pathName = selectedCard ? selectedCard.querySelector('h4').innerText : "Route 1";
  
  addOpLog(`🚨 SAFE NAVIGATION INITIATED: Tracing pathway via ${pathName}`, 'success');
  DOM.navSimView.style.display = 'flex';
  
  // Start canvas animations
  navStep = 0;
  runNavStepUpdate();
  
  clearInterval(navAnimationInterval);
  navAnimationInterval = setInterval(() => {
    navStep++;
    if (navStep >= mockNavCoords.length) {
      clearInterval(navAnimationInterval);
      addOpLog('Safe Navigation completed. User arrived safely.', 'success');
      
      // Update safe trips profile count
      state.profile.completedTrips++;
      document.getElementById('profile-stat-trips').innerText = state.profile.completedTrips;
    } else {
      runNavStepUpdate();
    }
  }, 4000);
});

function runNavStepUpdate() {
  if (!navCtx) return;
  
  // Resize nav canvas
  DOM.navSimCanvas.width = DOM.navSimCanvas.parentElement.clientWidth;
  DOM.navSimCanvas.height = DOM.navSimCanvas.parentElement.clientHeight;
  
  const w = DOM.navSimCanvas.width;
  const h = DOM.navSimCanvas.height;
  
  const stepData = mockNavCoords[navStep];
  
  // Update HTML indicators
  DOM.navMetricTime.innerText = stepData.time;
  DOM.navMetricDist.innerText = stepData.dist;
  document.getElementById('nav-instruct-title').innerText = stepData.text;
  document.getElementById('nav-instruct-dist').innerText = `Remaining Travel • ${stepData.dist}`;
  
  addOpLog(`[GPS Sensor] User Location Vector updated: (${stepData.x}, ${stepData.y})`, 'info');

  // Redraw navigation map canvas grids
  navCtx.fillStyle = '#1e1b29';
  navCtx.fillRect(0, 0, w, h);
  
  // Cyber grid
  navCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  navCtx.lineWidth = 1;
  for (let x = 0; x < w; x += 25) {
    navCtx.beginPath(); navCtx.moveTo(x, 0); navCtx.lineTo(x, h); navCtx.stroke();
  }
  for (let y = 0; y < h; y += 25) {
    navCtx.beginPath(); navCtx.moveTo(0, y); navCtx.lineTo(w, y); navCtx.stroke();
  }

  // Draw full navigation track
  navCtx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  navCtx.lineWidth = 16;
  navCtx.lineCap = 'round';
  navCtx.beginPath();
  mockNavCoords.forEach((c, idx) => {
    if (idx === 0) navCtx.moveTo(c.x, c.y);
    else navCtx.lineTo(c.x, c.y);
  });
  navCtx.stroke();

  // Completed path overlay
  navCtx.strokeStyle = '#22c55e';
  navCtx.lineWidth = 8;
  navCtx.beginPath();
  mockNavCoords.forEach((c, idx) => {
    if (idx <= navStep) {
      if (idx === 0) navCtx.moveTo(c.x, c.y);
      else navCtx.lineTo(c.x, c.y);
    }
  });
  navCtx.stroke();

  // Draw glowing target destination flag
  const target = mockNavCoords[mockNavCoords.length - 1];
  navCtx.fillStyle = 'rgba(239, 68, 68, 0.2)';
  navCtx.beginPath();
  navCtx.arc(target.x, target.y, 14, 0, Math.PI * 2);
  navCtx.fill();
  navCtx.fillStyle = '#ef4444';
  navCtx.beginPath();
  navCtx.arc(target.x, target.y, 6, 0, Math.PI * 2);
  navCtx.fill();

  // Draw player coordinate indicator
  navCtx.fillStyle = 'rgba(59, 130, 246, 0.35)';
  navCtx.beginPath();
  navCtx.arc(stepData.x, stepData.y, 12, 0, Math.PI * 2);
  navCtx.fill();
  
  navCtx.fillStyle = '#3b82f6';
  navCtx.strokeStyle = '#ffffff';
  navCtx.lineWidth = 2.5;
  navCtx.beginPath();
  navCtx.arc(stepData.x, stepData.y, 6, 0, Math.PI * 2);
  navCtx.fill();
  navCtx.stroke();
}

DOM.btnNavClose.addEventListener('click', () => {
  clearInterval(navAnimationInterval);
  DOM.navSimView.style.display = 'none';
  addOpLog('Safe Navigation Simulator closed.', 'warn');
});

// ==========================================================================
// 9. Community Alerts Hub Feed Builder
// ==========================================================================
function renderIncidentsFeed() {
  DOM.incidentsFeed.innerHTML = '';
  let countRadar = 0;

  state.incidents.forEach(item => {
    // Check filters constraints
    if (state.activeFilter === 'high' && item.reports < 7) return;
    if (state.activeFilter === 'nearby' && item.proximity > 1.0) return;
    if (state.activeFilter === 'recent') {
      // Show first 20 alerts (our database has exactly 20 alerts)
      // Since it's all ordered already, no modifications needed
    }

    if (item.proximity <= 2.0) {
      countRadar++;
    }

    const card = document.createElement('div');
    card.className = 'incident-node-card';
    card.innerHTML = `
      <div class="incident-card-head">
        <div class="incident-type-label">
          <div class="incident-bullet ${item.severity}"></div>
          <span>${item.type}</span>
        </div>
        <span class="incident-time-stamp">${item.time}</span>
      </div>
      <div class="incident-location-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>${item.location}</span>
      </div>
      <div class="incident-card-description ${item.severity === 'high' ? 'high-alert-style' : 'med-alert-style'}">
        <p>${item.details}</p>
      </div>
      <div class="incident-card-footer">
        <div class="incident-card-stats">
          <div class="incident-stat-subnode">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            <span>${item.reports} reports</span>
          </div>
          <div class="incident-stat-subnode">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span>${item.proximity} km</span>
          </div>
        </div>
        <span class="severity-pill-badge ${item.severity}">${item.severity.toUpperCase()} ALERT</span>
      </div>
    `;
    
    DOM.incidentsFeed.appendChild(card);
  });

  DOM.alertsRadarCount.innerText = `${countRadar} alerts`;
}

DOM.filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    DOM.filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    
    state.activeFilter = pill.getAttribute('data-filter');
    addOpLog(`Alerts Feed filtered: "${state.activeFilter.toUpperCase()}"`, 'info');
    renderIncidentsFeed();
  });
});

DOM.alertsAddFab.addEventListener('click', () => {
  DOM.modalAlertReportAdd.classList.add('open');
});

DOM.modalAlertsClose.addEventListener('click', () => {
  DOM.modalAlertReportAdd.classList.remove('open');
});

// Posting new threat incidents form
DOM.btnSaveIncidentAction.addEventListener('click', () => {
  const type = document.getElementById('m-incident-type').value;
  const location = document.getElementById('m-incident-location').value;
  const details = document.getElementById('m-incident-details').value;
  const severity = document.getElementById('m-incident-severity').value;
  const proximity = parseFloat(document.getElementById('m-incident-proximity').value);

  if (!location || !details) {
    addOpLog('Post Failed: Form details are empty.', 'warn');
    return;
  }

  const item = {
    id: state.incidents.length + 1,
    type,
    time: 'Just now',
    location,
    details,
    severity,
    proximity,
    reports: 1
  };

  state.incidents.unshift(item);
  DOM.modalAlertReportAdd.classList.remove('open');
  DOM.formModalAddIncident.reset();
  
  // Re-render feeds
  renderIncidentsFeed();
  addOpLog(`[Threat Dispatch] Published user safety report: "${type}" at ${location}`, 'warn');
});

// ==========================================================================
// 10. Safety Circle Contacts List and Profile updates
// ==========================================================================
function renderProfileContacts() {
  DOM.profileContactsList.innerHTML = '';
  
  state.contacts.forEach(contact => {
    const initial = contact.name.charAt(0);
    const grad = contact.relation === 'green' ? 'linear-gradient(135deg, #10b981, #059669)' : (contact.relation === 'blue' ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' : 'linear-gradient(135deg, #ec4899, #f43f5e)');
    
    const row = document.createElement('div');
    row.className = 'p-contact-item';
    row.innerHTML = `
      <div class="p-contact-avatar" style="background: ${grad}">${initial}</div>
      <div class="p-contact-details">
        <h4>${contact.name}</h4>
        <p>${contact.phone}</p>
      </div>
      <button class="btn-star-contact ${contact.starred ? 'active' : ''}" onclick="starContact('${contact.id}')">
        ★
      </button>
      <button class="btn-remove-contact" onclick="deleteContact('${contact.id}')">×</button>
    `;
    
    DOM.profileContactsList.appendChild(row);
  });

  // Sync profile counters
  DOM.profileStatContacts.innerText = state.contacts.length;
}

window.starContact = function(id) {
  const contact = state.contacts.find(c => c.id === id);
  if (contact) {
    contact.starred = !contact.starred;
    addOpLog(`Gaurdian star toggled for contact: ${contact.name}`, 'info');
    renderProfileContacts();
  }
};

window.deleteContact = function(id) {
  const idx = state.contacts.findIndex(c => c.id === id);
  if (idx > -1) {
    addOpLog(`Removed emergency contact: ${state.contacts[idx].name}`, 'warn');
    state.contacts.splice(idx, 1);
    renderProfileContacts();
    initMapPlotter(); // redraw maps coordinate grids
  }
};

DOM.btnProfileAddContact.addEventListener('click', () => {
  DOM.modalContactAdd.classList.add('open');
});

DOM.modalContactClose.addEventListener('click', () => {
  DOM.modalContactAdd.classList.remove('open');
});

DOM.btnSaveContactAction.addEventListener('click', () => {
  const name = document.getElementById('m-contact-name').value;
  const phone = document.getElementById('m-contact-phone').value;
  const relation = document.getElementById('m-contact-tag').value;
  const starred = document.getElementById('m-contact-starred').checked;

  if (!name || !phone) {
    addOpLog('Add Contact Failed: Empty fields.', 'warn');
    return;
  }

  const id = 'c_' + Date.now();
  const c = { id, name, phone, relation, starred, x: Math.floor(50 + Math.random() * 200), y: Math.floor(50 + Math.random() * 200) };
  
  state.contacts.push(c);
  DOM.modalContactAdd.classList.remove('open');
  DOM.formModalAddContact.reset();
  
  renderProfileContacts();
  initMapPlotter(); // updates map plots
  addOpLog(`Emergency contact added: ${name} (${phone})`, 'success');
});

// Profile update forms sheet
DOM.btnSaveProfile.addEventListener('click', () => {
  const name = DOM.profInputName.value;
  const address = DOM.profInputAddress.value;
  const blood = DOM.profInputBlood.value;
  const dob = DOM.profInputDob.value;

  if (name && address) {
    state.profile.name = name;
    state.profile.address = address;
    state.profile.bloodGroup = blood;
    state.profile.dob = dob;

    // Update labels UI
    DOM.profileName.innerText = name;
    addOpLog('Profile details saved and updated successfully.', 'success');
    addOpLog(`[Profile Database]: ${name} • Blood: ${blood} • DOB: ${dob}`, 'info');
  }
});

// ==========================================================================
// 11. Custom Simulation Events (Injections & GPS movements)
// ==========================================================================
DOM.simResetBtn.addEventListener('click', () => {
  state.sosTriggered = false;
  state.silentAlertActive = false;
  state.gpsSimulationActive = false;
  
  DOM.homeSosBtn.style.background = '';
  DOM.homeSosBtn.querySelector('span').innerText = 'SOS';
  DOM.callOverlay.classList.remove('active');
  document.getElementById('device-status-bar').style.background = 'rgba(255,255,255,0.45)';
  
  DOM.silentTriggerBtn.style.background = '';
  DOM.stealthInstructLbl.innerText = 'Hold for 3s';
  DOM.silentAudioVisualizer.classList.remove('active');
  DOM.silentCameraPreview.classList.remove('active');
  DOM.navSimView.style.display = 'none';
  
  addOpLog('Simulation Reset: Returning systems to idle monitoring.', 'system');
  updateOpStatus('Idle Monitor', 'Waiting for device logs updates.');
  
  state.userPos.x = 110;
  state.userPos.y = 140;
  state.gpsStep = 0;
  
  initMapPlotter();
});

// GPS Movement Animator click
let simGpsInterval = null;
DOM.simGpsBtn.addEventListener('click', () => {
  if (state.gpsSimulationActive) {
    clearInterval(simGpsInterval);
    state.gpsSimulationActive = false;
    DOM.simGpsBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><polygon points="5 3 19 12 5 21 5 3"/></svg> Animate GPS Movement`;
    addOpLog('Live transit GPS simulation paused.', 'warn');
    return;
  }

  state.gpsSimulationActive = true;
  DOM.simGpsBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/></svg> Pause GPS Simulation`;
  addOpLog('Initiating continuous live transit GPS tracking path updates...', 'success');

  simGpsInterval = setInterval(() => {
    state.gpsStep = (state.gpsStep + 1) % state.gpsPath.length;
    const pt = state.gpsPath[state.gpsStep];
    
    state.userPos.x = pt.x;
    state.userPos.y = pt.y;
    DOM.mapStreetLbl.innerText = pt.name;

    addOpLog(`[Satellite Tracker] Coordinate packet received. Location: ${pt.name} (${pt.x}, ${pt.y})`, 'info');
    
    initMapPlotter(); // redraw maps
  }, 3500);
});

// Incident Notification injector
DOM.simReportBtn.addEventListener('click', () => {
  // Push fake floating banner notifications on mobile screen
  const types = ["Suspicious Loitering", "Poor Illumination", "Emergency Blockade"];
  const details = [
    "Unidentified individuals shadow trailing lone walkers at Camac Street corridor.",
    "Major blackout reported in Library stretch. Over 300 meters dark lane.",
    "Roadways blocked due to sudden water logging. Pathways impassable."
  ];
  
  const randIdx = Math.floor(Math.random() * types.length);
  
  DOM.pushNotificationAlert.classList.add('active');
  document.getElementById('push-title').innerText = `⚠️ Nearby Alert: ${types[randIdx]}`;
  document.getElementById('push-desc').innerText = details[randIdx];
  
  addOpLog(`[Network Satellite] Push broadcast triggered. Dispatched nearby incident notification to device.`, 'warn');
});

DOM.pushBtnClose.addEventListener('click', () => {
  DOM.pushNotificationAlert.classList.remove('active');
  addOpLog('User ignored nearby alert banner.', 'info');
});

DOM.pushBtnAction.addEventListener('click', () => {
  DOM.pushNotificationAlert.classList.remove('active');
  addOpLog('User acknowledged nearby alert. Displaying Community Radar feeds.', 'success');
  navigateApp('screen-alerts');
});

// Window listeners
window.addEventListener('click', (e) => {
  if (e.target === DOM.modalContactAdd) DOM.modalContactAdd.classList.remove('open');
  if (e.target === DOM.modalAlertReportAdd) DOM.modalAlertReportAdd.classList.remove('open');
});

// Setup Initial log
addOpLog('StreetSafe Core Server Initialized. Satellite links established.', 'system');
addOpLog('Emergency Hotline direct link (100) synced.', 'system');
addOpLog('Preloaded 20 Community safety radar alerts.', 'success');
addOpLog('Preset Background Color HSL controller connected.', 'success');
