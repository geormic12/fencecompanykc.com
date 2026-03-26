// ============================================
// FENCE COMPANY KC — INSTANT QUOTE CALCULATOR
// ============================================

// State
let selectedType = null;
let selectedTypeName = '';
let basePrice = 0;
let selectedHeight = 6;
let selectedGates = 1;

// Pricing multipliers
const heightMultipliers = { 4: 0.75, 6: 1.0, 8: 1.35 };
const gateCost = { single: 350, range: 100 }; // $350 avg per gate, +/- $100

// ---- STEP NAVIGATION ----

function goToStep(step) {
  document.querySelectorAll('.quote-step').forEach(el => el.classList.add('hidden'));
  document.getElementById('step-' + step).classList.remove('hidden');

  // Update step dots
  for (let i = 1; i <= 3; i++) {
    const dot = document.getElementById('step-dot-' + i);
    if (i <= step) {
      dot.className = 'w-10 h-10 rounded-full bg-gold-500 text-navy-700 font-bold flex items-center justify-center text-sm';
    } else {
      dot.className = 'w-10 h-10 rounded-full bg-gray-200 text-gray-500 font-bold flex items-center justify-center text-sm';
    }
  }

  // Update step bars
  const bar1 = document.getElementById('step-bar-1');
  const bar2 = document.getElementById('step-bar-2');
  bar1.className = step >= 2 ? 'w-16 h-1 bg-gold-500 rounded step-bar-filled' : 'w-16 h-1 bg-gray-200 rounded';
  bar2.className = step >= 3 ? 'w-16 h-1 bg-gold-500 rounded step-bar-filled' : 'w-16 h-1 bg-gray-200 rounded';

  // If going to step 3, calculate and show results
  if (step === 3) {
    showResults();
  }

  // Scroll to quote section
  document.getElementById('quote').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---- STEP 1: FENCE TYPE ----

function selectFenceType(type, name, price) {
  selectedType = type;
  selectedTypeName = name;
  basePrice = price;

  // Update button states
  document.querySelectorAll('.fence-type-btn').forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // Move to step 2 after brief delay
  setTimeout(() => goToStep(2), 300);
}

// ---- STEP 2: DETAILS ----

function selectHeight(height) {
  selectedHeight = height;
  document.querySelectorAll('.height-btn').forEach(btn => {
    btn.className = 'height-btn border-2 border-gray-200 rounded-xl py-3 font-semibold hover:border-gold-500 transition';
  });
  event.currentTarget.className = 'height-btn border-2 border-gold-500 bg-gold-50 rounded-xl py-3 font-semibold text-navy-700 active';
  calculateEstimate();
}

function selectGates(gates) {
  selectedGates = gates;
  document.querySelectorAll('.gate-btn').forEach(btn => {
    btn.className = 'gate-btn border-2 border-gray-200 rounded-xl py-3 font-semibold hover:border-gold-500 transition';
  });
  event.currentTarget.className = 'gate-btn border-2 border-gold-500 bg-gold-50 rounded-xl py-3 font-semibold text-navy-700 active';
  calculateEstimate();
}

function calculateEstimate() {
  const feet = parseInt(document.getElementById('linear-feet').value) || 0;
  const nextBtn = document.getElementById('step2-next');

  if (feet >= 10) {
    nextBtn.disabled = false;
    nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  } else {
    nextBtn.disabled = true;
    nextBtn.classList.add('opacity-50', 'cursor-not-allowed');
  }
}

// ---- STEP 3: RESULTS ----

function showResults() {
  const feet = parseInt(document.getElementById('linear-feet').value) || 150;
  const heightMult = heightMultipliers[selectedHeight] || 1.0;

  // Calculate price range (low = base, high = base * 1.2)
  const pricePerFtLow = basePrice * heightMult;
  const pricePerFtHigh = pricePerFtLow * 1.2;

  const fenceCostLow = Math.round(feet * pricePerFtLow);
  const fenceCostHigh = Math.round(feet * pricePerFtHigh);

  const gatesCostLow = selectedGates * (gateCost.single - gateCost.range);
  const gatesCostHigh = selectedGates * (gateCost.single + gateCost.range);

  const totalLow = fenceCostLow + gatesCostLow;
  const totalHigh = fenceCostHigh + gatesCostHigh;

  // Materials ~60% of fence cost, labor ~40%
  const materialsLow = Math.round(fenceCostLow * 0.6);
  const materialsHigh = Math.round(fenceCostHigh * 0.6);
  const laborLow = Math.round(fenceCostLow * 0.4);
  const laborHigh = Math.round(fenceCostHigh * 0.4);

  // Update display
  document.getElementById('result-type').textContent = selectedTypeName + ' Fence';
  document.getElementById('result-details').textContent =
    feet + ' linear feet \u00B7 ' + selectedHeight + 'ft tall \u00B7 ' + selectedGates + ' gate' + (selectedGates !== 1 ? 's' : '');
  document.getElementById('result-price').textContent = formatCurrency(totalLow) + ' \u2013 ' + formatCurrency(totalHigh);
  document.getElementById('result-materials').textContent = formatCurrency(materialsLow) + ' \u2013 ' + formatCurrency(materialsHigh);
  document.getElementById('result-labor').textContent = formatCurrency(laborLow) + ' \u2013 ' + formatCurrency(laborHigh);
  document.getElementById('result-gates').textContent =
    selectedGates === 0 ? 'None' : formatCurrency(gatesCostLow) + ' \u2013 ' + formatCurrency(gatesCostHigh);
}

function formatCurrency(amount) {
  return '$' + amount.toLocaleString('en-US');
}

// ---- MOBILE MENU ----

document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('hidden');
  });
});

// ---- NAVBAR SCROLL EFFECT ----

window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('navbar-scrolled');
  } else {
    navbar.classList.remove('navbar-scrolled');
  }
});

// ---- CONTACT FORM ----

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '\u2705 Request Sent! We\'ll be in touch soon.';
  btn.disabled = true;
  btn.classList.add('bg-green-600', 'hover:bg-green-600');
  btn.classList.remove('bg-gold-500', 'hover:bg-gold-600');

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    btn.classList.remove('bg-green-600', 'hover:bg-green-600');
    btn.classList.add('bg-gold-500', 'hover:bg-gold-600');
    this.reset();
  }, 4000);
});
