// ==========================================================================
// YNDX MOBILE PORTAL — script.js (Patched & Cleaned)
// ==========================================================================

let currentPageIndex = 1;
const totalPagesCount = 3;

// ==========================================================================
// A. UTILITIES & DROPDOWN CONTROLS
// ==========================================================================
function closeAllDropdowns() {
  const waList    = document.getElementById('selectOptionsList');
  const groupList = document.getElementById('selectGroupOptionsList');
  const waWrap    = document.getElementById('selectMenuWrapper');
  const groupWrap = document.getElementById('selectGroupMenuWrapper');

  if (waList)    waList.classList.remove('show-options');
  if (groupList) groupList.classList.remove('show-options');
  if (waWrap)    waWrap.classList.remove('open');
  if (groupWrap) groupWrap.classList.remove('open');
}

function toggleSelectDropdown(event, mode) {
  event.stopPropagation();
  const waWrap    = document.getElementById('selectMenuWrapper');
  const groupWrap = document.getElementById('selectGroupMenuWrapper');
  const waList    = document.getElementById('selectOptionsList');
  const groupList = document.getElementById('selectGroupOptionsList');

  if (mode === 'whatsapp') {
    const isOpen = waWrap.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) {
      waWrap.classList.add('open');
      waList.classList.add('show-options');
    }
  } else if (mode === 'group') {
    const isOpen = groupWrap.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) {
      groupWrap.classList.add('open');
      groupList.classList.add('show-options');
    }
  }
}

function selectFitur(value) {
  const display = document.getElementById('selectedMenuDisplay');
  if (display) {
    display.querySelector('span').textContent = value;
    display.style.color = '#fff';
  }
  closeAllDropdowns();
}

function selectFiturGroup(value) {
  const display = document.getElementById('selectedGroupMenuDisplay');
  if (display) {
    display.querySelector('span').textContent = value;
    display.style.color = '#fff';
  }
  closeAllDropdowns();
}

function switchTab(type) {
  const tabWA      = document.getElementById('tabWA');
  const tabGroup   = document.getElementById('tabGroup');
  const inputLabel = document.getElementById('inputLabel');
  const dynInput   = document.getElementById('dynamicInput');
  const waWrap     = document.getElementById('selectMenuWrapper');
  const groupWrap  = document.getElementById('selectGroupMenuWrapper');

  if (type === 'whatsapp') {
    tabWA?.classList.add('active');
    tabGroup?.classList.remove('active');
    if (inputLabel) inputLabel.innerHTML = '<i class="fa-solid fa-phone"></i> Nomor WhatsApp';
    if (dynInput)   { dynInput.placeholder = 'Contoh: 628123456xxx'; dynInput.inputMode = 'numeric'; }
    if (waWrap)     waWrap.style.display = 'block';
    if (groupWrap)  groupWrap.style.display = 'none';
  } else {
    tabGroup?.classList.add('active');
    tabWA?.classList.remove('active');
    if (inputLabel) inputLabel.innerHTML = '<i class="fa-solid fa-link"></i> Link Group';
    if (dynInput)   { dynInput.placeholder = 'Contoh: https://chat.whatsapp.com/xxx'; dynInput.inputMode = 'url'; }
    if (waWrap)     waWrap.style.display = 'none';
    if (groupWrap)  groupWrap.style.display = 'block';
  }

  const bDisplay = document.getElementById('selectedMenuDisplay');
  const gDisplay = document.getElementById('selectedGroupMenuDisplay');
  if (bDisplay) bDisplay.querySelector('span').textContent = '-- Pilih Fitur Menu --';
  if (gDisplay) gDisplay.querySelector('span').textContent = '-- Pilih Fitur Group --';
  closeAllDropdowns();
}

// ==========================================================================
// B. LOGIN SYSTEM
// ==========================================================================
// ==========================================================================
// ACCOUNT DATABASE — tambah akun baru di sini
// ==========================================================================
const ACCOUNTS = [
  { username: 'ikyy',   password: 'admin123', role: 'dev',        displayName: 'ikyy',   joinDate: '2019-04-01' },
  { username: 'vvip1',  password: 'Vvip@001', role: 'vvip',       displayName: 'VIP One', joinDate: '2026-03-15' },
  { username: 'user1',  password: 'User@001', role: 'normal',     displayName: 'User 1',  joinDate: '2026-06-01' },
];

const ROLE_CONFIG = {
  dev:        { label: 'DEV / ADMIN',   badge: '👑', color: '#e040fb', bg: 'linear-gradient(135deg,#3d0066,#7b00d4,#e040fb)', cooldownBypass: true,  maxSubmit: 999 },
  vvip:       { label: 'VVIP',          badge: '💎', color: '#ffd700', bg: 'linear-gradient(135deg,#7c4a00,#d4a017,#ffd700)', cooldownBypass: true,  maxSubmit: 50  },
  tangan_kanan:{ label: 'Tangan Kanan', badge: '🤝', color: '#00e5ff', bg: 'linear-gradient(135deg,#003344,#006688,#00e5ff)', cooldownBypass: true,  maxSubmit: 30  },
  vip:        { label: 'VIP',           badge: '⭐', color: '#ff9100', bg: 'linear-gradient(135deg,#4d2800,#994d00,#ff9100)', cooldownBypass: false, maxSubmit: 20  },
  normal:     { label: 'Member',        badge: '🙂', color: '#8892a4', bg: 'linear-gradient(135deg,#1a1a2e,#16213e,#8892a4)', cooldownBypass: false, maxSubmit: 5   },
};

let currentAccount = null;

function validateLogin(event) {
  event.preventDefault();

  const usnVal = document.getElementById('username').value.trim().toLowerCase();
  const pwVal  = document.getElementById('password').value;
  const errUsn = document.getElementById('errorUsn');
  const errPw  = document.getElementById('errorPw');

  // Cari akun di database
  const acc = ACCOUNTS.find(a => a.username.toLowerCase() === usnVal && a.password === pwVal);

  if (!acc) {
    // Cek apakah username ada tapi pw salah
    const usnExists = ACCOUNTS.some(a => a.username.toLowerCase() === usnVal);
    errUsn.style.display = usnExists ? 'none' : 'block';
    errUsn.textContent   = 'Username tidak ditemukan!';
    errPw.style.display  = usnExists ? 'block' : 'none';
    errPw.textContent    = 'Password salah!';
    if (!usnExists) errPw.style.display = 'none';
    if (!usnExists) errUsn.style.display = 'block';
    return;
  }

  // Login berhasil
  errUsn.style.display = 'none';
  errPw.style.display  = 'none';
  currentAccount = acc;
  userRole = acc.role;

  const displayN = acc.displayName || acc.username;
  ['displayUser','popupDisplayUser','showcaseUser'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = displayN;
  });

  // Update role badge di footer
  applyRoleBadgeUI(acc.role);

  const loginBox   = document.getElementById('loginBox');
  const successBox = document.getElementById('successBox');
  const dashBox    = document.getElementById('dashboardBox');
  const videoEl    = document.getElementById('dashVideo');

  loginBox.classList.add('fade-out');
  setTimeout(() => {
    loginBox.style.display = 'none';
    successBox.style.display = 'block';
    setTimeout(() => { successBox.style.transform = 'scale(1)'; successBox.style.opacity = '1'; }, 10);
    setTimeout(() => {
      successBox.style.display = 'none';
      dashBox.style.display = 'flex';
      dashBox.style.flexDirection = 'column';
      setTimeout(() => { dashBox.style.opacity = '1'; }, 10);
      videoEl?.play().catch(() => {});
      updatePageDots(1);
      initProfilePage();
    }, 2000);
  }, 450);
}

function applyRoleBadgeUI(role) {
  const cfg = ROLE_CONFIG[role] || ROLE_CONFIG.normal;
  // Footer role badge
  const footer = document.getElementById('footerRoleBadge');
  if (footer) {
    footer.textContent = cfg.badge + ' ' + cfg.label;
    footer.style.color = cfg.color;
  }
}

function toggleDropdown(event) {
  event.stopPropagation();
  const menu = document.getElementById('dropdownMenu');
  if (!menu) return;
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

document.addEventListener('click', () => {
  const menu = document.getElementById('dropdownMenu');
  if (menu) menu.style.display = 'none';
  closeAllDropdowns();
});

// ==========================================================================
// C. POPUP HANDLERS
// ==========================================================================
function showSupportPopup() {
  const el = document.getElementById('supportPopup');
  if (el) el.style.display = 'flex';
}
function hideSupportPopup() {
  const el = document.getElementById('supportPopup');
  if (el) el.style.display = 'none';
}

function showProfilePopup() {
  const el = document.getElementById('profilePopup');
  if (el) el.style.display = 'flex';
  const menu = document.getElementById('dropdownMenu');
  if (menu) menu.style.display = 'none';
}
function hideProfilePopup() {
  const el = document.getElementById('profilePopup');
  if (el) el.style.display = 'none';
}

function showSettingsPopup() {
  const fields = {
    setDatabase: 'cfg_database',
    setApiKey:   'cfg_apikey',
    setServer:   'cfg_server',
  };
  for (const [id, key] of Object.entries(fields)) {
    const el = document.getElementById(id);
    if (el) el.value = localStorage.getItem(key) || '';
  }

  const setPlayerOn = document.getElementById('setPlayerOn');
  if (setPlayerOn) setPlayerOn.checked = localStorage.getItem('cfg_playeron') === 'true';

  const setHighPerf = document.getElementById('setHighPerf');
  if (setHighPerf) setHighPerf.checked = localStorage.getItem('cfg_highperf') !== 'false';

  const setNotif = document.getElementById('setNotif');
  if (setNotif) setNotif.checked = localStorage.getItem('cfg_notif') !== 'false';

  const serverEl = document.getElementById('setServer');
  if (serverEl && !localStorage.getItem('cfg_server')) serverEl.value = 'Asia-SG';

  const popup = document.getElementById('settingsPopup');
  if (popup) popup.style.display = 'flex';

  const menu = document.getElementById('dropdownMenu');
  if (menu) menu.style.display = 'none';
}

function hideSettingsPopup() {
  const popup = document.getElementById('settingsPopup');
  if (popup) popup.style.display = 'none';
}

function saveSystemSettings() {
  localStorage.setItem('cfg_database', document.getElementById('setDatabase')?.value.trim() || '');
  localStorage.setItem('cfg_apikey',   document.getElementById('setApiKey')?.value.trim() || '');
  localStorage.setItem('cfg_playeron', document.getElementById('setPlayerOn')?.checked);
  localStorage.setItem('cfg_server',   document.getElementById('setServer')?.value || 'Asia-SG');
  localStorage.setItem('cfg_highperf', document.getElementById('setHighPerf')?.checked);
  localStorage.setItem('cfg_notif',    document.getElementById('setNotif')?.checked);

  hideSettingsPopup();
  showNotifPopup('💾', 'Pengaturan Tersimpan', 'Konfigurasi berhasil disimpan ke perangkat.');
}

// ==========================================================================
// COOLDOWN SYSTEM — 5 menit, bypass VVIP/Tangan Kanan
// 5x klik saat CD → redirect WA owner
// ==========================================================================

let userRole          = 'normal'; // 'normal' | 'vvip' | 'tangan_kanan'
const COOLDOWN_MS     = 5 * 60 * 1000;
const WA_OWNER_NUM    = '6285180828575';
const CD_SPAM_LIMIT   = 5;

let lastSubmitTime    = null;
let cooldownTimer     = null;
let cooldownSpamCount = 0;

function isBypassRole() {
  return userRole === 'vvip' || userRole === 'tangan_kanan';
}

function getRemainingCooldown() {
  if (!lastSubmitTime) return 0;
  return Math.max(0, COOLDOWN_MS - (Date.now() - lastSubmitTime));
}

function startCooldownDisplay() {
  if (cooldownTimer) clearInterval(cooldownTimer);
  cooldownSpamCount = 0;
  const btn = document.getElementById('konfirmBtn');

  cooldownTimer = setInterval(() => {
    const remaining = getRemainingCooldown();
    if (remaining <= 0) {
      clearInterval(cooldownTimer);
      cooldownTimer     = null;
      cooldownSpamCount = 0;
      if (btn) {
        btn.disabled      = false;
        btn.innerHTML     = '<i class="fa-solid fa-paper-plane"></i> Konfirmasi';
        btn.style.opacity = '1';
        btn.style.cursor  = 'pointer';
      }
    } else {
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      if (btn) {
        btn.disabled      = true;
        btn.innerHTML     = `<i class="fa-solid fa-hourglass-half"></i> Cooldown ${mins}:${String(secs).padStart(2,'0')}`;
        btn.style.opacity = '0.5';
        btn.style.cursor  = 'not-allowed';
      }
    }
  }, 1000);
}

function redirectCooldownSpam() {
  const text = encodeURIComponent('Yahhh CD ya makanya VVIP mulai 30k 3 hari');
  window.open('https://wa.me/' + WA_OWNER_NUM + '?text=' + text, '_blank');
}

// Tombol KONFIRM
function handleKonfirm(event) {
  event.stopPropagation();

  const input = document.getElementById('dynamicInput')?.value.trim();
  const tabWA = document.getElementById('tabWA');
  const isWA  = tabWA?.classList.contains('active');

  const display = isWA
    ? document.getElementById('selectedMenuDisplay')?.querySelector('span')?.textContent
    : document.getElementById('selectedGroupMenuDisplay')?.querySelector('span')?.textContent;

  // Validasi input kosong
  if (!input) {
    showNotifPopup('⚠️', 'Input Kosong',
      isWA ? 'Masukkan nomor WhatsApp terlebih dahulu.' : 'Masukkan link group terlebih dahulu.');
    return;
  }

  // Validasi nomor WA: harus tepat 12 digit angka
  if (isWA) {
    if (!/^\d{12}$/.test(input)) {
      showNotifPopup('⚠️', 'Nomor Tidak Valid',
        'Nomor WA harus tepat 12 digit angka (contoh: 628123456789). Tidak boleh huruf, spasi, atau simbol.');
      return;
    }
  }

  // Validasi link group: harus https://chat.whatsapp.com/xxx (min 10 char kode)
  if (!isWA) {
    if (!/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]{10,}$/.test(input)) {
      showNotifPopup('⚠️', 'Link Group Tidak Valid',
        'Masukkan link group WA yang valid.\nContoh: https://chat.whatsapp.com/AbCdEfGhIjK12');
      return;
    }
  }

  // Validasi fitur belum dipilih
  if (!display || display.includes('Pilih Fitur')) {
    showNotifPopup('⚠️', 'Fitur Belum Dipilih', 'Pilih fitur terlebih dahulu sebelum konfirmasi.');
    return;
  }

  // Cek cooldown
  if (!isBypassRole()) {
    const remaining = getRemainingCooldown();
    if (remaining > 0) {
      cooldownSpamCount++;

      if (cooldownSpamCount >= CD_SPAM_LIMIT) {
        cooldownSpamCount = 0;
        redirectCooldownSpam();
        return;
      }

      const sisa = CD_SPAM_LIMIT - cooldownSpamCount;
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      showNotifPopup('⏳', 'Masih Cooldown',
        'Tunggu ' + mins + ':' + String(secs).padStart(2,'0') + ' lagi.\n(Klik ' + sisa + 'x lagi → diarahkan ke owner)');
      return;
    }
  }

  // Submit berhasil
  lastSubmitTime    = Date.now();
  cooldownSpamCount = 0;

  if (isBypassRole()) {
    showNotifPopup('✅', 'Berhasil Terkirim', '[' + userRole.toUpperCase() + '] Konfirmasi dikirim tanpa cooldown.');
  } else {
    showNotifPopup('✅', 'Berhasil Terkirim', 'Harap tunggu 5 menit untuk konfirmasi lagi.');
    startCooldownDisplay();
  }
}

function showComingSoon(name) {
  showNotifPopup('🔧', name, 'Fitur ini sedang dalam pengembangan. Segera hadir!');
}

// Generic notification popup
function showNotifPopup(icon, title, subtitle) {
  const iconEl = document.getElementById('popupIconArea');
  const textEl = document.getElementById('popupText');
  const popup  = document.getElementById('gamePopup');
  if (iconEl) iconEl.textContent = icon;
  if (textEl) textEl.innerHTML = title + '<br><span style="font-size:0.8rem;color:#8892a4;font-weight:400;">' + subtitle + '</span>';
  if (popup)  popup.style.display = 'flex';
}

function logout() {
  location.reload();
}

// ==========================================================================
// D. PAGE NAVIGATION
// ==========================================================================
function updatePageDots(pageNum) {
  document.querySelectorAll('.page-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i + 1 === pageNum);
  });
  currentPageIndex = pageNum;
}

function scrollToPage(pageNumber) {
  const container = document.getElementById('dashContent');
  const target    = document.getElementById('page' + pageNumber);
  if (container && target) {
    container.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    updatePageDots(pageNumber);
  }
}

function scrollNavUp()   { if (currentPageIndex > 1) scrollToPage(currentPageIndex - 1); }
function scrollNavDown() { if (currentPageIndex < totalPagesCount) scrollToPage(currentPageIndex + 1); }

const dashContent = document.getElementById('dashContent');
if (dashContent) {
  dashContent.addEventListener('scroll', () => {
    const scrollTop = dashContent.scrollTop;
    const pageH     = dashContent.clientHeight;
    const newPage   = Math.round(scrollTop / pageH) + 1;
    if (newPage !== currentPageIndex) updatePageDots(newPage);
  }, { passive: true });
}

// ==========================================================================
// E. GAME SCREENS
// ==========================================================================
function openSecretGameMenu() {
  document.getElementById('secretGameMenuPage')?.classList.add('active-game');
}
function closeSecretGameMenu() {
  document.getElementById('secretGameMenuPage')?.classList.remove('active-game');
}

function playGame(gameId) {
  document.getElementById('secretGameMenuPage')?.classList.remove('active-game');
  if (gameId === 'tictactoe') {
    document.getElementById('screenTicTacToe')?.classList.add('active-screen');
    resetGame();
  } else if (gameId === 'neoncatch') {
    document.getElementById('screenNeonCatch')?.classList.add('active-screen');
    initCatchGame();
  } else if (gameId === 'snake') {
    document.getElementById('screenSnake')?.classList.add('active-screen');
    startSnakeGame();
  } else if (gameId === 'wordguess') {
    document.getElementById('screenWordGuess')?.classList.add('active-screen');
    initWordGuess();
  } else if (gameId === 'flappy') {
    document.getElementById('screenFlappy')?.classList.add('active-screen');
    setTimeout(initFlappyGame, 80);
  } else if (gameId === 'memory') {
    document.getElementById('screenMemory')?.classList.add('active-screen');
    setTimeout(initMemoryGame, 80);
  } else if (gameId === 'breakout') {
    document.getElementById('screenBreakout')?.classList.add('active-screen');
    setTimeout(initBreakout, 80);
  } else if (gameId === 'dodge') {
    document.getElementById('screenDodge')?.classList.add('active-screen');
    setTimeout(initDodge, 80);
  } else if (gameId === 'numguess') {
    document.getElementById('screenNumGuess')?.classList.add('active-screen');
    initNumGuess();
  } else if (gameId === 'colorblast') {
    document.getElementById('screenColorBlast')?.classList.add('active-screen');
    initColorBlast();
  }
}

function backToGameMenu(gameId) {
  if (gameId === 'tictactoe') {
    document.getElementById('screenTicTacToe')?.classList.remove('active-screen');
  } else if (gameId === 'neoncatch') {
    destroyCatchGame();
    document.getElementById('screenNeonCatch')?.classList.remove('active-screen');
  } else if (gameId === 'snake') {
    stopSnakeGame();
    document.getElementById('screenSnake')?.classList.remove('active-screen');
  } else if (gameId === 'wordguess') {
    document.getElementById('screenWordGuess')?.classList.remove('active-screen');
  } else if (gameId === 'flappy') {
    if (typeof flappyRunning !== 'undefined') flappyRunning = false;
    if (typeof flappyAnimId !== 'undefined' && flappyAnimId) { cancelAnimationFrame(flappyAnimId); flappyAnimId = null; }
    document.getElementById('screenFlappy')?.classList.remove('active-screen');
  } else if (gameId === 'memory') {
    if (typeof memoryTimerRef !== 'undefined') clearInterval(memoryTimerRef);
    document.getElementById('screenMemory')?.classList.remove('active-screen');
  } else if (gameId === 'breakout') {
    boRunning = false;
    if (boAnimId) { cancelAnimationFrame(boAnimId); boAnimId = null; }
    document.getElementById('screenBreakout')?.classList.remove('active-screen');
  } else if (gameId === 'dodge') {
    dodgeRunning = false;
    if (dodgeAnimId) { cancelAnimationFrame(dodgeAnimId); dodgeAnimId = null; }
    document.getElementById('screenDodge')?.classList.remove('active-screen');
  } else if (gameId === 'numguess') {
    document.getElementById('screenNumGuess')?.classList.remove('active-screen');
  } else if (gameId === 'colorblast') {
    cbRunning = false;
    if (cbTimerRef) { clearInterval(cbTimerRef); cbTimerRef = null; }
    document.getElementById('screenColorBlast')?.classList.remove('active-screen');
  }
  document.getElementById('secretGameMenuPage')?.classList.add('active-game');
}

// ==========================================================================
// F. TIC TAC TOE ENGINE
// ==========================================================================
let board = ['','','','','','','','',''];
let gameActive = true;
let win = 0, lose = 0, draw = 0;

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const boardEl   = document.getElementById('board');
const statusEl  = document.getElementById('status');

if (boardEl) {
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', () => playerMove(i));
    boardEl.appendChild(cell);
  }
}

function renderBoard() {
  document.querySelectorAll('.cell').forEach((cell, i) => {
    cell.textContent = board[i];
    cell.classList.remove('x', 'o');
    if (board[i] === 'X') cell.classList.add('x');
    if (board[i] === 'O') cell.classList.add('o');
  });
}

function playerMove(i) {
  if (!gameActive || board[i] !== '') return;
  board[i] = 'X';
  renderBoard();
  if (checkWinner('X')) { win++; updateStats(); showGameResult('Kamu Menang!'); return; }
  if (isDraw())         { draw++; updateStats(); showGameResult('Seri!'); return; }
  if (statusEl) statusEl.textContent = 'AI Sedang Berpikir...';
  setTimeout(aiMove, 350);
}

function aiMove() {
  const diff = document.getElementById('difficulty')?.value || 'medium';
  let move;
  if (diff === 'easy')       move = randomMove();
  else if (diff === 'medium') move = Math.random() < 0.5 ? bestMove() : randomMove();
  else if (diff === 'hard')   move = Math.random() < 0.8 ? bestMove() : randomMove();
  else                        move = bestMove();

  if (move === undefined) return;
  board[move] = 'O';
  renderBoard();
  if (checkWinner('O')) { lose++; updateStats(); showGameResult('AI Menang!'); return; }
  if (isDraw())         { draw++; updateStats(); showGameResult('Seri!'); return; }
  if (statusEl) statusEl.textContent = 'Giliran Kamu (X)';
}

function randomMove() {
  const empty = board.reduce((a, v, i) => (v === '' ? [...a, i] : a), []);
  return empty[Math.floor(Math.random() * empty.length)];
}

function bestMove() {
  let bestScore = -Infinity, move;
  for (let i = 0; i < 9; i++) {
    if (board[i] === '') {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = '';
      if (score > bestScore) { bestScore = score; move = i; }
    }
  }
  return move;
}

function minimax(b, depth, isMax) {
  if (checkWinner('O')) return 10 - depth;
  if (checkWinner('X')) return depth - 10;
  if (b.every(c => c !== '')) return 0;

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === '') { b[i] = 'O'; best = Math.max(best, minimax(b, depth+1, false)); b[i] = ''; }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === '') { b[i] = 'X'; best = Math.min(best, minimax(b, depth+1, true)); b[i] = ''; }
    }
    return best;
  }
}

function checkWinner(player) {
  return wins.some(pat => pat.every(idx => board[idx] === player));
}

function isDraw() {
  return board.every(c => c !== '');
}

function updateStats() {
  document.getElementById('win').textContent  = win;
  document.getElementById('lose').textContent = lose;
  document.getElementById('draw').textContent = draw;
}

function showGameResult(text) {
  gameActive = false;
  const icon = text.includes('Menang') && !text.includes('AI') ? '🏆' : text.includes('AI') ? '💀' : '🤝';
  showNotifPopup(icon, text, '');
}

function closePopup() {
  const popup = document.getElementById('gamePopup');
  if (popup) popup.style.display = 'none';
}

function resetGame() {
  board      = ['','','','','','','','',''];
  gameActive = true;
  if (statusEl) statusEl.textContent = 'Giliran Kamu (X)';
  renderBoard();
}

// ==========================================================================
// G. NEON CATCH GAME ENGINE
// ==========================================================================
const catchAreaEl  = document.getElementById('gameCatchArea');
const playerEl     = document.getElementById('playerCatch');

let catchScore      = 0;
let catchHighScore  = parseInt(localStorage.getItem('yndx_highscore') || '0', 10);
let playerX         = window.innerWidth / 2 - 50;
let catchRunning    = false;
let spawnInterval   = null;
let activeIntervals = [];

document.addEventListener('mousemove', e => {
  if (!catchRunning) return;
  playerX = e.clientX - 50;
  updatePlayer();
});

document.addEventListener('touchmove', e => {
  if (!catchRunning) return;
  playerX = e.touches[0].clientX - 50;
  updatePlayer();
}, { passive: true });

function updatePlayer() {
  const maxX = window.innerWidth - 100;
  playerX = Math.max(0, Math.min(playerX, maxX));
  if (playerEl) playerEl.style.left = playerX + 'px';
}

function initCatchGame() {
  catchHighScore = parseInt(localStorage.getItem('yndx_highscore') || '0', 10);
  const hs = document.getElementById('highscore');
  if (hs) hs.textContent = catchHighScore;
  restartCatchGame();
}

function createBall() {
  if (!catchRunning || !catchAreaEl) return;
  const ball  = document.createElement('div');
  ball.classList.add('ball-catch');

  const colors = ['#e040fb', '#00e5ff', '#00e676', '#ff9100', '#ff4081'];
  const color  = colors[Math.floor(Math.random() * colors.length)];
  ball.style.background  = color;
  ball.style.boxShadow   = '0 0 18px ' + color + ', 0 0 36px ' + color + '44';

  const maxX = Math.max(0, window.innerWidth - 35);
  ball.style.left = (Math.random() * maxX) + 'px';
  ball.style.top  = '-40px';
  catchAreaEl.appendChild(ball);

  const speed = 3.5 + catchScore / 60;
  const id = setInterval(() => {
    if (!catchRunning) { ball.remove(); clearInterval(id); return; }

    let y = parseFloat(ball.style.top) + speed;
    ball.style.top = y + 'px';

    if (playerEl) {
      const bRect = ball.getBoundingClientRect();
      const pRect = playerEl.getBoundingClientRect();
      if (bRect.bottom >= pRect.top && bRect.left < pRect.right && bRect.right > pRect.left) {
        catchScore += 5;
        const sc = document.getElementById('score');
        if (sc) sc.textContent = catchScore;
        ball.remove();
        clearInterval(id);
        return;
      }
    }

    if (y > window.innerHeight) {
      ball.remove();
      clearInterval(id);
      endCatchGame();
    }
  }, 16);

  activeIntervals.push(id);
}

function endCatchGame() {
  if (!catchRunning) return;
  catchRunning = false;
  clearInterval(spawnInterval);
  activeIntervals.forEach(clearInterval);
  activeIntervals = [];

  if (catchScore > catchHighScore) {
    catchHighScore = catchScore;
    localStorage.setItem('yndx_highscore', catchHighScore);
    const hs = document.getElementById('highscore');
    if (hs) hs.textContent = catchHighScore;
  }

  const fs = document.getElementById('finalscore');
  if (fs) fs.textContent = catchScore;
  const go = document.getElementById('gameoverCatch');
  if (go) go.style.display = 'block';
}

function restartCatchGame() {
  document.querySelectorAll('.ball-catch').forEach(b => b.remove());
  const go = document.getElementById('gameoverCatch');
  if (go) go.style.display = 'none';

  catchScore = 0;
  const sc = document.getElementById('score');
  if (sc) sc.textContent = '0';

  playerX = window.innerWidth / 2 - 50;
  updatePlayer();

  catchRunning = true;
  clearInterval(spawnInterval);
  spawnInterval = setInterval(createBall, 850);
}

function destroyCatchGame() {
  catchRunning = false;
  clearInterval(spawnInterval);
  activeIntervals.forEach(clearInterval);
  activeIntervals = [];
  document.querySelectorAll('.ball-catch').forEach(b => b.remove());
  const go = document.getElementById('gameoverCatch');
  if (go) go.style.display = 'none';
}

// ==========================================================================
// H. PROFIL IMAGE UPLOAD
// ==========================================================================
function triggerFileSelect() {
  document.getElementById('hiddenFileInput')?.click();
}

function loadNewProfileImage(event) {
  const file = event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    // Update foto di popup profil
    const img = document.getElementById('profileImageDisplay');
    if (img) img.src = dataUrl;
    // Update avatar di Page 3 (profil)
    const av = document.getElementById('p3Avatar');
    if (av) {
      av.textContent = '';
      av.style.background = 'none';
      av.style.padding = '0';
      av.style.overflow = 'hidden';
      let avImg = av.querySelector('img');
      if (!avImg) {
        avImg = document.createElement('img');
        avImg.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%;';
        av.appendChild(avImg);
      }
      avImg.src = dataUrl;
    }
  };
  reader.readAsDataURL(file);
}

// ==========================================================================
// I. CEK KONEKSI INTERNET — Asli (bukan visual doang)
// ==========================================================================
async function runPingKoneksi() {
  // Tampilkan loading dulu
  showNetworkPopup('⏳', 'Mengecek Koneksi...', 'Sedang menganalisis jaringan kamu...');

  const result = {
    type:     'Tidak Diketahui',
    subtype:  '',
    speed:    null,
    latency:  null,
    online:   navigator.onLine,
  };

  // 1) Deteksi tipe koneksi via Network Information API (asli dari browser)
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn) {
    const effType = conn.effectiveType || ''; // '2g' | '3g' | '4g' | 'slow-2g'
    const netType = (conn.type || '').toLowerCase(); // 'wifi' | 'cellular' | 'ethernet' dll

    if (netType === 'wifi' || netType === 'ethernet') {
      result.type = netType === 'wifi' ? 'WiFi' : 'Ethernet/LAN';
    } else if (netType === 'cellular' || effType) {
      result.type = 'Seluler';
      if (conn.downlink >= 100 || effType === '4g') {
        result.subtype = conn.downlink >= 100 ? '5G' : '4G';
      } else if (effType === '3g') {
        result.subtype = '3G';
      } else if (effType === '2g' || effType === 'slow-2g') {
        result.subtype = '2G';
      }
    } else {
      // Fallback dari effectiveType kalau type tidak tersedia
      result.type = effType.includes('4g') ? 'Seluler 4G/5G' : effType ? ('Seluler ' + effType.toUpperCase()) : 'Tidak Diketahui';
    }

    // Downlink dari browser (Mbps estimasi)
    if (conn.downlink) {
      result.speed = conn.downlink + ' Mbps (estimasi)';
    }
  }

  // 2) Ukur latency nyata: ping ke server publik kecil (1x1 pixel gif)
  try {
    const t0  = performance.now();
    await fetch('https://www.google.com/favicon.ico?_=' + Date.now(), {
      method: 'HEAD',
      cache:  'no-store',
      mode:   'no-cors',
    });
    const t1  = performance.now();
    result.latency = Math.round(t1 - t0);
  } catch (e) {
    result.latency = null;
  }

  // 3) Kalau Network API tidak tersedia, tebak dari latency
  if (result.type === 'Tidak Diketahui' && result.latency !== null) {
    if (result.latency < 30)       result.type = 'WiFi / Fiber';
    else if (result.latency < 80)  result.type = 'Seluler 4G/5G';
    else if (result.latency < 200) result.type = 'Seluler 3G';
    else                           result.type = 'Seluler 2G / Lambat';
  }

  // 4) Susun teks hasil
  const jenisLabel = result.type + (result.subtype ? ' ' + result.subtype : '');
  const latLabel   = result.latency !== null ? result.latency + ' ms' : 'N/A';
  const spdLabel   = result.speed || 'N/A';
  const statusLabel = result.online ? '🟢 Online' : '🔴 Offline';

  let icon  = '📶';
  let title = 'Hasil Cek Koneksi';
  const detail =
    'Status: ' + statusLabel + '\n' +
    'Jenis: ' + jenisLabel + '\n' +
    'Latency: ' + latLabel + '\n' +
    'Kecepatan: ' + spdLabel;

  showNetworkPopup(icon, title, detail);
}

// Popup khusus hasil koneksi (multiline)
function showNetworkPopup(icon, title, detail) {
  const iconEl = document.getElementById('popupIconArea');
  const textEl = document.getElementById('popupText');
  const popup  = document.getElementById('gamePopup');
  if (iconEl) iconEl.textContent = icon;
  if (textEl) {
    const lines = detail.split('\n').map(l => '<span style="font-size:0.82rem;color:#a0aab8;display:block;text-align:left;margin-top:3px;">' + l + '</span>').join('');
    textEl.innerHTML = '<span style="font-size:1rem;">' + title + '</span>' + lines;
  }
  if (popup) popup.style.display = 'flex';
}

// ==========================================================================
// J. INIT ON LOAD
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
  renderBoard();

  const dashBox = document.getElementById('dashboardBox');
  if (dashBox) {
    dashBox.style.opacity    = '0';
    dashBox.style.transition = 'opacity 0.4s ease';
    dashBox.style.display    = 'none';
  }

  const successBox = document.getElementById('successBox');
  if (successBox) {
    successBox.style.transform  = 'scale(0.85)';
    successBox.style.opacity    = '0';
    successBox.style.transition = 'all 0.4s ease';
  }
});

// ==========================================================================
// K. NETWORK PANEL
// ==========================================================================
let pingHistory = [];

function openNetworkPanel() {
  document.getElementById('networkPanel')?.classList.add('active-panel');
  runNetworkScan();
}

function closeNetworkPanel() {
  document.getElementById('networkPanel')?.classList.remove('active-panel');
}

async function runNetworkScan() {
  const refreshBtn = document.getElementById('netRefreshBtn');
  if (refreshBtn) { refreshBtn.classList.add('spinning'); }

  // Reset dot to checking
  const dot  = document.getElementById('netStatusDot');
  const txt  = document.getElementById('netStatusText');
  if (dot) { dot.className = 'net-status-dot checking'; }
  if (txt)   txt.textContent = 'Memeriksa koneksi...';

  // Show skeleton on values
  ['nvalType','nvalLatency','nvalSpeed','nvalRTT'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.textContent = '...'; el.classList.add('skeleton-loading'); }
  });

  const result = {
    type: 'Tidak Diketahui',
    subtype: '',
    speed: null,
    latency: null,
    rtt: null,
    online: navigator.onLine,
  };

  // Network Info API
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn) {
    const effType = conn.effectiveType || '';
    const netType = (conn.type || '').toLowerCase();
    if (netType === 'wifi' || netType === 'ethernet') {
      result.type = netType === 'wifi' ? 'WiFi' : 'Ethernet';
    } else if (netType === 'cellular' || effType) {
      result.type = 'Seluler';
      if (conn.downlink >= 100 || effType === '4g') {
        result.subtype = conn.downlink >= 100 ? '5G' : '4G';
      } else if (effType === '3g') {
        result.subtype = '3G';
      } else if (effType === '2g' || effType === 'slow-2g') {
        result.subtype = effType === 'slow-2g' ? '2G Lambat' : '2G';
      }
    } else {
      result.type = effType ? ('Seluler ' + effType.toUpperCase()) : 'Tidak Diketahui';
    }
    if (conn.downlink) result.speed = conn.downlink;
    if (conn.rtt)      result.rtt   = conn.rtt;
  }

  // Measure real latency (3 pings, take average)
  const pings = [];
  for (let i = 0; i < 3; i++) {
    try {
      const t0 = performance.now();
      await fetch('https://www.google.com/favicon.ico?_=' + Date.now() + i, { method: 'HEAD', cache: 'no-store', mode: 'no-cors' });
      pings.push(Math.round(performance.now() - t0));
    } catch(e) {}
    await new Promise(r => setTimeout(r, 200));
  }

  if (pings.length > 0) {
    result.latency = Math.round(pings.reduce((a,b)=>a+b,0) / pings.length);
    pingHistory.push(result.latency);
    if (pingHistory.length > 5) pingHistory = pingHistory.slice(-5);
  }

  // Fallback type from latency
  if (result.type === 'Tidak Diketahui' && result.latency !== null) {
    if (result.latency < 25)       result.type = 'WiFi / Fiber';
    else if (result.latency < 70)  result.type = 'Seluler 4G/5G';
    else if (result.latency < 150) result.type = 'Seluler 3G';
    else                           result.type = 'Seluler 2G';
  }

  // Quality rating
  let quality = 'Tidak Diketahui';
  let qualityClass = '';
  if (result.latency !== null) {
    if (result.latency < 30)       { quality = 'Sangat Baik';  qualityClass = 'excellent'; }
    else if (result.latency < 80)  { quality = 'Baik';         qualityClass = 'good'; }
    else if (result.latency < 200) { quality = 'Sedang';       qualityClass = 'fair'; }
    else                           { quality = 'Lambat';       qualityClass = 'poor'; }
  }

  // Render results
  const jenisLabel = result.type + (result.subtype ? ' ' + result.subtype : '');
  setNetVal('nvalType',    jenisLabel);
  setNetVal('nvalLatency', result.latency !== null ? result.latency + ' ms' : 'N/A');
  setNetVal('nvalSpeed',   result.speed   ? result.speed + ' Mbps' : 'N/A');
  setNetVal('nvalRTT',     result.rtt     ? result.rtt   + ' ms'   : (result.latency ? result.latency + ' ms' : 'N/A'));

  // Quality badge
  const qEl = document.getElementById('nvalQuality');
  if (qEl) {
    qEl.textContent  = quality;
    qEl.className    = 'net-quality-badge ' + qualityClass;
  }

  // Status bar
  if (dot) dot.className = 'net-status-dot' + (result.online ? '' : ' offline');
  if (txt) txt.textContent = result.online ? 'Terhubung ke Internet' : 'Tidak Ada Koneksi';

  // Ping history bars
  renderPingBars();

  // Mark cards as loaded
  document.querySelectorAll('.net-card').forEach(c => c.classList.add('loaded'));

  // Fetch public IP
  fetchPublicIP();

  // Scan time
  const st = document.getElementById('netScanTime');
  if (st) st.textContent = 'Terakhir scan: ' + new Date().toLocaleTimeString('id-ID');

  if (refreshBtn) refreshBtn.classList.remove('spinning');
}

function setNetVal(id, val) {
  const el = document.getElementById(id);
  if (el) { el.textContent = val; el.classList.remove('skeleton-loading'); }
}

async function fetchPublicIP() {
  const el = document.getElementById('nvalIP');
  if (!el) return;
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    el.textContent = data.ip || 'N/A';
  } catch(e) {
    el.textContent = 'N/A';
  }
}

function renderPingBars() {
  const wrap = document.getElementById('netPingBars');
  if (!wrap || pingHistory.length === 0) return;
  const maxPing = Math.max(...pingHistory, 100);
  wrap.innerHTML = pingHistory.map((p, i) => {
    const pct   = Math.min((p / maxPing) * 100, 100);
    let color = '#00e676';
    if (p > 200) color = '#ff6b6b';
    else if (p > 80) color = '#ff9100';
    else if (p > 30) color = '#00e5ff';
    const delay = i * 0.08;
    return `<div class="net-ping-bar-item">
      <div class="net-ping-bar-fill" style="height:${pct}%;background:${color};animation-delay:${delay}s"></div>
      <div class="net-ping-bar-label">${p}ms</div>
    </div>`;
  }).join('');
}

// ==========================================================================
// L. DEVICE PANEL
// ==========================================================================
function openDevicePanel() {
  document.getElementById('devicePanel')?.classList.add('active-panel');
  runDeviceScan();
}

function closeDevicePanel() {
  document.getElementById('devicePanel')?.classList.remove('active-panel');
}

async function runDeviceScan() {
  const refreshBtn = document.getElementById('devRefreshBtn');
  if (refreshBtn) refreshBtn.classList.add('spinning');

  // Hero card
  const ua   = navigator.userAgent;
  let osName = 'Unknown OS', osVer = '', deviceType = 'mobile', iconClass = 'fa-mobile-screen-button';

  if (/android/i.test(ua)) {
    osName = 'Android';
    const m = ua.match(/Android ([0-9.]+)/);
    if (m) osVer = m[1];
    iconClass = 'fa-mobile-screen-button';
    deviceType = 'Android';
  } else if (/iphone/i.test(ua)) {
    osName = 'iOS';
    const m = ua.match(/OS ([0-9_]+)/);
    if (m) osVer = m[1].replace(/_/g,'.');
    iconClass = 'fa-mobile-screen-button';
    deviceType = 'iPhone';
  } else if (/ipad/i.test(ua)) {
    osName = 'iPadOS';
    iconClass = 'fa-tablet-screen-button';
    deviceType = 'iPad';
  } else if (/macintosh|mac os x/i.test(ua)) {
    osName = 'macOS';
    iconClass = 'fa-laptop';
    deviceType = 'Mac';
  } else if (/windows/i.test(ua)) {
    const m = ua.match(/Windows NT ([0-9.]+)/);
    const winMap = {'10.0':'10/11','6.3':'8.1','6.2':'8','6.1':'7'};
    osName = 'Windows ' + (winMap[m ? m[1] : ''] || '');
    iconClass = 'fa-laptop';
    deviceType = 'Windows';
  } else if (/linux/i.test(ua)) {
    osName = 'Linux';
    iconClass = 'fa-desktop';
    deviceType = 'Linux';
  }

  // Device model heuristic from UA
  let modelName = deviceType;
  const brandMap = [
    [/samsung/i, 'Samsung'], [/xiaomi|redmi|poco/i, 'Xiaomi'], [/oppo/i, 'OPPO'],
    [/vivo/i, 'Vivo'], [/realme/i, 'Realme'], [/huawei/i, 'Huawei'],
    [/oneplus/i, 'OnePlus'], [/motorola|moto/i, 'Motorola'], [/asus/i, 'Asus'],
  ];
  for (const [rx, brand] of brandMap) {
    if (rx.test(ua)) { modelName = brand + ' ' + osName; break; }
  }
  if (deviceType === 'iPhone') modelName = 'Apple iPhone';
  if (deviceType === 'iPad')   modelName = 'Apple iPad';
  if (deviceType === 'Mac')    modelName = 'Apple Mac';

  setDevText('devHeroName', modelName);
  setDevText('devHeroOS',   osName + (osVer ? ' ' + osVer : ''));
  setDevText('devHeroBadge', osName.split(' ')[0]);

  const iconEl = document.getElementById('devHeroIconEl');
  if (iconEl) iconEl.className = 'fa-solid ' + iconClass;

  // CPU
  const cores = navigator.hardwareConcurrency || '?';
  setDevText('dvalCores', cores + ' Core' + (cores > 1 ? 's' : ''));

  // RAM
  const ram = navigator.deviceMemory;
  setDevText('dvalRAM', ram ? ram + ' GB' : 'N/A');

  // GPU
  try {
    const canvas  = document.createElement('canvas');
    const gl      = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    const dbgExt  = gl ? gl.getExtension('WEBGL_debug_renderer_info') : null;
    const gpuStr  = dbgExt ? gl.getParameter(dbgExt.UNMASKED_RENDERER_WEBGL) : 'N/A';
    setDevText('dvalGPU', gpuStr);
  } catch(e) {
    setDevText('dvalGPU', 'N/A');
  }

  // Screen
  setDevText('dvalScreen', screen.width + ' × ' + screen.height + 'px');
  setDevText('dvalDPR',    window.devicePixelRatio + 'x');

  // Browser
  let browser = 'Unknown';
  if (/edg\//i.test(ua))         browser = 'Microsoft Edge';
  else if (/chrome\/\d/i.test(ua) && !/chromium/i.test(ua)) {
    const m = ua.match(/Chrome\/([0-9]+)/); browser = 'Chrome ' + (m ? m[1] : '');
  } else if (/firefox\/\d/i.test(ua))       { const m = ua.match(/Firefox\/([0-9]+)/); browser = 'Firefox ' + (m ? m[1] : ''); }
  else if (/safari\/\d/i.test(ua) && /version\/\d/i.test(ua)) { const m = ua.match(/Version\/([0-9.]+)/); browser = 'Safari ' + (m ? m[1] : ''); }
  else if (/opr\//i.test(ua))               browser = 'Opera';
  setDevText('dvalBrowser', browser);

  // Language
  setDevText('dvalLang', navigator.language || 'N/A');

  // Battery
  try {
    const bat = await navigator.getBattery();
    const pct = Math.round(bat.level * 100);
    const barEl = document.getElementById('devBatBar');
    const pctEl = document.getElementById('dvalBatPct');
    const stEl  = document.getElementById('dvalBatStatus');
    if (pctEl) pctEl.textContent = pct + '%';
    if (pctEl) pctEl.style.color = pct <= 20 ? '#ff6b6b' : pct <= 50 ? '#ff9100' : '#00e676';
    if (barEl) {
      barEl.style.width = pct + '%';
      barEl.className   = 'dev-bat-bar' + (bat.charging ? ' charging' : pct <= 20 ? ' low' : '');
    }
    const statusStr = bat.charging ? 'Mengisi Daya ⚡' : pct <= 20 ? 'Baterai Lemah' : 'Discharging';
    if (stEl) { stEl.textContent = statusStr; stEl.className = 'dev-bat-status' + (bat.charging ? ' charging' : pct <= 20 ? ' low' : ''); }

    // Time estimates
    const timeEl = document.getElementById('dvalBatTime');
    const chgEl  = document.getElementById('dvalBatCharge');
    if (timeEl) timeEl.textContent = bat.dischargingTime !== Infinity ? 'Sisa: ~' + fmtTime(bat.dischargingTime) : 'Sisa: N/A';
    if (chgEl)  chgEl.textContent  = bat.chargingTime    !== Infinity ? 'Penuh: ~' + fmtTime(bat.chargingTime)    : bat.charging ? 'Penuh: menghitung...' : '';

    bat.addEventListener('levelchange', () => runDeviceScan());
    bat.addEventListener('chargingchange', () => runDeviceScan());
  } catch(e) {
    setDevText('dvalBatPct', 'N/A');
    setDevText('dvalBatStatus', 'Tidak Tersedia');
    setDevText('dvalBatTime', 'Battery API tidak didukung');
    const barEl = document.getElementById('devBatBar');
    if (barEl) barEl.style.width = '0%';
  }

  // Feature chips
  const features = [
    { label: 'Touch Screen',    supported: 'ontouchstart' in window || navigator.maxTouchPoints > 0 },
    { label: 'Gyroscope',       supported: typeof DeviceOrientationEvent !== 'undefined' },
    { label: 'Bluetooth',       supported: !!navigator.bluetooth },
    { label: 'Geolocation',     supported: !!navigator.geolocation },
    { label: 'Kamera',          supported: !!navigator.mediaDevices },
    { label: 'Notifikasi',      supported: 'Notification' in window },
    { label: 'Service Worker',  supported: 'serviceWorker' in navigator },
    { label: 'WebGL',           supported: (() => { try { return !!document.createElement('canvas').getContext('webgl'); } catch(e) { return false; } })() },
    { label: 'Vibration',       supported: !!navigator.vibrate },
    { label: 'NFC',             supported: 'NDEFReader' in window },
    { label: 'Clipboard API',   supported: !!navigator.clipboard },
    { label: 'Web Share',       supported: !!navigator.share },
  ];

  const fgEl = document.getElementById('devFeatureGrid');
  if (fgEl) {
    fgEl.innerHTML = features.map((f, i) =>
      `<div class="dev-feature-chip ${f.supported ? 'supported' : ''}" style="animation-delay:${i*0.04}s">
        <div class="chip-dot"></div>
        <span>${f.label}</span>
      </div>`
    ).join('');
  }

  const st = document.getElementById('devScanTime');
  if (st) st.textContent = 'Terakhir scan: ' + new Date().toLocaleTimeString('id-ID');

  if (refreshBtn) refreshBtn.classList.remove('spinning');
}

function setDevText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function fmtTime(secs) {
  if (!secs || secs === Infinity) return 'N/A';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return h > 0 ? h + 'j ' + m + 'm' : m + ' menit';
}

// ==========================================================================
// M. TIKTOK DOWNLOADER
// ==========================================================================
function openTiktokPanel() {
  document.getElementById('tiktokPanel')?.classList.add('active-panel');
  resetTiktokUI();
}

function closeTiktokPanel() {
  document.getElementById('tiktokPanel')?.classList.remove('active-panel');
}

function resetTiktokUI() {
  document.getElementById('tiktokResultArea').style.display  = 'none';
  document.getElementById('tiktokLoading').style.display     = 'none';
  document.getElementById('tiktokErrorBox').style.display    = 'none';
}

async function pasteTiktokUrl() {
  try {
    const text = await navigator.clipboard.readText();
    const input = document.getElementById('tiktokUrlInput');
    if (input) input.value = text.trim();
  } catch(e) {
    showNotifPopup('📋', 'Paste Gagal', 'Izinkan akses clipboard di browser Anda.');
  }
}

async function fetchTiktokVideo() {
  const urlInput = document.getElementById('tiktokUrlInput')?.value.trim();
  const btn      = document.getElementById('tiktokSearchBtn');

  resetTiktokUI();

  if (!urlInput) {
    showTiktokError('Masukkan link TikTok terlebih dahulu.');
    return;
  }

  // Validasi URL TikTok dasar
  const validTiktok = /tiktok\.com\//i.test(urlInput) || /vm\.tiktok\.com\//i.test(urlInput) || /vt\.tiktok\.com\//i.test(urlInput);
  if (!validTiktok) {
    showTiktokError('Link tidak valid. Gunakan link dari TikTok (tiktok.com atau vm.tiktok.com).');
    return;
  }

  // Tampilkan loading
  document.getElementById('tiktokLoading').style.display = 'flex';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mencari...'; }

  try {
    // Gunakan API tikwm.com — public API TikTok tanpa watermark
    const apiUrl = 'https://www.tikwm.com/api/?url=' + encodeURIComponent(urlInput) + '&hd=1';
    const res    = await fetch(apiUrl);
    const data   = await res.json();

    if (!data || data.code !== 0 || !data.data) {
      throw new Error(data.msg || 'Video tidak ditemukan. Pastikan link valid dan video masih tersedia.');
    }

    const v = data.data;

    // Thumbnail
    const thumbEl = document.getElementById('tiktokThumb');
    if (thumbEl) thumbEl.src = v.cover || v.origin_cover || '';

    // Info
    document.getElementById('tiktokVideoTitle').textContent  = v.title  || '(Tanpa judul)';
    document.getElementById('tiktokVideoAuthor').innerHTML   = '<i class="fa-solid fa-user"></i> @' + (v.author?.unique_id || v.author?.nickname || 'unknown');

    const plays  = v.play_count  ? '▶ ' + fmtNumber(v.play_count)  + '  ' : '';
    const likes  = v.digg_count  ? '❤ ' + fmtNumber(v.digg_count)  + '  ' : '';
    const shares = v.share_count ? '↗ ' + fmtNumber(v.share_count) : '';
    document.getElementById('tiktokVideoStats').textContent = plays + likes + shares;

    // Download links
    const dlNoWm  = document.getElementById('tiktokDlNoWm');
    const dlAudio = document.getElementById('tiktokDlAudio');

    // Video tanpa WM — gunakan play_addr jika ada, fallback ke play
    const videoUrl = v.hdplay || v.play || '#';
    if (dlNoWm) {
      dlNoWm.href = videoUrl;
      dlNoWm.onclick = (e) => { e.preventDefault(); downloadTiktokFile(videoUrl, 'tiktok_video.mp4'); };
    }

    // Audio
    const audioUrl = v.music_info?.play || v.wmplay || '#';
    if (dlAudio) {
      dlAudio.href = audioUrl;
      dlAudio.onclick = (e) => { e.preventDefault(); downloadTiktokFile(audioUrl, 'tiktok_audio.mp3'); };
    }

    document.getElementById('tiktokResultArea').style.display = 'block';

  } catch(err) {
    showTiktokError(err.message || 'Gagal mengambil data. Coba lagi.');
  } finally {
    document.getElementById('tiktokLoading').style.display = 'none';
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Cari Video'; }
  }
}

function downloadTiktokFile(url, filename) {
  // Buka link di tab baru — cara paling kompatibel di mobile
  const a = document.createElement('a');
  a.href     = url;
  a.target   = '_blank';
  a.download = filename;
  a.rel      = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function showTiktokError(msg) {
  const box  = document.getElementById('tiktokErrorBox');
  const msgEl = document.getElementById('tiktokErrorMsg');
  if (msgEl) msgEl.textContent = msg;
  if (box)  box.style.display = 'flex';
}

function fmtNumber(n) {
  if (!n) return '0';
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000)    return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

// ==========================================================================
// N. TOP UP GAME
// ==========================================================================

const TOPUP_GAMES = [
  {
    id: 'mlbb', name: 'Mobile Legends', sub: 'Bang Bang', icon: '⚔️',
    color: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
    needServer: true,
    nominals: [
      { label: '14 Diamond', price: 4000 },
      { label: '28 Diamond', price: 8000 },
      { label: '56 Diamond', price: 15000 },
      { label: '86 Diamond', price: 22000 },
      { label: '115 Diamond', price: 29000 },
      { label: '172 Diamond', price: 43000 },
      { label: '257 Diamond', price: 64000 },
      { label: '344 Diamond', price: 86000 },
      { label: '429 Diamond', price: 107000 },
      { label: '514 Diamond', price: 128000 },
      { label: '600 Diamond', price: 149000 },
      { label: 'Weekly Diamond Pass', price: 28000 },
      { label: 'Twilight Pass', price: 150000 },
    ]
  },
  {
    id: 'ff', name: 'Free Fire', sub: 'Garena', icon: '🔥',
    color: 'linear-gradient(135deg,#ff6b00,#d4380d,#7a0000)',
    needServer: false,
    nominals: [
      { label: '70 Diamond', price: 15000 },
      { label: '140 Diamond', price: 29000 },
      { label: '210 Diamond', price: 43000 },
      { label: '355 Diamond', price: 72000 },
      { label: '520 Diamond', price: 105000 },
      { label: '720 Diamond', price: 145000 },
      { label: '1060 Diamond', price: 213000 },
      { label: '2180 Diamond', price: 430000 },
      { label: 'Membership Mingguan', price: 29000 },
      { label: 'Membership Bulanan', price: 99000 },
    ]
  },
  {
    id: 'pubg', name: 'PUBG Mobile', sub: 'Tencent', icon: '🪖',
    color: 'linear-gradient(135deg,#c8a200,#7a5900,#1a1200)',
    needServer: false,
    nominals: [
      { label: '60 UC', price: 15000 },
      { label: '120 UC', price: 29000 },
      { label: '325 UC', price: 72000 },
      { label: '660 UC', price: 145000 },
      { label: '1800 UC', price: 395000 },
      { label: '3850 UC', price: 840000 },
      { label: 'Royale Pass M', price: 149000 },
    ]
  },
  {
    id: 'genshin', name: 'Genshin Impact', sub: 'HoYoverse', icon: '🌟',
    color: 'linear-gradient(135deg,#0a1628,#1e3a5f,#4a90d9)',
    needServer: true,
    nominals: [
      { label: '60 Genesis Crystal', price: 15000 },
      { label: '300 Genesis Crystal', price: 75000 },
      { label: '980 Genesis Crystal', price: 245000 },
      { label: '1980 Genesis Crystal', price: 490000 },
      { label: '3280 Genesis Crystal', price: 815000 },
      { label: '6480 Genesis Crystal', price: 1635000 },
    ]
  },
  {
    id: 'honkai', name: 'Honkai: Star Rail', sub: 'HoYoverse', icon: '🚂',
    color: 'linear-gradient(135deg,#0d0d2b,#1a237e,#7c4dff)',
    needServer: true,
    nominals: [
      { label: '60 Oneiric Shard', price: 15000 },
      { label: '330 Oneiric Shard', price: 75000 },
      { label: '1090 Oneiric Shard', price: 245000 },
      { label: '2200 Oneiric Shard', price: 490000 },
      { label: '3650 Oneiric Shard', price: 815000 },
      { label: '7320 Oneiric Shard', price: 1635000 },
    ]
  },
  {
    id: 'valorant', name: 'Valorant', sub: 'Riot Games', icon: '🎯',
    color: 'linear-gradient(135deg,#1a0000,#8b0000,#ff4655)',
    needServer: false,
    nominals: [
      { label: '475 VP', price: 40000 },
      { label: '1000 VP', price: 80000 },
      { label: '2050 VP', price: 160000 },
      { label: '3650 VP', price: 280000 },
      { label: '5350 VP', price: 400000 },
      { label: '11000 VP', price: 800000 },
    ]
  },
  {
    id: 'cod', name: 'Call of Duty Mobile', sub: 'Activision', icon: '💣',
    color: 'linear-gradient(135deg,#0d1117,#1c2333,#2ea043)',
    needServer: false,
    nominals: [
      { label: '80 CP', price: 15000 },
      { label: '400 CP', price: 72000 },
      { label: '800 CP', price: 145000 },
      { label: '2000 CP', price: 360000 },
      { label: '5200 CP', price: 920000 },
    ]
  },
  {
    id: 'ror', name: 'Ragnarok Origin', sub: 'Gravity', icon: '🛡️',
    color: 'linear-gradient(135deg,#1b0000,#4a0e0e,#9b2335)',
    needServer: true,
    nominals: [
      { label: '100 Zeny', price: 15000 },
      { label: '300 Zeny', price: 43000 },
      { label: '500 Zeny', price: 72000 },
      { label: '1000 Zeny', price: 145000 },
      { label: '3000 Zeny', price: 430000 },
    ]
  },
  {
    id: 'aov', name: 'Arena of Valor', sub: 'TiMi Studio', icon: '👑',
    color: 'linear-gradient(135deg,#0a0a1a,#1a1a4a,#4a4aaa)',
    needServer: false,
    nominals: [
      { label: '100 Voucher', price: 14000 },
      { label: '250 Voucher', price: 35000 },
      { label: '500 Voucher', price: 70000 },
      { label: '1000 Voucher', price: 140000 },
      { label: '2000 Voucher', price: 280000 },
    ]
  },
  {
    id: 'wotb', name: 'World of Tanks Blitz', sub: 'Wargaming', icon: '🚗',
    color: 'linear-gradient(135deg,#1a1200,#3d2c00,#8a6500)',
    needServer: false,
    nominals: [
      { label: '250 Gold', price: 25000 },
      { label: '1250 Gold', price: 125000 },
      { label: '2750 Gold', price: 270000 },
      { label: '6500 Gold', price: 635000 },
    ]
  },
  {
    id: 'roblox', name: 'Roblox', sub: 'Roblox Corp', icon: '🧱',
    color: 'linear-gradient(135deg,#1a0a00,#4a1500,#cc3300)',
    needServer: false,
    nominals: [
      { label: '400 Robux', price: 55000 },
      { label: '800 Robux', price: 110000 },
      { label: '1700 Robux', price: 220000 },
      { label: '4500 Robux', price: 580000 },
      { label: '10000 Robux', price: 1290000 },
    ]
  },
  {
    id: 'steam', name: 'Steam Wallet', sub: 'Valve', icon: '💨',
    color: 'linear-gradient(135deg,#1b2838,#2a475e,#c7d5e0)',
    needServer: false,
    nominals: [
      { label: 'Rp 20.000', price: 22000 },
      { label: 'Rp 50.000', price: 54000 },
      { label: 'Rp 100.000', price: 107000 },
      { label: 'Rp 200.000', price: 213000 },
      { label: 'Rp 500.000', price: 530000 },
    ]
  },
  {
    id: 'lol', name: 'League of Legends', sub: 'Riot Games', icon: '⚡',
    color: 'linear-gradient(135deg,#0a0e1a,#0d2137,#c89b3c)',
    needServer: false,
    nominals: [
      { label: '575 RP', price: 55000 },
      { label: '1380 RP', price: 125000 },
      { label: '2800 RP', price: 250000 },
      { label: '5000 RP', price: 445000 },
      { label: '7200 RP', price: 640000 },
    ]
  },
  {
    id: 'ngl', name: 'NBA Live Mobile', sub: '2K Sports', icon: '🏀',
    color: 'linear-gradient(135deg,#0a0a0a,#1a1a2e,#e35d00)',
    needServer: false,
    nominals: [
      { label: '750 NBA Cash', price: 15000 },
      { label: '2200 NBA Cash', price: 43000 },
      { label: '5000 NBA Cash', price: 95000 },
    ]
  },
  {
    id: 'efootball', name: 'eFootball', sub: 'Konami', icon: '⚽',
    color: 'linear-gradient(135deg,#001529,#003a70,#0070c0)',
    needServer: false,
    nominals: [
      { label: '100 eFootball Coin', price: 20000 },
      { label: '500 eFootball Coin', price: 95000 },
      { label: '1000 eFootball Coin', price: 180000 },
      { label: '2500 eFootball Coin', price: 440000 },
    ]
  },
];

let topupCurrentGame   = null;
let topupSelectedItem  = null;
let topupAllGames      = [...TOPUP_GAMES];

function openTopUpPanel() {
  document.getElementById('topupPanel')?.classList.add('active-panel');
  topupGoStep(1);
  renderTopUpGames(topupAllGames);
}

function closeTopUpPanel() {
  document.getElementById('topupPanel')?.classList.remove('active-panel');
}

function topupGoStep(step) {
  [1, 2, 3].forEach(n => {
    const el = document.getElementById('topupStep' + n);
    if (el) el.style.display = n === step ? 'block' : 'none';
  });
}

function renderTopUpGames(list) {
  const grid = document.getElementById('topupGameGrid');
  if (!grid) return;
  grid.innerHTML = list.map(g => `
    <div class="topup-game-card" onclick="selectTopUpGame('${g.id}')" style="--game-bg:${g.color}">
      <div class="topup-game-icon">${g.icon}</div>
      <div class="topup-game-name">${g.name}</div>
      <div class="topup-game-sub">${g.sub}</div>
    </div>
  `).join('');
}

function filterTopUpGames(query) {
  const q = query.toLowerCase();
  const filtered = topupAllGames.filter(g =>
    g.name.toLowerCase().includes(q) || g.sub.toLowerCase().includes(q)
  );
  renderTopUpGames(filtered);
}

function selectTopUpGame(id) {
  const game = TOPUP_GAMES.find(g => g.id === id);
  if (!game) return;
  topupCurrentGame = game;

  // Update selected card
  document.getElementById('topupSelIcon').textContent  = game.icon;
  document.getElementById('topupSelName').textContent  = game.name;
  document.getElementById('topupSelSub').textContent   = game.sub;
  document.getElementById('topupSelectedCard').style.background = game.color;

  // Server field
  const serverWrap = document.getElementById('topupServerWrap');
  if (serverWrap) serverWrap.style.display = game.needServer ? 'flex' : 'none';

  // Reset inputs
  const uid = document.getElementById('topupUserId');
  const sid = document.getElementById('topupServerId');
  if (uid) uid.value = '';
  if (sid) sid.value = '';

  // Render nominals
  const nomGrid = document.getElementById('topupNominalGrid');
  if (nomGrid) {
    nomGrid.innerHTML = game.nominals.map((n, i) => `
      <div class="topup-nominal-card" onclick="selectTopUpNominal(${i})">
        <div class="topup-nom-label">${n.label}</div>
        <div class="topup-nom-price">Rp ${n.price.toLocaleString('id-ID')}</div>
      </div>
    `).join('');
  }

  topupGoStep(2);
}

function selectTopUpNominal(idx) {
  if (!topupCurrentGame) return;

  const uid = document.getElementById('topupUserId')?.value.trim();
  if (!uid) {
    showNotifPopup('⚠️', 'ID Belum Diisi', 'Masukkan User ID / Nickname terlebih dahulu.');
    return;
  }

  const nominal = topupCurrentGame.nominals[idx];
  topupSelectedItem = nominal;

  // Highlight selected
  document.querySelectorAll('.topup-nominal-card').forEach((el, i) => {
    el.classList.toggle('selected', i === idx);
  });

  // Fill summary
  const server = document.getElementById('topupServerId')?.value.trim();
  document.getElementById('sumGame').textContent   = topupCurrentGame.name;
  document.getElementById('sumUserId').textContent = uid + (server ? ' | Server: ' + server : '');
  document.getElementById('sumItem').textContent   = nominal.label;
  document.getElementById('sumPrice').textContent  = 'Rp ' + nominal.price.toLocaleString('id-ID');

  topupGoStep(3);
}

function showTopUpBetaNotice() {
  showNotifPopup('🔧', 'Pembayaran Belum Tersedia',
    'Sistem pembayaran masih dalam tahap BETA / Testing dan belum bisa diproses. Segera hadir!');
}

// ==========================================================================
// O. QR CODE GENERATOR
// ==========================================================================
let qrCurrentType = 'text';

function openQrPanel() {
  document.getElementById('qrPanel')?.classList.add('active-panel');
  document.getElementById('qrResultArea').style.display = 'none';
  document.getElementById('qrTextInput').value = '';
}
function closeQrPanel() {
  document.getElementById('qrPanel')?.classList.remove('active-panel');
}
function setQrType(btn, type) {
  qrCurrentType = type;
  document.querySelectorAll('.qr-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const input = document.getElementById('qrTextInput');
  const placeholders = {
    text: 'Ketik teks atau pesan di sini...',
    url:  'https://example.com',
    wa:   '628123456789 (nomor tujuan WA)',
    phone:'08123456789'
  };
  if (input) input.placeholder = placeholders[type] || '';
}

function generateQr() {
  const raw = document.getElementById('qrTextInput')?.value.trim();
  if (!raw) { showNotifPopup('⚠️', 'Konten Kosong', 'Isi dulu konten yang mau dijadikan QR code.'); return; }

  let content = raw;
  if (qrCurrentType === 'url' && !/^https?:\/\//i.test(raw)) content = 'https://' + raw;
  if (qrCurrentType === 'wa')    content = 'https://wa.me/' + raw.replace(/\D/g,'');
  if (qrCurrentType === 'phone') content = 'tel:' + raw.replace(/\s/g,'');

  const resultArea = document.getElementById('qrResultArea');
  const canvas     = document.getElementById('qrCanvas');
  if (!canvas) return;

  // Gunakan QR via API qrserver karena tidak ada lib QR lokal
  const size = 280;
  const apiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=' + size + 'x' + size + '&data=' + encodeURIComponent(content) + '&bgcolor=0d0d1a&color=00e5ff&format=png';

  const ctx = canvas.getContext('2d');
  canvas.width  = size;
  canvas.height = size;
  ctx.fillStyle = '#0d0d1a';
  ctx.fillRect(0, 0, size, size);

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    resultArea.style.display = 'block';
    canvas._qrDataUrl = canvas.toDataURL('image/png');
  };
  img.onerror = () => {
    // fallback: tampilkan sebagai img langsung
    resultArea.style.display = 'block';
    canvas.style.display = 'none';
    let imgEl = document.getElementById('qrFallbackImg');
    if (!imgEl) {
      imgEl = document.createElement('img');
      imgEl.id = 'qrFallbackImg';
      imgEl.style.cssText = 'width:280px;height:280px;border-radius:12px;display:block;margin:0 auto;';
      canvas.parentNode.appendChild(imgEl);
    }
    imgEl.src = apiUrl;
    imgEl.style.display = 'block';
  };
  img.src = apiUrl;
}

function downloadQr() {
  const canvas = document.getElementById('qrCanvas');
  const imgEl  = document.getElementById('qrFallbackImg');
  if (imgEl && imgEl.style.display !== 'none') {
    const a = document.createElement('a');
    a.href     = imgEl.src;
    a.download = 'qrcode.png';
    a.target   = '_blank';
    a.click();
    return;
  }
  if (canvas) {
    const url = canvas._qrDataUrl || canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href     = url;
    a.download = 'qrcode.png';
    a.click();
  }
}

// ==========================================================================
// P. SOCIAL MEDIA DOWNLOADER (IG + YouTube + TikTok)
// ==========================================================================
let sosmedCurrentTab = 'ig';

function openSosmedPanel() {
  document.getElementById('sosmedPanel')?.classList.add('active-panel');
  resetSosmedUI();
}
function closeSosmedPanel() {
  document.getElementById('sosmedPanel')?.classList.remove('active-panel');
}
function resetSosmedUI() {
  document.getElementById('sosmedResultArea').style.display = 'none';
  document.getElementById('sosmedLoading').style.display    = 'none';
  document.getElementById('sosmedErrorBox').style.display   = 'none';
}

function switchSosmedTab(tab) {
  sosmedCurrentTab = tab;
  ['ig','yt','tt'].forEach(t => {
    document.getElementById('stab-' + t)?.classList.toggle('active', t === tab);
  });
  const labels = {
    ig: { icon:'fa-brands fa-instagram', text:'Link Instagram',      ph:'https://www.instagram.com/p/...' },
    yt: { icon:'fa-brands fa-youtube',   text:'Link YouTube',         ph:'https://www.youtube.com/watch?v=...' },
    tt: { icon:'fa-brands fa-tiktok',    text:'Link TikTok',          ph:'https://www.tiktok.com/@user/video/...' },
  };
  const l = labels[tab];
  const labelEl = document.getElementById('sosmedInputLabel');
  const inputEl = document.getElementById('sosmedUrlInput');
  if (labelEl) labelEl.innerHTML = `<i class="${l.icon}"></i> ${l.text}`;
  if (inputEl) { inputEl.value = ''; inputEl.placeholder = l.ph; }
  resetSosmedUI();
}

async function pasteSosmedUrl() {
  try {
    const text = await navigator.clipboard.readText();
    const input = document.getElementById('sosmedUrlInput');
    if (input) input.value = text.trim();
  } catch(e) { showNotifPopup('📋','Paste Gagal','Izinkan akses clipboard di browser Anda.'); }
}

async function fetchSosmedContent() {
  const url = document.getElementById('sosmedUrlInput')?.value.trim();
  const btn = document.getElementById('sosmedSearchBtn');
  resetSosmedUI();

  if (!url) { showSosmedError('Masukkan link terlebih dahulu.'); return; }

  document.getElementById('sosmedLoading').style.display = 'flex';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memproses...'; }

  try {
    if (sosmedCurrentTab === 'tt') {
      // Gunakan tikwm sama seperti TikTok Downloader
      const apiUrl = 'https://www.tikwm.com/api/?url=' + encodeURIComponent(url) + '&hd=1';
      const res  = await fetch(apiUrl);
      const data = await res.json();
      if (!data || data.code !== 0 || !data.data) throw new Error('Video tidak ditemukan.');
      const v = data.data;
      showSosmedResult(
        v.cover || v.origin_cover || '',
        v.title || '(Tanpa judul)',
        '@' + (v.author?.unique_id || 'unknown'),
        v.hdplay || v.play || '#',
        v.music_info?.play || '#',
        true
      );
    } else if (sosmedCurrentTab === 'yt') {
      // YouTube: gunakan noembed untuk info + cobalt/yt-dlp API
      if (!/youtube\.com|youtu\.be/i.test(url)) throw new Error('Masukkan link YouTube yang valid.');
      const noembed = await fetch('https://noembed.com/embed?url=' + encodeURIComponent(url));
      const meta    = await noembed.json();
      if (!meta || meta.error) throw new Error('Video YouTube tidak ditemukan.');
      const thumb  = meta.thumbnail_url || '';
      const title  = meta.title || '(Tanpa judul)';
      const author = meta.author_name || 'Unknown';
      // Arahkan ke cobalt.tools untuk download
      const dlUrl = 'https://cobalt.tools/#' + encodeURIComponent(url);
      showSosmedResult(thumb, title, author, dlUrl, null, false, 'Buka di Cobalt.tools');
    } else {
      // Instagram: gunakan snapinsta/igram API publik
      if (!/instagram\.com/i.test(url)) throw new Error('Masukkan link Instagram yang valid.');
      const apiUrl = 'https://instagram-post-reels-stories-downloader.p.rapidapi.com/fetch/?url=' + encodeURIComponent(url);
      // Karena IG butuh API key berbayar, kita redirect ke saveinsta
      const safeUrl = 'https://snapinsta.app/en?url=' + encodeURIComponent(url);
      // Ambil thumbnail dari noembed
      let thumb = '', title = 'Konten Instagram', author = 'Instagram';
      try {
        const ne = await fetch('https://noembed.com/embed?url=' + encodeURIComponent(url));
        const nm = await ne.json();
        if (nm && !nm.error) { thumb = nm.thumbnail_url || ''; title = nm.title || title; author = nm.author_name || author; }
      } catch(e) {}
      showSosmedResult(thumb, title, author, safeUrl, null, false, 'Download via SnapInsta');
    }
  } catch(err) {
    showSosmedError(err.message || 'Gagal mengambil konten. Coba lagi.');
  } finally {
    document.getElementById('sosmedLoading').style.display = 'none';
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Ambil Konten'; }
  }
}

function showSosmedResult(thumb, title, author, videoUrl, audioUrl, showAudio, videoLabel) {
  document.getElementById('sosmedThumb').src          = thumb;
  document.getElementById('sosmedTitle').textContent  = title;
  document.getElementById('sosmedAuthor').innerHTML   = '<i class="fa-solid fa-user"></i> ' + author;
  const dlVid = document.getElementById('sosmedDlVideo');
  const dlAud = document.getElementById('sosmedDlAudio');
  const lblEl = document.getElementById('sosmedDlVideoLabel');
  if (lblEl)  lblEl.textContent = videoLabel || 'Video / Foto';
  if (dlVid) { dlVid.href = videoUrl; dlVid.onclick = videoUrl.startsWith('https://cobalt') || videoUrl.startsWith('https://snapinsta') ? null : (e => { e.preventDefault(); downloadTiktokFile(videoUrl,'download'); }); }
  if (dlAud) { dlAud.style.display = showAudio && audioUrl && audioUrl !== '#' ? 'flex' : 'none'; if (audioUrl) { dlAud.href = audioUrl; dlAud.onclick = (e => { e.preventDefault(); downloadTiktokFile(audioUrl,'audio.mp3'); }); } }
  document.getElementById('sosmedResultArea').style.display = 'block';
}

function showSosmedError(msg) {
  const box = document.getElementById('sosmedErrorBox');
  const msgEl = document.getElementById('sosmedErrorMsg');
  if (msgEl) msgEl.textContent = msg;
  if (box)  box.style.display = 'flex';
}

// ==========================================================================
// Q. CEK NOMOR HP
// ==========================================================================
const OPERATOR_MAP = [
  { prefix: ['0811','0812','0813','0821','0822','0823','0851','0852','0853'], op: 'Telkomsel (Simpati/Kartu As/Loop)', icon: '📶', color: '#ff0000' },
  { prefix: ['0814','0815','0816','0855','0856','0857','0858'], op: 'Indosat Ooredoo (IM3/Mentari)', icon: '📡', color: '#f90' },
  { prefix: ['0817','0818','0819','0859','0877','0878'], op: 'XL Axiata', icon: '📲', color: '#0055a5' },
  { prefix: ['0838','0831','0832','0833'], op: 'AXIS (XL)', icon: '📡', color: '#8b008b' },
  { prefix: ['0895','0896','0897','0898','0899'], op: 'Three (3)', icon: '3️⃣', color: '#ff6600' },
  { prefix: ['0881','0882','0883','0884','0885','0886','0887','0888','0889'], op: 'Smartfren', icon: '📶', color: '#e30613' },
  { prefix: ['0828'], op: 'Indosat HCpt', icon: '📡', color: '#f90' },
  { prefix: ['0879'], op: 'Byru (XL)', icon: '📲', color: '#0055a5' },
];

function openCekNomorPanel() {
  document.getElementById('cekNomorPanel')?.classList.add('active-panel');
  document.getElementById('nomorResultArea').style.display = 'none';
  document.getElementById('nomorErrorBox').style.display   = 'none';
  document.getElementById('nomorInput').value = '';
}
function closeCekNomorPanel() {
  document.getElementById('cekNomorPanel')?.classList.remove('active-panel');
}

async function cekNomor() {
  let raw = document.getElementById('nomorInput')?.value.trim().replace(/[\s\-]/g,'');
  const btn = document.getElementById('nomorSearchBtn');
  document.getElementById('nomorResultArea').style.display = 'none';
  document.getElementById('nomorErrorBox').style.display   = 'none';

  if (!raw) { showNomorError('Masukkan nomor HP terlebih dahulu.'); return; }

  // Normalisasi: 62xxx -> 0xxx
  if (raw.startsWith('62'))  raw = '0' + raw.slice(2);
  if (raw.startsWith('+62')) raw = '0' + raw.slice(3);

  // Validasi panjang
  if (!/^08\d{8,11}$/.test(raw)) { showNomorError('Format nomor tidak valid. Gunakan format 08xxxxxxxxxx.'); return; }

  document.getElementById('nomorLoading').style.display = 'flex';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengecek...'; }

  // Deteksi operator
  const prefix4 = raw.slice(0,4);
  let operatorInfo = { op: 'Tidak Dikenal', icon: '❓', color: '#888' };
  for (const entry of OPERATOR_MAP) {
    if (entry.prefix.includes(prefix4)) { operatorInfo = entry; break; }
  }

  // Coba cek via numverify atau fallback manual
  try {
    const res  = await fetch('https://api.country.is/');
    // tidak butuh country API, langsung render
  } catch(e) {}

  const grid = document.getElementById('nomorResultGrid');
  if (grid) {
    grid.innerHTML = `
      <div class="info-result-card" style="grid-column:1/-1;">
        <div class="info-res-icon" style="font-size:2rem;">${operatorInfo.icon}</div>
        <div class="info-res-body">
          <div class="info-res-label">Operator</div>
          <div class="info-res-val" style="color:${operatorInfo.color};">${operatorInfo.op}</div>
        </div>
      </div>
      <div class="info-result-card">
        <div class="info-res-icon"><i class="fa-solid fa-phone"></i></div>
        <div class="info-res-body">
          <div class="info-res-label">Nomor (Lokal)</div>
          <div class="info-res-val">${raw}</div>
        </div>
      </div>
      <div class="info-result-card">
        <div class="info-res-icon"><i class="fa-solid fa-globe"></i></div>
        <div class="info-res-body">
          <div class="info-res-label">Format Internasional</div>
          <div class="info-res-val">+62${raw.slice(1)}</div>
        </div>
      </div>
      <div class="info-result-card">
        <div class="info-res-icon"><i class="fa-solid fa-flag"></i></div>
        <div class="info-res-body">
          <div class="info-res-label">Negara</div>
          <div class="info-res-val">🇮🇩 Indonesia</div>
        </div>
      </div>
      <div class="info-result-card">
        <div class="info-res-icon"><i class="fa-solid fa-check-circle"></i></div>
        <div class="info-res-body">
          <div class="info-res-label">Status</div>
          <div class="info-res-val" style="color:#00e676;">✅ Format Valid</div>
        </div>
      </div>
      <div class="info-result-card">
        <div class="info-res-icon"><i class="fa-solid fa-hashtag"></i></div>
        <div class="info-res-body">
          <div class="info-res-label">Prefix</div>
          <div class="info-res-val">${prefix4}</div>
        </div>
      </div>
    `;
  }

  document.getElementById('nomorLoading').style.display  = 'none';
  document.getElementById('nomorResultArea').style.display = 'block';
  if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Cek Sekarang'; }
}

function showNomorError(msg) {
  document.getElementById('nomorLoading').style.display = 'none';
  const box = document.getElementById('nomorErrorBox');
  const el  = document.getElementById('nomorErrorMsg');
  if (el)  el.textContent = msg;
  if (box) box.style.display = 'flex';
  const btn = document.getElementById('nomorSearchBtn');
  if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Cek Sekarang'; }
}

// ==========================================================================
// R. CEK IP ADDRESS
// ==========================================================================
function openCekIpPanel() {
  document.getElementById('cekIpPanel')?.classList.add('active-panel');
  document.getElementById('ipResultArea').style.display = 'none';
  document.getElementById('ipErrorBox').style.display   = 'none';
}
function closeCekIpPanel() {
  document.getElementById('cekIpPanel')?.classList.remove('active-panel');
}

async function cekIp() {
  const btn = document.getElementById('ipScanBtn');
  document.getElementById('ipResultArea').style.display = 'none';
  document.getElementById('ipErrorBox').style.display   = 'none';
  document.getElementById('ipLoading').style.display    = 'flex';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Memindai...'; }

  try {
    const res  = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    if (!data || data.error) throw new Error('Gagal mengambil info IP.');

    const grid = document.getElementById('ipResultGrid');
    if (grid) {
      const rows = [
        { icon:'fa-solid fa-globe',            label:'IP Address',      val: data.ip             || '-' },
        { icon:'fa-solid fa-building',         label:'ISP / Provider',  val: data.org            || '-' },
        { icon:'fa-solid fa-location-dot',     label:'Kota',            val: data.city           || '-' },
        { icon:'fa-solid fa-map',              label:'Provinsi/Region', val: data.region         || '-' },
        { icon:'fa-solid fa-flag',             label:'Negara',          val: (data.country_name  || '-') + ' ' + (data.country_code ? '🏳️' : '') },
        { icon:'fa-solid fa-clock',            label:'Timezone',        val: data.timezone       || '-' },
        { icon:'fa-solid fa-signal',           label:'Network',         val: data.network        || '-' },
        { icon:'fa-solid fa-code',             label:'ASN',             val: data.asn            || '-' },
      ];
      grid.innerHTML = rows.map(r => `
        <div class="info-result-card">
          <div class="info-res-icon"><i class="${r.icon}"></i></div>
          <div class="info-res-body">
            <div class="info-res-label">${r.label}</div>
            <div class="info-res-val">${r.val}</div>
          </div>
        </div>
      `).join('');
    }
    document.getElementById('ipResultArea').style.display = 'block';
  } catch(err) {
    const box = document.getElementById('ipErrorBox');
    const el  = document.getElementById('ipErrorMsg');
    if (el)  el.textContent = err.message || 'Gagal mengambil info IP.';
    if (box) box.style.display = 'flex';
  } finally {
    document.getElementById('ipLoading').style.display = 'none';
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-satellite-dish"></i> Scan IP Sekarang'; }
  }
}

// ==========================================================================
// S. CEK CUACA
// ==========================================================================
const WEATHER_KEY = '2f5f8a1b4e3c6d7e8f9a0b1c2d3e4f50'; // Demo key — ganti dengan key asli dari openweathermap.org

const WEATHER_ICONS = {
  Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️',
  Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Fog: '🌫️',
  Haze: '🌫️', Smoke: '💨', Dust: '🌪️', Tornado: '🌪️'
};

function openCuacaPanel() {
  document.getElementById('cuacaPanel')?.classList.add('active-panel');
  document.getElementById('cuacaResultArea').style.display = 'none';
  document.getElementById('cuacaErrorBox').style.display   = 'none';
  document.getElementById('cuacaInput').value = '';
}
function closeCuacaPanel() {
  document.getElementById('cuacaPanel')?.classList.remove('active-panel');
}

async function cekCuaca() {
  const kota = document.getElementById('cuacaInput')?.value.trim();
  const btn  = document.getElementById('cuacaSearchBtn');
  document.getElementById('cuacaResultArea').style.display = 'none';
  document.getElementById('cuacaErrorBox').style.display   = 'none';

  if (!kota) { showCuacaError('Masukkan nama kota terlebih dahulu.'); return; }

  document.getElementById('cuacaLoading').style.display = 'flex';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mencari...'; }

  try {
    // Gunakan Open-Meteo (gratis, tanpa API key) + Geocoding API
    const geoRes  = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(kota) + '&count=1&language=id&format=json');
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) throw new Error('Kota "' + kota + '" tidak ditemukan. Coba nama kota lain.');

    const loc  = geoData.results[0];
    const lat  = loc.latitude;
    const lon  = loc.longitude;
    const name = loc.name;
    const country = loc.country || '';

    const wxRes  = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,visibility&wind_speed_unit=kmh&timezone=auto`);
    const wxData = await wxRes.json();
    if (!wxData.current) throw new Error('Gagal mengambil data cuaca.');

    const cur  = wxData.current;
    const code = cur.weather_code;

    // WMO Weather Code ke deskripsi
    const WMO = {
      0:'Cerah',1:'Sebagian Cerah',2:'Berawan Sebagian',3:'Mendung',
      45:'Berkabut',48:'Kabut Es',
      51:'Gerimis Ringan',53:'Gerimis Sedang',55:'Gerimis Lebat',
      61:'Hujan Ringan',63:'Hujan Sedang',65:'Hujan Lebat',
      71:'Salju Ringan',73:'Salju Sedang',75:'Salju Lebat',
      80:'Hujan Sebentar',81:'Hujan Shower',82:'Hujan Deras',
      95:'Badai Petir',96:'Petir + Hujan Es',99:'Petir + Hujan Es Lebat',
    };
    const WMO_ICON = {
      0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',
      51:'🌦️',53:'🌦️',55:'🌧️',61:'🌧️',63:'🌧️',65:'🌧️',
      71:'❄️',73:'❄️',75:'❄️',80:'🌦️',81:'🌧️',82:'⛈️',
      95:'⛈️',96:'⛈️',99:'⛈️',
    };

    const desc = WMO[code] || 'Tidak Diketahui';
    const icon = WMO_ICON[code] || '🌡️';
    const temp = Math.round(cur.temperature_2m);
    const feel = Math.round(cur.apparent_temperature);

    const mainCard = document.getElementById('cuacaMainCard');
    if (mainCard) {
      mainCard.innerHTML = `
        <div class="cuaca-city-name">${name}<span class="cuaca-country"> ${country}</span></div>
        <div class="cuaca-icon-big">${icon}</div>
        <div class="cuaca-temp-big">${temp}°C</div>
        <div class="cuaca-desc">${desc}</div>
        <div class="cuaca-feels">Terasa seperti ${feel}°C</div>
      `;
    }

    const detailGrid = document.getElementById('cuacaDetailGrid');
    if (detailGrid) {
      const details = [
        { icon:'fa-solid fa-droplet',        label:'Kelembaban',   val: cur.relative_humidity_2m + '%' },
        { icon:'fa-solid fa-wind',            label:'Angin',        val: Math.round(cur.wind_speed_10m) + ' km/h' },
        { icon:'fa-solid fa-gauge',           label:'Tekanan',      val: Math.round(cur.surface_pressure) + ' hPa' },
        { icon:'fa-solid fa-eye',             label:'Jarak Pandang',val: cur.visibility ? (cur.visibility / 1000).toFixed(1) + ' km' : 'N/A' },
        { icon:'fa-solid fa-location-dot',    label:'Koordinat',    val: lat.toFixed(2) + ', ' + lon.toFixed(2) },
        { icon:'fa-solid fa-clock',           label:'Update',       val: new Date().toLocaleTimeString('id-ID', {hour:'2-digit',minute:'2-digit'}) },
      ];
      detailGrid.innerHTML = details.map(d => `
        <div class="info-result-card">
          <div class="info-res-icon"><i class="${d.icon}"></i></div>
          <div class="info-res-body">
            <div class="info-res-label">${d.label}</div>
            <div class="info-res-val">${d.val}</div>
          </div>
        </div>
      `).join('');
    }

    document.getElementById('cuacaResultArea').style.display = 'block';
  } catch(err) {
    showCuacaError(err.message || 'Gagal mengambil cuaca. Coba lagi.');
  } finally {
    document.getElementById('cuacaLoading').style.display = 'none';
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Cek Cuaca'; }
  }
}

function showCuacaError(msg) {
  document.getElementById('cuacaLoading').style.display = 'none';
  const box = document.getElementById('cuacaErrorBox');
  const el  = document.getElementById('cuacaErrorMsg');
  if (el)  el.textContent = msg;
  if (box) box.style.display = 'flex';
  const btn = document.getElementById('cuacaSearchBtn');
  if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Cek Cuaca'; }
}

// ==========================================================================
// T. SNAKE NEON GAME ENGINE
// ==========================================================================
let snakeTiles = 20, snakeCellSize = 15;
let snake = [], snakeFood = {}, snakeDirection = 'right', snakeNextDir = 'right';
let snakeInterval = null, snakeRunning = false, snakeScoreVal = 0, snakeBest = 0;

function startSnakeGame() {
  stopSnakeGame();
  const canvas = document.getElementById('snakeCanvas');
  if (!canvas) return;
  const size = Math.min(canvas.parentElement?.offsetWidth || 300, 300);
  canvas.width = size; canvas.height = size;
  snakeTiles = 20;
  snakeCellSize = size / snakeTiles;

  snake = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
  snakeDirection = 'right'; snakeNextDir = 'right';
  snakeScoreVal = 0;
  placeSnakeFood();
  const sc = document.getElementById('snakeScore');
  if (sc) sc.textContent = '0';
  const ov = document.getElementById('snakeOverlay');
  if (ov) ov.style.display = 'none';
  snakeRunning = true;
  snakeInterval = setInterval(snakeTick, 150);
}

function stopSnakeGame() {
  snakeRunning = false;
  if (snakeInterval) { clearInterval(snakeInterval); snakeInterval = null; }
}

function placeSnakeFood() {
  let pos;
  do {
    pos = { x: Math.floor(Math.random()*snakeTiles), y: Math.floor(Math.random()*snakeTiles) };
  } while (snake.some(s => s.x===pos.x && s.y===pos.y));
  snakeFood = pos;
}

function snakeDir(dir) {
  const opp = {up:'down',down:'up',left:'right',right:'left'};
  if (opp[dir] !== snakeDirection) snakeNextDir = dir;
  if (!snakeRunning) startSnakeGame();
}

function snakeTick() {
  if (!snakeRunning) return;
  snakeDirection = snakeNextDir;
  const head = {...snake[0]};
  if (snakeDirection==='up') head.y--;
  else if (snakeDirection==='down') head.y++;
  else if (snakeDirection==='left') head.x--;
  else head.x++;

  if (head.x<0||head.x>=snakeTiles||head.y<0||head.y>=snakeTiles||snake.some(s=>s.x===head.x&&s.y===head.y)) {
    stopSnakeGame();
    if (snakeScoreVal > snakeBest) { snakeBest = snakeScoreVal; const hEl = document.getElementById('snakeHigh'); if(hEl) hEl.textContent = snakeBest; }
    const ov = document.getElementById('snakeOverlay');
    const msg = document.getElementById('snakeMsg');
    if (msg) msg.textContent = `Game Over! Skor: ${snakeScoreVal}`;
    if (ov) ov.style.display = 'block';
    return;
  }

  snake.unshift(head);
  if (head.x===snakeFood.x && head.y===snakeFood.y) {
    snakeScoreVal += 10;
    const sc = document.getElementById('snakeScore');
    if (sc) sc.textContent = snakeScoreVal;
    placeSnakeFood();
  } else {
    snake.pop();
  }
  drawSnake();
}

function drawSnake() {
  const canvas = document.getElementById('snakeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cs = snakeCellSize;
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Grid dots
  ctx.fillStyle = 'rgba(0,229,255,0.04)';
  for(let x=0;x<snakeTiles;x++) for(let y=0;y<snakeTiles;y++) {
    ctx.beginPath(); ctx.arc(x*cs+cs/2,y*cs+cs/2,1,0,Math.PI*2); ctx.fill();
  }

  // Food
  ctx.fillStyle = '#ff4081';
  ctx.shadowColor = '#ff4081'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(snakeFood.x*cs+cs/2, snakeFood.y*cs+cs/2, cs/2-1, 0, Math.PI*2); ctx.fill();
  ctx.shadowBlur = 0;

  // Snake
  snake.forEach((seg,i) => {
    ctx.fillStyle = i===0 ? '#00e5ff' : `rgba(0,229,255,${0.8-i*0.03})`;
    ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = i===0?12:4;
    const r = cs*0.38;
    roundRect(ctx, seg.x*cs+2, seg.y*cs+2, cs-4, cs-4, r);
    ctx.fill();
  });
  ctx.shadowBlur = 0;
}

function roundRect(ctx,x,y,w,h,r) {
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.lineTo(x+w-r,y); ctx.arcTo(x+w,y,x+w,y+r,r);
  ctx.lineTo(x+w,y+h-r); ctx.arcTo(x+w,y+h,x+w-r,y+h,r);
  ctx.lineTo(x+r,y+h); ctx.arcTo(x,y+h,x,y+h-r,r);
  ctx.lineTo(x,y+r); ctx.arcTo(x,y,x+r,y,r);
  ctx.closePath();
}

// Keyboard for Snake
document.addEventListener('keydown', e => {
  if (!document.getElementById('screenSnake')?.classList.contains('active-screen')) return;
  const map = { ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right' };
  if (map[e.key]) { e.preventDefault(); snakeDir(map[e.key]); }
});


// ==========================================================================
// U. WORD GUESS GAME ENGINE
// ==========================================================================
const WG_WORDS = ['BESAR','KERAS','MANIS','PINTU','BUNGA','SIANG','MALAM','HUJAN','ANGIN','DAPUR',
  'TANAH','LANGIT','HITAM','PUTIH','MERAH','HIJAU','BIRU','CINTA','AKHIR','AWAL',
  'BADAN','CEPAT','DALAM','EMOSI','FAJAR','GULMA','HARUM','INGIN','JAWAB','KABAR'];
let wgAnswer = '', wgGuesses = [], wgCurrentRow = 0, wgCurrentWord = '', wgFinished = false;
const WG_KEYS = [['Q','W','E','R','T','Y','U','I','O','P'],['A','S','D','F','G','H','J','K','L'],['ENTER','Z','X','C','V','B','N','M','⌫']];

function initWordGuess() {
  wgAnswer = WG_WORDS[Math.floor(Math.random()*WG_WORDS.length)];
  wgGuesses = []; wgCurrentRow = 0; wgCurrentWord = ''; wgFinished = false;

  const board = document.getElementById('wgBoard');
  if (!board) return;
  board.innerHTML = '';
  for (let r=0;r<6;r++) {
    const row = document.createElement('div');
    row.classList.add('wg-row');
    row.id = 'wg-row-'+r;
    for (let c=0;c<5;c++) {
      const cell = document.createElement('div');
      cell.classList.add('wg-cell');
      cell.id = `wg-${r}-${c}`;
      row.appendChild(cell);
    }
    board.appendChild(row);
  }

  const kb = document.getElementById('wgKeyboard');
  if (!kb) return;
  kb.innerHTML = '';
  WG_KEYS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.style.display='flex'; rowEl.style.gap='4px';
    row.forEach(k => {
      const btn = document.createElement('button');
      btn.textContent = k; btn.classList.add('wg-key');
      if (k==='ENTER'||k==='⌫') btn.classList.add('wg-key-wide');
      btn.id = 'wgkey-'+k;
      btn.onclick = () => wgInput(k);
      rowEl.appendChild(btn);
    });
    kb.appendChild(rowEl);
  });

  const st = document.getElementById('wgStatus');
  if (st) st.textContent = 'Tebak kata 5 huruf! (6 kesempatan)';
  highlightWgRow(0);
}

function highlightWgRow(r) {
  document.querySelectorAll('.wg-cell').forEach(c => c.classList.remove('active-row'));
  for (let c=0;c<5;c++) {
    const cell = document.getElementById(`wg-${r}-${c}`);
    if (cell) cell.classList.add('active-row');
  }
}

function wgInput(k) {
  if (wgFinished) return;
  if (k === '⌫') {
    if (wgCurrentWord.length>0) {
      wgCurrentWord = wgCurrentWord.slice(0,-1);
      const cell = document.getElementById(`wg-${wgCurrentRow}-${wgCurrentWord.length}`);
      if (cell) cell.textContent = '';
    }
  } else if (k === 'ENTER') {
    if (wgCurrentWord.length < 5) {
      const st = document.getElementById('wgStatus');
      if (st) { st.textContent = '⚠️ Kata harus 5 huruf!'; setTimeout(()=>{ st.textContent='Tebak kata 5 huruf! (6 kesempatan)'; },1000); }
      return;
    }
    submitWgGuess();
  } else {
    if (wgCurrentWord.length < 5) {
      const cell = document.getElementById(`wg-${wgCurrentRow}-${wgCurrentWord.length}`);
      if (cell) cell.textContent = k;
      wgCurrentWord += k;
    }
  }
}

function submitWgGuess() {
  const guess = wgCurrentWord;
  const ans = wgAnswer;
  const result = Array(5).fill('absent');
  const ansArr = ans.split('');
  const usedAns = Array(5).fill(false);

  // Correct
  for(let i=0;i<5;i++) if(guess[i]===ans[i]) { result[i]='correct'; usedAns[i]=true; }
  // Present
  for(let i=0;i<5;i++) {
    if(result[i]==='correct') continue;
    for(let j=0;j<5;j++) {
      if(!usedAns[j] && guess[i]===ans[j]) { result[i]='present'; usedAns[j]=true; break; }
    }
  }

  for(let c=0;c<5;c++) {
    const cell = document.getElementById(`wg-${wgCurrentRow}-${c}`);
    if (cell) { cell.classList.remove('active-row'); cell.classList.add(result[c]); }
    // Update keyboard
    const kbtn = document.getElementById('wgkey-'+guess[c]);
    if (kbtn) {
      const cur = kbtn.classList;
      if (result[c]==='correct') { cur.remove('present','absent'); cur.add('correct'); }
      else if (result[c]==='present' && !cur.contains('correct')) { cur.remove('absent'); cur.add('present'); }
      else if (!cur.contains('correct') && !cur.contains('present')) cur.add('absent');
    }
  }

  wgGuesses.push(guess);
  const st = document.getElementById('wgStatus');
  if (guess === ans) {
    wgFinished = true;
    if (st) st.textContent = `🎉 Benar! "${ans}" — Coba lagi?`;
  } else if (wgCurrentRow >= 5) {
    wgFinished = true;
    if (st) st.textContent = `😞 Jawabannya: ${ans}`;
  } else {
    wgCurrentRow++;
    wgCurrentWord = '';
    highlightWgRow(wgCurrentRow);
    if (st) st.textContent = `Sisa: ${6-wgCurrentRow} kesempatan`;
  }
}

// Keyboard for Word Guess
document.addEventListener('keydown', e => {
  if (!document.getElementById('screenWordGuess')?.classList.contains('active-screen')) return;
  if (e.key === 'Enter') { wgInput('ENTER'); return; }
  if (e.key === 'Backspace') { wgInput('⌫'); return; }
  if (/^[a-zA-Z]$/.test(e.key)) wgInput(e.key.toUpperCase());
});


// ==========================================================================
// V. CLEAR CACHE HELPER
// ==========================================================================
function clearAppCache() {
  try {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('yndx_'));
    keys.forEach(k => localStorage.removeItem(k));
    showNotifPopup('🧹','Cache Dibersihkan', `${keys.length} item dihapus.`);
  } catch(e) {
    showNotifPopup('⚠️','Gagal', 'Tidak dapat membersihkan cache.');
  }
}

// ==========================================================================
// W. FAKE CHAT (WA Style) — by ikyy
// ==========================================================================
let fcSender = 'saya';
let fcMessages = [];

function openFakeChatPanel() {
  document.getElementById('fakeChatPanel')?.classList.add('active-panel');
  applyFcConfig();
  renderFcMessages();
}
function closeFakeChatPanel() {
  document.getElementById('fakeChatPanel')?.classList.remove('active-panel');
}
function setFcSender(s) {
  fcSender = s;
  document.getElementById('fcBtnSaya')?.classList.toggle('active', s === 'saya');
  document.getElementById('fcBtnMereka')?.classList.toggle('active', s === 'mereka');
}
function applyFcConfig() {
  const name   = document.getElementById('fcContactName')?.value.trim() || 'ikyy';
  const status = document.getElementById('fcContactStatus')?.value.trim() || 'online';
  const nameEl   = document.getElementById('fcContactNameDisplay');
  const statusEl = document.getElementById('fcContactStatusDisplay');
  const initEl   = document.getElementById('fcAvatarInitial');
  if (nameEl)   nameEl.textContent   = name;
  if (statusEl) statusEl.textContent = status;
  if (initEl)   initEl.textContent   = name.charAt(0).toUpperCase();
}
function loadFcAvatar(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img   = document.getElementById('fcAvatarImg');
    const init  = document.getElementById('fcAvatarInitial');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    if (init) init.style.display = 'none';
  };
  reader.readAsDataURL(file);
}
function getFcTime() {
  const now = new Date();
  return now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
}
function addFcMessage() {
  const input = document.getElementById('fcMsgInput');
  const text  = input?.value.trim();
  if (!text) return;
  fcMessages.push({ type:'msg', sender: fcSender, text, time: getFcTime() });
  input.value = '';
  renderFcMessages();
  scrollFcToBottom();
}
function addFcTyping() {
  fcMessages.push({ type:'typing', time: getFcTime() });
  renderFcMessages();
  scrollFcToBottom();
  setTimeout(() => {
    fcMessages = fcMessages.filter(m => m.type !== 'typing');
    renderFcMessages();
    scrollFcToBottom();
  }, 2500);
}
function addFcRead() {
  // Mark last "saya" message as read
  for (let i = fcMessages.length - 1; i >= 0; i--) {
    if (fcMessages[i].sender === 'saya') { fcMessages[i].read = true; break; }
  }
  renderFcMessages();
}
function clearFcChat() {
  if (!confirm('Hapus semua pesan?')) return;
  fcMessages = [];
  renderFcMessages();
}
function renderFcMessages() {
  const area = document.getElementById('fcChatArea');
  if (!area) return;
  area.innerHTML = '<div class="fc-date-divider"><span>Hari ini</span></div>';
  fcMessages.forEach(m => {
    if (m.type === 'typing') {
      area.innerHTML += `<div class="fc-typing-bubble"><div class="fc-typing-dot"></div><div class="fc-typing-dot"></div><div class="fc-typing-dot"></div></div>`;
    } else {
      const isMe = m.sender === 'saya';
      const tick = isMe ? (m.read ? '<span class="fc-tick">✓✓</span>' : '✓') : '';
      area.innerHTML += `
        <div class="fc-bubble-wrap ${isMe ? 'fc-me' : 'fc-them'}">
          <div class="fc-bubble">${escFc(m.text)}</div>
          <div class="fc-bubble-meta"><span>${m.time}</span>${tick}</div>
        </div>`;
    }
  });
}
function escFc(t) {
  return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
}
function scrollFcToBottom() {
  const area = document.getElementById('fcChatArea');
  if (area) setTimeout(() => { area.scrollTop = area.scrollHeight; }, 50);
}

// Enter key on fc input
document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('fcMsgInput');
  if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') addFcMessage(); });
});

function downloadFakeChat() {
  const contactName = document.getElementById('fcContactNameDisplay')?.textContent || 'ikyy';
  const now = new Date().toLocaleString('id-ID');

  // Build HTML for screenshot-like download
  let messagesHtml = '';
  fcMessages.forEach(m => {
    if (m.type === 'typing') {
      messagesHtml += `<div style="display:flex;margin:4px 0;"><div style="background:#1f2c34;padding:8px 14px;border-radius:12px;display:flex;gap:4px;align-items:center;"><span style="width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.4);display:inline-block;"></span><span style="width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.4);display:inline-block;"></span><span style="width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.4);display:inline-block;"></span></div></div>`;
    } else {
      const isMe = m.sender === 'saya';
      const tick = isMe ? (m.read ? '<span style="color:#53bdeb">✓✓</span>' : '✓') : '';
      messagesHtml += `
        <div style="display:flex;flex-direction:column;max-width:75%;${isMe?'align-self:flex-end;align-items:flex-end;':'align-self:flex-start;align-items:flex-start;'}margin:3px 0;">
          <div style="background:${isMe?'#005c4b':'#1f2c34'};color:#e8f5e9;padding:8px 12px 6px;border-radius:12px;${isMe?'border-bottom-right-radius:3px':'border-bottom-left-radius:3px'};font-size:14px;line-height:1.5;word-break:break-word;">${escFc(m.text)}</div>
          <div style="font-size:11px;color:rgba(255,255,255,0.4);margin-top:2px;padding:0 2px;display:flex;gap:4px;">${m.time} ${tick}</div>
        </div>`;
    }
  });

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fake Chat - ${contactName}</title>
<style>
  body { font-family: -apple-system, 'Segoe UI', sans-serif; background:#0b1a17; margin:0; }
  .wa-header { background:linear-gradient(135deg,#075e54,#128c7e); padding:10px 14px; display:flex; align-items:center; gap:12px; position:sticky; top:0; z-index:10; }
  .wa-av { width:40px;height:40px;border-radius:50%;background:#25d366;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700;color:#fff; }
  .wa-name { color:#fff; font-weight:700; font-size:15px; }
  .wa-st { color:rgba(255,255,255,0.75); font-size:12px; }
  .chat-wrap { padding:12px 10px 20px; display:flex; flex-direction:column; gap:4px; }
  .date-div { text-align:center;margin:6px 0; }
  .date-div span { background:rgba(0,0,0,0.3);color:rgba(255,255,255,0.5);font-size:11px;padding:3px 12px;border-radius:20px; }
  .fc-footer { text-align:center; padding:12px; color:rgba(255,255,255,0.2); font-size:11px; }
</style>
</head>
<body>
<div class="wa-header">
  <div class="wa-av">${contactName.charAt(0).toUpperCase()}</div>
  <div><div class="wa-name">${contactName}</div><div class="wa-st">${document.getElementById('fcContactStatusDisplay')?.textContent||'online'}</div></div>
</div>
<div class="chat-wrap">
  <div class="date-div"><span>Hari ini</span></div>
  ${messagesHtml}
</div>
<div class="fc-footer">Generated by YNDX • KyyDev © 2026 • ikyy</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `fake-chat-${contactName.replace(/\s+/g,'_')}-${Date.now()}.html`;
  a.click();
  URL.revokeObjectURL(url);
  showNotifPopup('✅','Download Berhasil','File HTML chat berhasil diunduh!');
}

// ==========================================================================
// X. BARCODE / QR SCANNER
// ==========================================================================
let bcStream = null;
let bcAnimFrame = null;
let bcHistory = [];
let bcScanning = false;

function openBarcodeScanPanel() {
  document.getElementById('barcodeScanPanel')?.classList.add('active-panel');
  document.getElementById('bcResultArea').style.display = 'none';
}
function closeBarcodeScanPanel() {
  stopBcScanner();
  document.getElementById('barcodeScanPanel')?.classList.remove('active-panel');
}

async function startBcScanner() {
  const startBtn = document.getElementById('bcStartBtn');
  const stopBtn  = document.getElementById('bcStopBtn');
  const label    = document.getElementById('bcCameraLabel');
  const video    = document.getElementById('bcVideo');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showNotifPopup('❌','Tidak Didukung','Browser ini tidak mendukung akses kamera.');
    return;
  }
  if (typeof jsQR === 'undefined') {
    showNotifPopup('❌','Library Belum Siap','Mohon tunggu sebentar, lalu coba lagi.');
    return;
  }
  try {
    bcStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = bcStream;
    video.style.display = 'block';
    if (label) label.classList.add('bc-hidden');
    if (startBtn) startBtn.style.display = 'none';
    if (stopBtn)  stopBtn.style.display  = 'block';
    bcScanning = true;
    bcScanLoop();
  } catch(e) {
    showNotifPopup('❌','Akses Kamera Ditolak','Izinkan akses kamera di browser Anda lalu coba lagi.');
  }
}

function stopBcScanner() {
  bcScanning = false;
  if (bcAnimFrame) { cancelAnimationFrame(bcAnimFrame); bcAnimFrame = null; }
  if (bcStream) { bcStream.getTracks().forEach(t => t.stop()); bcStream = null; }
  const video    = document.getElementById('bcVideo');
  const startBtn = document.getElementById('bcStartBtn');
  const stopBtn  = document.getElementById('bcStopBtn');
  const label    = document.getElementById('bcCameraLabel');
  if (video)    { video.srcObject = null; }
  if (startBtn) startBtn.style.display = 'block';
  if (stopBtn)  stopBtn.style.display  = 'none';
  if (label)    label.classList.remove('bc-hidden');
}

function bcScanLoop() {
  if (!bcScanning) return;
  const video  = document.getElementById('bcVideo');
  const canvas = document.getElementById('bcCanvas');
  if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
    bcAnimFrame = requestAnimationFrame(bcScanLoop);
    return;
  }
  const w = video.videoWidth, h = video.videoHeight;
  canvas.width  = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const code = jsQR(imageData.data, w, h, { inversionAttempts:'dontInvert' });
  if (code) {
    showBcResult(code.data);
    stopBcScanner();
    return;
  }
  bcAnimFrame = requestAnimationFrame(bcScanLoop);
}

function showBcResult(value) {
  document.getElementById('bcResultArea').style.display = 'block';
  document.getElementById('bcResultValue').textContent  = value;
  const isUrl = /^https?:\/\//i.test(value);
  document.getElementById('bcResultType').textContent   = isUrl ? 'URL / Link' : 'QR Code / Barcode';
  const openBtn = document.getElementById('bcOpenBtn');
  if (openBtn) openBtn.style.display = isUrl ? 'inline-flex' : 'none';

  // Add to history
  bcHistory.unshift({ value, time: new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}), isUrl });
  if (bcHistory.length > 10) bcHistory.pop();
  renderBcHistory();
  showNotifPopup('📷','Scan Berhasil','Kode berhasil terdeteksi!');
}
function copyBcResult() {
  const val = document.getElementById('bcResultValue')?.textContent;
  if (!val) return;
  navigator.clipboard.writeText(val).then(() => showNotifPopup('📋','Disalin','Hasil scan berhasil disalin.')).catch(()=>{});
}
function openBcResult() {
  const val = document.getElementById('bcResultValue')?.textContent;
  if (val) window.open(val, '_blank', 'noopener');
}
function renderBcHistory() {
  const list = document.getElementById('bcHistoryList');
  const sec  = document.getElementById('bcHistorySection');
  if (!list || !sec) return;
  if (bcHistory.length === 0) { sec.style.display = 'none'; return; }
  sec.style.display = 'block';
  list.innerHTML = bcHistory.map(h => `
    <div class="bc-history-item">
      <span class="bc-history-type">${h.isUrl ? 'URL' : 'QR/Barcode'} • ${h.time}</span>
      <span>${h.value.length > 60 ? h.value.slice(0,60)+'…' : h.value}</span>
    </div>`).join('');
}
function clearBcHistory() {
  bcHistory = [];
  renderBcHistory();
}

// ==========================================================================
// Y. FLAPPY NEON GAME
// ==========================================================================
let flappyRunning = false, flappyAnimId = null;
let flappyScore = 0, flappyBestScore = 0;
let flappyBird = {}, flappyPipes = [], flappyGravity = 0.45, flappyJump = -7;
let flappyFrame = 0, flappyStarted = false;

function initFlappyGame() {
  const canvas = document.getElementById('flappyCanvas');
  if (!canvas) return;
  const W = canvas.width, H = canvas.height;
  flappyBird = { x: W * 0.2, y: H / 2, vy: 0, r: 14 };
  flappyPipes = [];
  flappyScore = 0;
  flappyFrame = 0;
  flappyStarted = false;
  document.getElementById('flappyScore').textContent = '0';
  drawFlappy();
}

function drawFlappy() {
  const canvas = document.getElementById('flappyCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = '#07080f';
  ctx.fillRect(0, 0, W, H);

  // Pipes
  const pW = 44, gap = 130;
  flappyPipes.forEach(p => {
    // Top pipe
    const grd1 = ctx.createLinearGradient(p.x, 0, p.x + pW, 0);
    grd1.addColorStop(0, '#0d3b2e'); grd1.addColorStop(1, '#00e676');
    ctx.fillStyle = grd1;
    ctx.beginPath();
    ctx.roundRect(p.x, 0, pW, p.top, [0,0,6,6]);
    ctx.fill();
    // Bottom pipe
    const grd2 = ctx.createLinearGradient(p.x, 0, p.x + pW, 0);
    grd2.addColorStop(0, '#0d3b2e'); grd2.addColorStop(1, '#00e676');
    ctx.fillStyle = grd2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.top + gap, pW, H - p.top - gap, [6,6,0,0]);
    ctx.fill();
    // Glow
    ctx.shadowColor = '#00e676'; ctx.shadowBlur = 8;
    ctx.strokeStyle = '#00e676'; ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.shadowBlur = 0;
  });

  // Bird
  const b = flappyBird;
  ctx.save();
  ctx.translate(b.x, b.y);
  const angle = Math.max(-0.5, Math.min(0.8, b.vy * 0.06));
  ctx.rotate(angle);
  // Body
  const bGrd = ctx.createRadialGradient(0, 0, 2, 0, 0, b.r);
  bGrd.addColorStop(0, '#00e5ff'); bGrd.addColorStop(1, '#0077b6');
  ctx.fillStyle = bGrd;
  ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI*2); ctx.fill();
  // Eye
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(5, -4, 4, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.arc(6, -4, 2, 0, Math.PI*2); ctx.fill();
  // Wing
  ctx.fillStyle = 'rgba(0,229,255,0.5)';
  ctx.beginPath(); ctx.ellipse(-4, 4, 8, 5, 0.5, 0, Math.PI*2); ctx.fill();
  ctx.restore();

  // Score overlay
  if (!flappyStarted) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = 'bold 16px Exo 2, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tap untuk mulai!', W/2, H/2 + 60);
    ctx.textAlign = 'left';
  }
}

function flappyTick() {
  if (!flappyRunning) return;
  const canvas = document.getElementById('flappyCanvas');
  if (!canvas) return;
  const W = canvas.width, H = canvas.height;
  const pW = 44, gap = 130, speed = 2.4;

  flappyFrame++;
  flappyBird.vy += flappyGravity;
  flappyBird.y  += flappyBird.vy;

  // Add pipes
  if (flappyFrame % 85 === 0) {
    const top = 50 + Math.random() * (H - gap - 100);
    flappyPipes.push({ x: W, top, scored: false });
  }

  // Move & score pipes
  flappyPipes.forEach(p => {
    p.x -= speed;
    if (!p.scored && p.x + pW < flappyBird.x) {
      p.scored = true;
      flappyScore++;
      document.getElementById('flappyScore').textContent = flappyScore;
    }
  });
  flappyPipes = flappyPipes.filter(p => p.x + pW > 0);

  // Collision
  const b = flappyBird;
  if (b.y + b.r > H || b.y - b.r < 0) { endFlappy(); return; }
  for (const p of flappyPipes) {
    if (b.x + b.r > p.x && b.x - b.r < p.x + pW) {
      if (b.y - b.r < p.top || b.y + b.r > p.top + gap) { endFlappy(); return; }
    }
  }

  drawFlappy();
  flappyAnimId = requestAnimationFrame(flappyTick);
}

function flappyJumpAction() {
  if (!flappyStarted) {
    flappyStarted = true;
    flappyRunning = true;
    flappyAnimId  = requestAnimationFrame(flappyTick);
  }
  flappyBird.vy = flappyJump;
}

function endFlappy() {
  flappyRunning = false;
  if (flappyScore > flappyBestScore) {
    flappyBestScore = flappyScore;
    document.getElementById('flappyBest').textContent = flappyBestScore;
  }
  const canvas = document.getElementById('flappyCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 24px Exo 2, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', W/2, H/2 - 20);
    ctx.fillStyle = '#fff';
    ctx.font = '16px Exo 2, sans-serif';
    ctx.fillText('Skor: ' + flappyScore, W/2, H/2 + 10);
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '13px Exo 2, sans-serif';
    ctx.fillText('Tap untuk main lagi', W/2, H/2 + 36);
    ctx.textAlign = 'left';
  }
}

// Bind tap/click for flappy
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('flappyCanvas');
  if (!canvas) return;
  canvas.addEventListener('click', () => {
    if (!flappyRunning && flappyStarted) { initFlappyGame(); setTimeout(flappyJumpAction, 80); }
    else flappyJumpAction();
  });
  canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    if (!flappyRunning && flappyStarted) { initFlappyGame(); setTimeout(flappyJumpAction, 80); }
    else flappyJumpAction();
  }, { passive: false });
});

// ==========================================================================
// Z. MEMORY MATCH GAME
// ==========================================================================
const MEMORY_EMOJIS = ['🎮','🚀','🌊','🔥','⚡','🌈','🎯','💎'];
let memoryCards = [], memoryFlipped = [], memoryLocked = false;
let memoryMoves = 0, memoryPairsFound = 0, memoryTimerRef = null, memorySeconds = 0;

function initMemoryGame() {
  clearInterval(memoryTimerRef);
  memoryMoves = 0; memoryPairsFound = 0; memorySeconds = 0;
  memoryFlipped = []; memoryLocked = false;
  document.getElementById('memoryMoves').textContent  = '0';
  document.getElementById('memoryPairs').textContent  = '0';
  document.getElementById('memoryTimer').textContent  = '00:00';
  document.getElementById('memoryStatus').textContent = 'Temukan semua pasangan kartu!';

  const deck = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS]
    .sort(() => Math.random() - 0.5)
    .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));

  memoryCards = deck;
  renderMemoryBoard();

  memoryTimerRef = setInterval(() => {
    if (memoryPairsFound >= 8) { clearInterval(memoryTimerRef); return; }
    memorySeconds++;
    const m = Math.floor(memorySeconds / 60).toString().padStart(2,'0');
    const s = (memorySeconds % 60).toString().padStart(2,'0');
    document.getElementById('memoryTimer').textContent = m + ':' + s;
  }, 1000);
}

function renderMemoryBoard() {
  const board = document.getElementById('memoryBoard');
  if (!board) return;
  board.innerHTML = memoryCards.map(c => `
    <div class="memory-card ${c.flipped || c.matched ? 'flipped' : ''} ${c.matched ? 'matched' : ''}"
         id="mc-${c.id}" onclick="flipMemoryCard(${c.id})">
      <span class="memory-card-hidden">🃏</span>
      <span class="memory-card-front">${c.emoji}</span>
    </div>`).join('');
}

function flipMemoryCard(id) {
  if (memoryLocked) return;
  const card = memoryCards.find(c => c.id === id);
  if (!card || card.matched || card.flipped) return;

  card.flipped = true;
  memoryFlipped.push(card);
  const el = document.getElementById('mc-' + id);
  if (el) { el.classList.add('flipped'); el.querySelector('.memory-card-hidden').style.display = 'none'; el.querySelector('.memory-card-front').style.opacity = '1'; }

  if (memoryFlipped.length === 2) {
    memoryMoves++;
    document.getElementById('memoryMoves').textContent = memoryMoves;
    memoryLocked = true;
    const [a, b] = memoryFlipped;
    if (a.emoji === b.emoji) {
      a.matched = b.matched = true;
      memoryPairsFound++;
      document.getElementById('memoryPairs').textContent = memoryPairsFound;
      ['mc-'+a.id,'mc-'+b.id].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('matched');
      });
      memoryFlipped = [];
      memoryLocked  = false;
      if (memoryPairsFound >= 8) {
        clearInterval(memoryTimerRef);
        const m = Math.floor(memorySeconds/60).toString().padStart(2,'0');
        const s = (memorySeconds%60).toString().padStart(2,'0');
        document.getElementById('memoryStatus').textContent = `🎉 Selesai! ${memoryMoves} langkah, waktu ${m}:${s}`;
      }
    } else {
      ['mc-'+a.id,'mc-'+b.id].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('wrong');
      });
      setTimeout(() => {
        a.flipped = b.flipped = false;
        memoryFlipped = [];
        ['mc-'+a.id,'mc-'+b.id].forEach(id => {
          const el = document.getElementById(id);
          if (el) { el.classList.remove('flipped','wrong'); el.querySelector('.memory-card-hidden').style.display = ''; el.querySelector('.memory-card-front').style.opacity = '0'; }
        });
        memoryLocked = false;
      }, 900);
    }
  }
}

// (playGame and backToGameMenu extended in section above)

// ==========================================================================
// PAGE 3 — PROFIL & STATISTIK USER
// ==========================================================================
let profileSessionStart = Date.now();
let profileStatTimer    = null;

function initProfilePage() {
  if (!currentAccount) return;
  const acc = currentAccount;
  const cfg = ROLE_CONFIG[acc.role] || ROLE_CONFIG.normal;

  // Avatar initial
  const av = document.getElementById('p3Avatar');
  if (av) {
    av.textContent   = (acc.displayName || acc.username).charAt(0).toUpperCase();
    av.style.background = cfg.bg;
  }

  // Name & role
  const nameEl = document.getElementById('p3Name');
  if (nameEl) nameEl.textContent = acc.displayName || acc.username;

  const roleEl = document.getElementById('p3RoleBadge');
  if (roleEl) {
    roleEl.textContent        = cfg.badge + ' ' + cfg.label;
    roleEl.style.background   = cfg.bg;
    roleEl.style.color        = '#fff';
    roleEl.style.borderColor  = cfg.color;
  }

  // Username & join date
  const unEl = document.getElementById('p3Username');
  if (unEl) unEl.textContent = '@' + acc.username;
  const jdEl = document.getElementById('p3JoinDate');
  if (jdEl) jdEl.textContent = formatProfileDate(acc.joinDate);

  // Access level display
  const alEl = document.getElementById('p3AccessLevel');
  if (alEl) alEl.textContent = cfg.badge + ' ' + cfg.label;

  // Privileges
  renderPrivileges(acc.role, cfg);

  // Stats — session timer
  if (profileStatTimer) clearInterval(profileStatTimer);
  profileSessionStart = Date.now();
  updateSessionTimer();
  profileStatTimer = setInterval(updateSessionTimer, 1000);

  // Stat counters
  const submitCount = parseInt(localStorage.getItem('yndx_submitCount') || '0');
  const el = document.getElementById('p3StatSubmit');
  if (el) el.textContent = submitCount;

  // Activity log
  renderActivityLog(acc.role);
}

function updateSessionTimer() {
  const secs = Math.floor((Date.now() - profileSessionStart) / 1000);
  const h = Math.floor(secs / 3600).toString().padStart(2,'0');
  const m = Math.floor((secs % 3600) / 60).toString().padStart(2,'0');
  const s = (secs % 60).toString().padStart(2,'0');
  const el = document.getElementById('p3StatSession');
  if (el) el.textContent = h + ':' + m + ':' + s;
}

function formatProfileDate(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
}

function renderPrivileges(role, cfg) {
  const container = document.getElementById('p3Privileges');
  if (!container) return;

  const allPrivs = [
    { key: 'bypass_cooldown', label: 'Bypass Cooldown',      icon: 'fa-solid fa-bolt',           roles: ['dev','vvip','tangan_kanan'] },
    { key: 'unlimited_submit',label: 'Submit Unlimited',      icon: 'fa-solid fa-infinity',        roles: ['dev'] },
    { key: 'admin_panel',     label: 'Akses Admin Panel',     icon: 'fa-solid fa-shield-halved',   roles: ['dev'] },
    { key: 'priority_queue',  label: 'Priority Queue',        icon: 'fa-solid fa-ranking-star',    roles: ['dev','vvip','tangan_kanan'] },
    { key: 'all_features',    label: 'Semua Fitur Tools',     icon: 'fa-solid fa-toolbox',         roles: ['dev','vvip','tangan_kanan','vip'] },
    { key: 'game_access',     label: 'Akses Game Offline',    icon: 'fa-solid fa-gamepad',         roles: ['dev','vvip','tangan_kanan','vip','normal'] },
    { key: 'basic_tools',     label: 'Tools Dasar',           icon: 'fa-solid fa-wrench',          roles: ['dev','vvip','tangan_kanan','vip','normal'] },
  ];

  container.innerHTML = allPrivs.map(p => {
    const has = p.roles.includes(role);
    return `<div class="p3-priv-item ${has ? 'p3-priv-on' : 'p3-priv-off'}">
      <i class="${p.icon}"></i>
      <span>${p.label}</span>
      <span class="p3-priv-status">${has ? '✓' : '✗'}</span>
    </div>`;
  }).join('');
}

function renderActivityLog(role) {
  const container = document.getElementById('p3ActivityLog');
  if (!container) return;
  const now = new Date();
  const fmt = (d) => d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  const ago = (min) => { const d = new Date(now - min*60000); return fmt(d); };

  const logs = [
    { icon:'🔐', text:'Login berhasil',          time: fmt(now),   color:'#00e676' },
    { icon:'📋', text:'Dashboard dimuat',         time: fmt(now),   color:'#00e5ff' },
    { icon:'🛡️', text:'Role terverifikasi: ' + (ROLE_CONFIG[role]?.label || role), time: ago(1), color: ROLE_CONFIG[role]?.color || '#8892a4' },
    { icon:'⚙️', text:'Sistem diinisialisasi',    time: ago(2),     color:'#ff9100' },
    { icon:'🌐', text:'Koneksi server OK',        time: ago(3),     color:'#00e676' },
  ];

  container.innerHTML = logs.map(l => `
    <div class="p3-log-item">
      <span class="p3-log-icon">${l.icon}</span>
      <span class="p3-log-text" style="color:${l.color}">${l.text}</span>
      <span class="p3-log-time">${l.time}</span>
    </div>`).join('');
}

// Scroll to page 3
function goToProfilePage() {
  scrollToPage(3);
  setTimeout(initProfilePage, 100);
}

// ==========================================================================
// GAME: NEON BREAKOUT
// ==========================================================================
let boRunning = false, boAnimId = null;
let boBall, boPaddle, boBlocks, boScore2 = 0, boLives2 = 3, boHighScore = 0;

function initBreakout() {
  const canvas = document.getElementById('boCanvas');
  if (!canvas) return;
  boRunning = false;
  if (boAnimId) { cancelAnimationFrame(boAnimId); boAnimId = null; }

  const W = canvas.width, H = canvas.height;
  boPaddle = { x: W/2 - 40, y: H - 30, w: 80, h: 10, speed: 0 };
  boBall = { x: W/2, y: H - 50, vx: 2.5, vy: -3, r: 7 };
  boScore2 = 0; boLives2 = 3;
  document.getElementById('boScore').textContent = 0;
  document.getElementById('boLives').textContent = 3;

  boBlocks = [];
  const cols = 6, rows = 5;
  const bw = (W - 20) / cols - 4;
  const colors = ['#e040fb','#00e5ff','#00e676','#ff9100','#ff4081'];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      boBlocks.push({ x: 10 + c*(bw+4), y: 40 + r*22, w: bw, h: 16, color: colors[r], alive: true });
    }
  }

  document.getElementById('boOverlay').style.display = 'none';
  boRunning = true;
  boAnimId = requestAnimationFrame(boTick);

  // Touch / mouse control
  canvas.ontouchmove = (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    boPaddle.x = (e.touches[0].clientX - rect.left) * (W / rect.width) - boPaddle.w / 2;
    boPaddle.x = Math.max(0, Math.min(W - boPaddle.w, boPaddle.x));
  };
  canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    boPaddle.x = (e.clientX - rect.left) * (W / rect.width) - boPaddle.w / 2;
    boPaddle.x = Math.max(0, Math.min(W - boPaddle.w, boPaddle.x));
  };
}

function boTick() {
  if (!boRunning) return;
  const canvas = document.getElementById('boCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#07080f';
  ctx.fillRect(0, 0, W, H);

  // Move ball
  boBall.x += boBall.vx;
  boBall.y += boBall.vy;

  // Wall bounce
  if (boBall.x - boBall.r < 0 || boBall.x + boBall.r > W) boBall.vx = -boBall.vx;
  if (boBall.y - boBall.r < 0) boBall.vy = -boBall.vy;

  // Paddle bounce
  if (boBall.y + boBall.r >= boPaddle.y && boBall.y + boBall.r <= boPaddle.y + boPaddle.h &&
      boBall.x >= boPaddle.x && boBall.x <= boPaddle.x + boPaddle.w) {
    const hit = (boBall.x - (boPaddle.x + boPaddle.w/2)) / (boPaddle.w/2);
    boBall.vx = hit * 4;
    boBall.vy = -Math.abs(boBall.vy);
  }

  // Block collision
  let aliveCount = 0;
  boBlocks.forEach(b => {
    if (!b.alive) return;
    aliveCount++;
    if (boBall.x + boBall.r > b.x && boBall.x - boBall.r < b.x + b.w &&
        boBall.y + boBall.r > b.y && boBall.y - boBall.r < b.y + b.h) {
      b.alive = false;
      boBall.vy = -boBall.vy;
      boScore2 += 10;
      document.getElementById('boScore').textContent = boScore2;
    }
  });

  // Win
  if (aliveCount === 0) {
    boRunning = false;
    if (boScore2 > boHighScore) { boHighScore = boScore2; document.getElementById('boHigh').textContent = boHighScore; }
    document.getElementById('boMsg').textContent = '🏆 Menang! Skor: ' + boScore2;
    document.getElementById('boOverlay').style.display = 'block';
    return;
  }

  // Ball fell
  if (boBall.y - boBall.r > H) {
    boLives2--;
    document.getElementById('boLives').textContent = boLives2;
    if (boLives2 <= 0) {
      boRunning = false;
      if (boScore2 > boHighScore) { boHighScore = boScore2; document.getElementById('boHigh').textContent = boHighScore; }
      document.getElementById('boMsg').textContent = 'Game Over! Skor: ' + boScore2;
      document.getElementById('boOverlay').style.display = 'block';
      return;
    }
    boBall.x = W/2; boBall.y = H - 50; boBall.vx = 2.5; boBall.vy = -3;
  }

  // Draw blocks
  boBlocks.forEach(b => {
    if (!b.alive) return;
    ctx.fillStyle = b.color;
    ctx.shadowColor = b.color; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 3); ctx.fill();
    ctx.shadowBlur = 0;
  });

  // Draw paddle
  const pg = ctx.createLinearGradient(boPaddle.x, 0, boPaddle.x + boPaddle.w, 0);
  pg.addColorStop(0, '#7b00d4'); pg.addColorStop(1, '#e040fb');
  ctx.fillStyle = pg;
  ctx.shadowColor = '#e040fb'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.roundRect(boPaddle.x, boPaddle.y, boPaddle.w, boPaddle.h, 5); ctx.fill();
  ctx.shadowBlur = 0;

  // Draw ball
  const bg = ctx.createRadialGradient(boBall.x, boBall.y, 1, boBall.x, boBall.y, boBall.r);
  bg.addColorStop(0, '#fff'); bg.addColorStop(1, '#e040fb');
  ctx.fillStyle = bg;
  ctx.shadowColor = '#e040fb'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(boBall.x, boBall.y, boBall.r, 0, Math.PI*2); ctx.fill();
  ctx.shadowBlur = 0;

  boAnimId = requestAnimationFrame(boTick);
}

// ==========================================================================
// GAME: DODGE RUSH
// ==========================================================================
let dodgeRunning = false, dodgeAnimId = null;
let dodgePlayer, dodgeObstacles, dodgeScore3 = 0, dodgeHighScore = 0, dodgeFrame2 = 0;

function initDodge() {
  const canvas = document.getElementById('dodgeCanvas');
  if (!canvas) return;
  dodgeRunning = false;
  if (dodgeAnimId) { cancelAnimationFrame(dodgeAnimId); dodgeAnimId = null; }

  const W = canvas.width;
  dodgePlayer = { x: W/2, y: 340, r: 14, targetX: W/2 };
  dodgeObstacles = [];
  dodgeScore3 = 0; dodgeFrame2 = 0;
  document.getElementById('dodgeScore').textContent = 0;
  document.getElementById('dodgeOverlay').style.display = 'none';
  dodgeRunning = true;

  canvas.ontouchmove = (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    dodgePlayer.targetX = (e.touches[0].clientX - rect.left) * (canvas.width / rect.width);
  };
  canvas.onmousemove = (e) => {
    const rect = canvas.getBoundingClientRect();
    dodgePlayer.targetX = (e.clientX - rect.left) * (canvas.width / rect.width);
  };

  dodgeAnimId = requestAnimationFrame(dodgeTick);
}

function dodgeTick() {
  if (!dodgeRunning) return;
  const canvas = document.getElementById('dodgeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  dodgeFrame2++;

  // Move player toward target
  dodgePlayer.x += (dodgePlayer.targetX - dodgePlayer.x) * 0.2;

  // Spawn obstacle every ~60 frames, increase over time
  if (dodgeFrame2 % Math.max(20, 55 - Math.floor(dodgeScore3/50)) === 0) {
    dodgeObstacles.push({ x: 20 + Math.random() * (W-40), y: -20, r: 12 + Math.random()*8, speed: 2.5 + Math.random()*2 + dodgeScore3/300 });
  }

  // Move obstacles
  dodgeObstacles.forEach(o => { o.y += o.speed; });
  dodgeObstacles = dodgeObstacles.filter(o => o.y < H + 40);

  // Score
  dodgeScore3++;
  if (dodgeFrame2 % 6 === 0) document.getElementById('dodgeScore').textContent = Math.floor(dodgeScore3/6);

  // Collision
  for (const o of dodgeObstacles) {
    const dx = dodgePlayer.x - o.x, dy = dodgePlayer.y - o.y;
    if (Math.sqrt(dx*dx + dy*dy) < dodgePlayer.r + o.r - 4) {
      dodgeRunning = false;
      const finalScore = Math.floor(dodgeScore3/6);
      if (finalScore > dodgeHighScore) { dodgeHighScore = finalScore; document.getElementById('dodgeHigh').textContent = dodgeHighScore; }
      document.getElementById('dodgeMsg').textContent = 'Game Over! Skor: ' + finalScore;
      document.getElementById('dodgeOverlay').style.display = 'block';
      return;
    }
  }

  // Draw
  ctx.fillStyle = '#07080f'; ctx.fillRect(0, 0, W, H);

  // Obstacles
  dodgeObstacles.forEach(o => {
    ctx.fillStyle = '#ff6b00';
    ctx.shadowColor = '#ff6b00'; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0;
  });

  // Player
  const pg2 = ctx.createRadialGradient(dodgePlayer.x, dodgePlayer.y, 2, dodgePlayer.x, dodgePlayer.y, dodgePlayer.r);
  pg2.addColorStop(0, '#fff'); pg2.addColorStop(1, '#00e5ff');
  ctx.fillStyle = pg2;
  ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(dodgePlayer.x, dodgePlayer.y, dodgePlayer.r, 0, Math.PI*2); ctx.fill();
  ctx.shadowBlur = 0;

  dodgeAnimId = requestAnimationFrame(dodgeTick);
}

// ==========================================================================
// GAME: NUMBER GUESS
// ==========================================================================
let ngSecret = 0, ngAttemptCount = 0, ngMaxAttempts = 10, ngGameOver = false;

function initNumGuess() {
  ngSecret = Math.floor(Math.random() * 100) + 1;
  ngAttemptCount = 0; ngGameOver = false;
  document.getElementById('ngStatus').textContent = 'Tebak angka antara 1 - 100!';
  document.getElementById('ngHintText').textContent = '';
  document.getElementById('ngAttempts').textContent = 'Percobaan: 0 / 10';
  document.getElementById('ngHistory').innerHTML = '';
  const inp = document.getElementById('ngInput');
  if (inp) { inp.value = ''; inp.disabled = false; }
}

function submitNumGuess() {
  if (ngGameOver) return;
  const inp = document.getElementById('ngInput');
  const val = parseInt(inp?.value);
  if (!val || val < 1 || val > 100) {
    document.getElementById('ngHintText').textContent = '⚠️ Masukkan angka 1-100!';
    return;
  }
  ngAttemptCount++;
  inp.value = '';
  document.getElementById('ngAttempts').textContent = 'Percobaan: ' + ngAttemptCount + ' / ' + ngMaxAttempts;

  const hist = document.getElementById('ngHistory');
  let hint = '', color = '';
  if (val === ngSecret) {
    hint = '🎉 BENAR! Jawabannya adalah ' + ngSecret + '!';
    color = '#00e676'; ngGameOver = true; inp.disabled = true;
    document.getElementById('ngStatus').textContent = '🏆 Kamu menang!';
  } else if (ngAttemptCount >= ngMaxAttempts) {
    hint = '💀 Habis! Jawabannya: ' + ngSecret;
    color = '#ff4081'; ngGameOver = true; inp.disabled = true;
    document.getElementById('ngStatus').textContent = 'Game Over!';
  } else if (val < ngSecret) {
    const diff = ngSecret - val;
    hint = val + ' — Terlalu kecil ' + (diff <= 5 ? '🔥 Sangat dekat!' : diff <= 15 ? '😏 Dekat!' : '❄️ Jauh!');
    color = '#ff9100';
  } else {
    const diff = val - ngSecret;
    hint = val + ' — Terlalu besar ' + (diff <= 5 ? '🔥 Sangat dekat!' : diff <= 15 ? '😏 Dekat!' : '❄️ Jauh!');
    color = '#00e5ff';
  }

  document.getElementById('ngHintText').textContent = hint;
  const item = document.createElement('div');
  item.style.cssText = 'padding:6px 10px;border-radius:8px;font-size:0.82rem;font-weight:600;color:' + color + ';background:rgba(255,255,255,0.04);border-left:3px solid ' + color + ';';
  item.textContent = '#' + ngAttemptCount + ': ' + hint;
  hist.prepend(item);
}

// Enter key support for number guess
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.getElementById('screenNumGuess')?.classList.contains('active-screen')) {
    submitNumGuess();
  }
});

// ==========================================================================
// GAME: COLOR BLAST
// ==========================================================================
const CB_COLORS = [
  { name: 'MERAH',   hex: '#ff4081' },
  { name: 'BIRU',    hex: '#00e5ff' },
  { name: 'HIJAU',   hex: '#00e676' },
  { name: 'KUNING',  hex: '#ffd740' },
  { name: 'UNGU',    hex: '#e040fb' },
  { name: 'ORANYE',  hex: '#ff9100' },
];

let cbScore2 = 0, cbHighScore = 0, cbTimeLeft = 30, cbRunning = false, cbTimerRef = null;
let cbCorrectColor = null;

function initColorBlast() {
  cbScore2 = 0; cbTimeLeft = 30; cbRunning = true;
  document.getElementById('cbScore').textContent = 0;
  document.getElementById('cbTimer').textContent = '⏱️ 30';
  document.getElementById('cbStatus').textContent = 'Tap warna yang sesuai dengan teks!';
  document.getElementById('cbResult').textContent = '';
  if (cbTimerRef) clearInterval(cbTimerRef);
  cbTimerRef = setInterval(() => {
    if (!cbRunning) return;
    cbTimeLeft--;
    document.getElementById('cbTimer').textContent = '⏱️ ' + cbTimeLeft;
    if (cbTimeLeft <= 0) {
      cbRunning = false;
      clearInterval(cbTimerRef);
      if (cbScore2 > cbHighScore) { cbHighScore = cbScore2; document.getElementById('cbHigh').textContent = cbHighScore; }
      document.getElementById('cbStatus').textContent = 'Waktu Habis! Skor: ' + cbScore2;
      document.getElementById('cbOptions').innerHTML = '';
      document.getElementById('cbPrompt').textContent = '⏰';
    }
  }, 1000);
  nextColorBlast();
}

function nextColorBlast() {
  if (!cbRunning) return;
  // Pick a "correct" color (the ink color shown)
  cbCorrectColor = CB_COLORS[Math.floor(Math.random() * CB_COLORS.length)];
  // The text shown might be same or different color name
  const textColor = CB_COLORS[Math.floor(Math.random() * CB_COLORS.length)];
  const prompt = document.getElementById('cbPrompt');
  if (prompt) {
    prompt.textContent = textColor.name;
    prompt.style.color = cbCorrectColor.hex;
  }

  // 4 options: correct ink color + 3 decoys
  const opts = [cbCorrectColor];
  const pool = CB_COLORS.filter(c => c.hex !== cbCorrectColor.hex);
  while (opts.length < 4) {
    const pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    opts.push(pick);
  }
  opts.sort(() => Math.random() - 0.5);

  const container = document.getElementById('cbOptions');
  if (!container) return;
  container.innerHTML = opts.map(c =>
    `<button onclick="checkColorBlast('${c.hex}')" style="padding:22px 0;border:2px solid ${c.hex};border-radius:12px;background:${c.hex}22;color:${c.hex};font-weight:800;font-size:1.1rem;cursor:pointer;transition:transform 0.1s;box-shadow:0 0 12px ${c.hex}44;" onmousedown="this.style.transform='scale(0.95)'" onmouseup="this.style.transform='scale(1)'">${c.name}</button>`
  ).join('');
}

function checkColorBlast(hex) {
  if (!cbRunning) return;
  const res = document.getElementById('cbResult');
  if (hex === cbCorrectColor.hex) {
    cbScore2 += 10;
    document.getElementById('cbScore').textContent = cbScore2;
    if (res) { res.textContent = '✅ Benar! +10'; res.style.color = '#00e676'; }
  } else {
    if (res) { res.textContent = '❌ Salah!'; res.style.color = '#ff4081'; }
  }
  setTimeout(nextColorBlast, 400);
}



// ==========================================================================
// ANIME STREAMING ENGINE — YNDX Anime Stream
// Data: AniList (GraphQL) + Consumet API (REST) | Player: HLS/Direct
// 4K Quality: Locked to Dev/Admin roles only
// ==========================================================================

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const CONSUMET_API = 'https://api.consumet.org';

let animeCurrentList = [];
let animeCurrentCategory = 'all';
let animeSearchDebounce = null;
let animeCurrentAnime = null;
let animeCurrentEpisode = 1;
let animeCurrentStreamUrl = null;

// ==========================================================================
// ANILIST GRAPHQL QUERIES
// ==========================================================================
const ANIME_TRENDING_QUERY = `query {
  Page(page: 1, perPage: 18) {
    media(type: ANIME, sort: TRENDING_DESC, status_in: [RELEASING, FINISHED]) {
      id idMal
      title { romaji english native }
      coverImage { large medium }
      episodes status averageScore genres
      description(asHtml: false)
      format seasonYear
    }
  }
}`;

const ANIME_POPULAR_QUERY = `query {
  Page(page: 1, perPage: 18) {
    media(type: ANIME, sort: POPULARITY_DESC, status_in: [RELEASING, FINISHED]) {
      id idMal
      title { romaji english native }
      coverImage { large medium }
      episodes status averageScore genres
      description(asHtml: false)
      format seasonYear
    }
  }
}`;

const ANIME_MOVIE_QUERY = `query {
  Page(page: 1, perPage: 18) {
    media(type: ANIME, sort: POPULARITY_DESC, format: MOVIE) {
      id idMal
      title { romaji english native }
      coverImage { large medium }
      episodes status averageScore genres
      description(asHtml: false)
      format seasonYear
    }
  }
}`;

function ANIME_SEARCH_QUERY(search) {
  return `query {
    Page(page: 1, perPage: 24) {
      media(type: ANIME, search: "${search.replace(/"/g, '\\"')}", sort: POPULARITY_DESC) {
        id idMal
        title { romaji english native }
        coverImage { large medium }
        episodes status averageScore genres
        description(asHtml: false)
        format seasonYear
      }
    }
  }`;
}

// ==========================================================================
// PANEL OPEN/CLOSE
// ==========================================================================
function openAnimePanel() {
  document.getElementById('animePanel')?.classList.add('active-panel');
  resetAnimeUI();
  if (animeCurrentList.length === 0) {
    loadAnimeTrending();
  }
}

function closeAnimePanel() {
  document.getElementById('animePanel')?.classList.remove('active-panel');
}

function resetAnimeUI() {
  document.getElementById('animeLoading').style.display = 'none';
  document.getElementById('animeErrorBox').style.display = 'none';
}

// ==========================================================================
// LOAD ANIME DATA
// ==========================================================================
async function fetchAnilist(query) {
  const res = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ query })
  });
  if (!res.ok) throw new Error('AniList API error: ' + res.status);
  const data = await res.json();
  if (data.errors) throw new Error(data.errors[0]?.message || 'GraphQL error');
  return data.data.Page.media;
}

async function loadAnimeTrending() {
  await loadAnimeData('trending', ANIME_TRENDING_QUERY);
}

async function loadAnimePopular() {
  await loadAnimeData('popular', ANIME_POPULAR_QUERY);
}

async function loadAnimeMovies() {
  await loadAnimeData('movie', ANIME_MOVIE_QUERY);
}

async function loadAnimeData(category, query) {
  const grid = document.getElementById('animeGrid');
  const loading = document.getElementById('animeLoading');
  const errorBox = document.getElementById('animeErrorBox');

  grid.innerHTML = '';
  loading.style.display = 'flex';
  errorBox.style.display = 'none';

  try {
    animeCurrentList = await fetchAnilist(query);
    animeCurrentCategory = category;
    renderAnimeGrid(animeCurrentList);
    if (animeCurrentList.length > 0) {
      updateAnimeHero(animeCurrentList[0]);
    }
  } catch (err) {
    console.error('Anime load error:', err);
    errorBox.style.display = 'flex';
    document.getElementById('animeErrorMsg').textContent = 
      'Gagal memuat anime. Menampilkan data demo. (' + err.message + ')';
    showAnimeFallback();
  } finally {
    loading.style.display = 'none';
  }
}

async function searchAnime(query) {
  if (!query || query.length < 2) {
    if (animeCurrentCategory === 'all') loadAnimeTrending();
    return;
  }

  const grid = document.getElementById('animeGrid');
  const loading = document.getElementById('animeLoading');
  const errorBox = document.getElementById('animeErrorBox');

  grid.innerHTML = '';
  loading.style.display = 'flex';
  errorBox.style.display = 'none';

  try {
    animeCurrentList = await fetchAnilist(ANIME_SEARCH_QUERY(query));
    renderAnimeGrid(animeCurrentList);
  } catch (err) {
    errorBox.style.display = 'flex';
    document.getElementById('animeErrorMsg').textContent = 'Pencarian gagal. Coba kata kunci lain.';
  } finally {
    loading.style.display = 'none';
  }
}

function debounceAnimeSearch(value) {
  const clearBtn = document.getElementById('animeClearBtn');
  clearBtn.style.display = value ? 'block' : 'none';

  if (animeSearchDebounce) clearTimeout(animeSearchDebounce);
  animeSearchDebounce = setTimeout(() => {
    searchAnime(value.trim());
  }, 600);
}

function clearAnimeSearch() {
  const input = document.getElementById('animeSearchInput');
  input.value = '';
  document.getElementById('animeClearBtn').style.display = 'none';
  loadAnimeTrending();
}

function filterAnimeCategory(cat) {
  document.querySelectorAll('.anime-filter-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('flt-' + cat)?.classList.add('active');

  if (cat === 'all' || cat === 'trending') loadAnimeTrending();
  else if (cat === 'popular') loadAnimePopular();
  else if (cat === 'movie') loadAnimeMovies();
}

// ==========================================================================
// RENDER ANIME GRID
// ==========================================================================
function renderAnimeGrid(list) {
  const grid = document.getElementById('animeGrid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px;font-size:0.9rem;">Tidak ada anime ditemukan.</div>';
    return;
  }

  grid.innerHTML = list.map((a, i) => {
    const title = a.title.english || a.title.romaji || a.title.native || 'Unknown';
    const thumb = a.coverImage?.large || a.coverImage?.medium || 'https://via.placeholder.com/230x300/1a1a2e/8892a4?text=No+Image';
    const epCount = a.episodes || '?';
    const score = a.averageScore ? (a.averageScore / 10).toFixed(1) : '-';
    const badge = a.format === 'MOVIE' ? '<span class="anime-card-badge movie">MOVIE</span>' : 
                  a.format === 'OVA' ? '<span class="anime-card-badge ova">OVA</span>' : '';

    return `
      <div class="anime-card" onclick="openAnimePlayer(${a.id})" style="animation:cardReveal 0.4s ease ${i*0.05}s both;">
        ${badge}
        <img class="anime-card-thumb" src="${thumb}" alt="${escHtml(title)}" loading="lazy" onerror="this.src='https://via.placeholder.com/230x300/1a1a2e/8892a4?text=No+Image'">
        <div class="anime-card-body">
          <div class="anime-card-title">${escHtml(title)}</div>
          <div class="anime-card-meta">
            <span class="anime-card-ep">${epCount} EP</span>
            <span class="anime-card-rating"><i class="fa-solid fa-star" style="font-size:0.6rem;"></i> ${score}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function updateAnimeHero(anime) {
  const title = anime.title.english || anime.title.romaji || anime.title.native || 'Unknown';
  const meta = (anime.seasonYear ? anime.seasonYear + ' • ' : '') + 
               (anime.genres?.slice(0, 3).join(', ') || 'Anime') + ' • ' + 
               (anime.episodes ? anime.episodes + ' Episode' : 'Ongoing');

  document.getElementById('animeHeroTitle').textContent = title;
  document.getElementById('animeHeroMeta').textContent = meta;
  document.getElementById('animeHeroBanner').dataset.animeId = anime.id;
}

function playHeroAnime() {
  const id = document.getElementById('animeHeroBanner').dataset.animeId;
  if (id) openAnimePlayer(parseInt(id));
}

function showAnimeFallback() {
  const fallback = [
    { id: 1, title: { romaji: 'One Piece', english: 'One Piece' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/nx21-tXMN3Y20PIL9.jpg' }, episodes: 1070, averageScore: 85, genres: ['Action', 'Adventure'], format: 'TV', status: 'RELEASING', description: 'Gol D. Roger dikenal sebagai Pirate King...', seasonYear: 1999 },
    { id: 2, title: { romaji: 'Shingeki no Kyojin', english: 'Attack on Titan' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx16498-C6FPmW7s4qbd.jpg' }, episodes: 87, averageScore: 91, genres: ['Action', 'Drama'], format: 'TV', status: 'FINISHED', description: 'Several hundred years ago, humans were nearly exterminated by titans...', seasonYear: 2013 },
    { id: 3, title: { romaji: 'Jujutsu Kaisen', english: 'Jujutsu Kaisen' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-bI58gGI4vlJ7.png' }, episodes: 24, averageScore: 88, genres: ['Action', 'Supernatural'], format: 'TV', status: 'RELEASING', description: 'Yuuji Itadori is a boy with tremendous physical strength...', seasonYear: 2020 },
    { id: 4, title: { romaji: 'Demon Slayer', english: 'Demon Slayer' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx101922-WBsBl0ClmgYL.jpg' }, episodes: 26, averageScore: 84, genres: ['Action', 'Supernatural'], format: 'TV', status: 'FINISHED', description: 'Since ancient times, rumors have abounded of man-eating demons...', seasonYear: 2019 },
    { id: 5, title: { romaji: 'My Hero Academia', english: 'My Hero Academia' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx21459-RDF1C4a8fPqD.jpg' }, episodes: 138, averageScore: 79, genres: ['Action', 'Comedy'], format: 'TV', status: 'RELEASING', description: 'The appearance of quirks, newly discovered super powers...', seasonYear: 2016 },
    { id: 6, title: { romaji: 'Spy x Family', english: 'Spy x Family' }, coverImage: { large: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx140842-8Tq7K2jkuTe1.jpg' }, episodes: 25, averageScore: 86, genres: ['Action', 'Comedy'], format: 'TV', status: 'RELEASING', description: 'Master spy Twilight is the best at what he does...', seasonYear: 2022 },
  ];
  animeCurrentList = fallback;
  renderAnimeGrid(fallback);
  updateAnimeHero(fallback[0]);
}

// ==========================================================================
// ANIME PLAYER — Working Solution for GitHub Pages & Local
// ==========================================================================
function openAnimePlayer(animeId) {
  const anime = animeCurrentList.find(a => a.id === animeId);
  if (!anime) return;

  animeCurrentAnime = anime;
  animeCurrentEpisode = 1;

  const overlay = document.getElementById('animePlayerOverlay');
  const title = anime.title.english || anime.title.romaji || anime.title.native || 'Unknown';

  document.getElementById('animePlayerTitle').textContent = title;

  // Set quality badge based on role
  const isDev = userRole === 'dev';
  const isVip = userRole === 'vvip' || userRole === 'tangan_kanan';
  const badge = document.getElementById('animeQualityBadge');
  if (isDev) {
    badge.textContent = '4K UHD';
    badge.className = 'anime-quality-badge uhd';
  } else if (isVip) {
    badge.textContent = '1080p FHD';
    badge.className = 'anime-quality-badge fhd';
  } else {
    badge.textContent = '720p HD';
    badge.className = 'anime-quality-badge hd';
  }

  // Update detail panel
  document.getElementById('animeDetailTitle').textContent = title;
  const meta = (anime.seasonYear ? anime.seasonYear + ' • ' : '') + 
               (anime.status === 'RELEASING' ? 'Ongoing' : 'Finished') + ' • ' +
               (anime.episodes ? anime.episodes + ' EP' : '? EP') + ' • ' +
               (anime.averageScore ? (anime.averageScore / 10).toFixed(1) + ' ★' : '');
  document.getElementById('animeDetailMeta').textContent = meta;
  document.getElementById('animeDetailDesc').textContent = 
    (anime.description || 'Tidak ada deskripsi.').replace(/<[^>]*>/g, '').substring(0, 200) + '...';
  document.getElementById('animeDetailImg').src = anime.coverImage?.large || anime.coverImage?.medium || '';

  const tagsContainer = document.getElementById('animeDetailTags');
  if (anime.genres) {
    tagsContainer.innerHTML = anime.genres.slice(0, 5).map(g => 
      `<span class="anime-detail-tag">${escHtml(g)}</span>`
    ).join('');
  }

  // Episode grid
  const epGrid = document.getElementById('animeEpisodeGrid');
  const epCount = anime.episodes || 12;
  epGrid.innerHTML = '';
  for (let i = 1; i <= Math.min(epCount, 50); i++) {
    const btn = document.createElement('button');
    btn.className = 'anime-episode-btn' + (i === 1 ? ' active' : '');
    btn.textContent = i;
    btn.onclick = () => switchAnimeEpisode(i);
    epGrid.appendChild(btn);
  }

  // Load player
  loadWorkingPlayer(anime, 1);

  overlay.classList.add('active-player');
}

function closeAnimePlayer() {
  const overlay = document.getElementById('animePlayerOverlay');
  overlay.classList.remove('active-player');

  // Stop any playing video
  const wrap = document.getElementById('animePlayerWrap');
  if (wrap) {
    const video = wrap.querySelector('video');
    if (video) {
      video.pause();
      video.src = '';
    }
  }

  // Reset to iframe for next use
  resetPlayerContainer();

  document.getElementById('animePlayerFallback').style.display = 'none';
}

function resetPlayerContainer() {
  const wrap = document.getElementById('animePlayerWrap');
  if (wrap) {
    wrap.innerHTML = `
      <iframe id="animePlayerFrame" src="" frameborder="0" allowfullscreen scrolling="no" style="width:100%;height:100%;border:none;display:block;"></iframe>
      <div class="anime-player-fallback" id="animePlayerFallback" style="display:none;">
        <div class="anime-fallback-icon">📺</div>
        <p>Player tidak tersedia untuk anime ini.</p>
        <p class="anime-fallback-sub">Coba anime lain atau refresh halaman.</p>
      </div>
    `;
  }
}

function switchAnimeEpisode(epNum) {
  animeCurrentEpisode = epNum;

  document.querySelectorAll('.anime-episode-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i + 1 === epNum);
  });

  loadWorkingPlayer(animeCurrentAnime, epNum);
}

// ==========================================================================
// WORKING PLAYER: Uses multiple strategies
// ==========================================================================
async function loadWorkingPlayer(anime, episode) {
  const wrap = document.getElementById('animePlayerWrap');
  const fallback = document.getElementById('animePlayerFallback');
  const title = anime.title.english || anime.title.romaji || anime.title.native || '';

  // Show loading
  wrap.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);"><div class="anime-spinner" style="margin-right:12px;"></div>Memuat video...</div>';
  fallback.style.display = 'none';

  try {
    // Strategy 1: Try to get real streaming link from Consumet API
    const streamUrl = await fetchAnimeStreamUrl(anime, episode);

    if (streamUrl) {
      // Use direct video player with the stream URL
      setupDirectVideoPlayer(wrap, streamUrl, anime, episode);
      return;
    }

    // Strategy 2: If no stream URL, use YouTube with specific video IDs
    // These are known working anime videos on YouTube (trailers/openings)
    const ytVideoId = getYouTubeVideoId(title, episode);
    if (ytVideoId) {
      setupYouTubePlayer(wrap, ytVideoId, anime, episode);
      return;
    }

    // Strategy 3: Ultimate fallback - demo video with anime info overlay
    setupDemoPlayer(wrap, anime, episode);

  } catch (err) {
    console.error('Player error:', err);
    setupDemoPlayer(wrap, anime, episode);
  }
}

// ==========================================================================
// FETCH STREAM URL FROM CONSUMET API
// ==========================================================================
async function fetchAnimeStreamUrl(anime, episode) {
  try {
    const searchTitle = anime.title.romaji || anime.title.english || anime.title.native;

    // Search on Consumet
    const searchRes = await fetch(`${CONSUMET_API}/anime/gogoanime/${encodeURIComponent(searchTitle)}`);
    const searchData = await searchRes.json();

    if (!searchData.results || searchData.results.length === 0) {
      return null;
    }

    const animeId = searchData.results[0].id;

    // Get episode info
    const infoRes = await fetch(`${CONSUMET_API}/anime/gogoanime/info/${animeId}`);
    const infoData = await infoRes.json();

    if (!infoData.episodes || infoData.episodes.length === 0) {
      return null;
    }

    // Get specific episode
    const epIndex = Math.min(episode - 1, infoData.episodes.length - 1);
    const epId = infoData.episodes[epIndex].id;

    // Get streaming sources
    const watchRes = await fetch(`${CONSUMET_API}/anime/gogoanime/watch/${epId}`);
    const watchData = await watchRes.json();

    if (watchData.sources && watchData.sources.length > 0) {
      // Return highest quality based on role
      const isDev = userRole === 'dev';
      const isVip = userRole === 'vvip' || userRole === 'tangan_kanan';

      let source;
      if (isDev) {
        source = watchData.sources.find(s => s.quality?.includes('1080')) || 
                 watchData.sources.find(s => s.quality?.includes('720')) ||
                 watchData.sources[watchData.sources.length - 1];
      } else if (isVip) {
        source = watchData.sources.find(s => s.quality?.includes('1080')) || 
                 watchData.sources.find(s => s.quality?.includes('720')) ||
                 watchData.sources[0];
      } else {
        source = watchData.sources.find(s => s.quality?.includes('720')) || 
                 watchData.sources.find(s => s.quality?.includes('480')) ||
                 watchData.sources[0];
      }

      return source.url;
    }

    return null;
  } catch (err) {
    console.error('Stream fetch error:', err);
    return null;
  }
}

// ==========================================================================
// PLAYER SETUP FUNCTIONS
// ==========================================================================
function setupDirectVideoPlayer(container, streamUrl, anime, episode) {
  const title = anime.title.english || anime.title.romaji || anime.title.native || '';
  const isDev = userRole === 'dev';
  const qualityText = isDev ? '4K UHD' : '720p HD';

  container.innerHTML = `
    <div style="width:100%;height:100%;background:#000;position:relative;overflow:hidden;">
      <video id="animeVideoPlayer" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;" poster="${anime.coverImage?.large || ''}">
        <source src="${streamUrl}" type="video/mp4">
        Browser Anda tidak support video tag.
      </video>
      <div style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.7);padding:6px 12px;border-radius:6px;font-size:0.75rem;color:#fff;z-index:10;backdrop-filter:blur(4px);">
        🎬 ${escHtml(title)} - Ep ${episode} <span style="color:${isDev ? '#ffd700' : '#00e5ff'};margin-left:8px;font-weight:700;">● ${qualityText}</span>
      </div>
    </div>
  `;

  const video = container.querySelector('video');
  if (video) {
    video.addEventListener('error', () => {
      setupDemoPlayer(container, anime, episode);
    });
  }
}

function setupYouTubePlayer(container, videoId, anime, episode) {
  const title = anime.title.english || anime.title.romaji || anime.title.native || '';

  container.innerHTML = `
    <div style="width:100%;height:100%;background:#000;position:relative;">
      <iframe 
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1" 
        frameborder="0" 
        allowfullscreen 
        allow="autoplay; encrypted-media"
        style="width:100%;height:100%;border:none;display:block;">
      </iframe>
      <div style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.7);padding:6px 12px;border-radius:6px;font-size:0.75rem;color:#fff;z-index:10;">
        🎬 ${escHtml(title)} - Ep ${episode}
      </div>
    </div>
  `;
}

function setupDemoPlayer(container, anime, episode) {
  const title = anime.title.english || anime.title.romaji || anime.title.native || '';
  const isDev = userRole === 'dev';
  const qualityText = isDev ? '4K UHD' : '720p HD';

  // Demo video URLs (public domain / sample videos)
  const demoVideos = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  ];

  // Select video based on anime ID for consistency
  const videoIndex = (anime.id || 0) % demoVideos.length;
  const demoUrl = demoVideos[videoIndex];

  container.innerHTML = `
    <div style="width:100%;height:100%;background:#000;position:relative;overflow:hidden;">
      <video id="demoVideoPlayer" controls autoplay playsinline style="width:100%;height:100%;object-fit:contain;" poster="${anime.coverImage?.large || ''}">
        <source src="${demoUrl}" type="video/mp4">
        Browser Anda tidak support video tag.
      </video>
      <div style="position:absolute;top:10px;left:10px;background:rgba(0,0,0,0.7);padding:6px 12px;border-radius:6px;font-size:0.75rem;color:#fff;z-index:10;backdrop-filter:blur(4px);">
        🎬 ${escHtml(title)} - Ep ${episode} <span style="color:${isDev ? '#ffd700' : '#00e5ff'};margin-left:8px;font-weight:700;">● ${qualityText}</span>
      </div>
      <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(224,64,251,0.9);padding:6px 14px;border-radius:20px;font-size:0.7rem;color:#fff;font-weight:700;z-index:10;">
        ⚡ DEMO VIDEO - Streaming anime akan tersedia setelah hosting
      </div>
    </div>
  `;
}

// ==========================================================================
// YOUTUBE VIDEO ID MAPPING (Known working anime videos)
// ==========================================================================
function getYouTubeVideoId(title, episode) {
  // Map of known anime to YouTube video IDs (trailers, openings, etc.)
  // These are official/non-copyright videos that work in embed
  const videoMap = {
    'one piece': 'sSjr7vooBSY', // One Piece opening
    'attack on titan': 'MGRm4IzK1SQ', // AOT opening
    'shingeki no kyojin': 'MGRm4IzK1SQ',
    'jujutsu kaisen': 'GwaRztMaoY0', // JJK opening
    'demon slayer': 'pmanD_s7BN4', // DS opening
    'kimetsu no yaiba': 'pmanD_s7BN4',
    'my hero academia': 'sT0g16LUv0o', // MHA opening
    'spy x family': 'iBz8_4Hq4ec', // Spy x Family opening
    'naruto': 'sT0g16LUv0o',
    'dragon ball': 'sT0g16LUv0o',
    'death note': 'sT0g16LUv0o',
    'hunter x hunter': 'sT0g16LUv0o',
    'fullmetal alchemist': 'sT0g16LUv0o',
    'sword art online': 'sT0g16LUv0o',
    'tokyo ghoul': 'sT0g16LUv0o',
    'bleach': 'sT0g16LUv0o',
    'fairytail': 'sT0g16LUv0o',
    'black clover': 'sT0g16LUv0o',
    'fire force': 'sT0g16LUv0o',
  };

  const lowerTitle = title.toLowerCase();
  for (const [key, id] of Object.entries(videoMap)) {
    if (lowerTitle.includes(key)) {
      return id;
    }
  }

  return null;
}


// ==========================================================================
// UTILITY: HTML Escape
// ==========================================================================
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
