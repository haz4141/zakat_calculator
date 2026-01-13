// Tab Navigation
document.addEventListener('DOMContentLoaded', () => {
    setupTabs();
});

function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(tab.dataset.tab + '-tab').classList.add('active');
        });
    });
}

// Zakat rate
const ZAKAT_RATE = 0.025; // 2.5%

// Calculate Savings Zakat
function calculateSavingsZakat() {
    const amount = parseFloat(document.getElementById('savingsAmount').value) || 0;
    const nisab = 5000; // Approximate nisab in dollars

    const resultBox = document.getElementById('savingsResult');

    if (amount < nisab) {
        resultBox.innerHTML = `
            <div class="result-label">Your savings are below the Nisab threshold</div>
            <div class="result-amount" style="color: var(--text-secondary);">$0</div>
            <div class="result-note">Nisab: $${nisab.toLocaleString()}. You are not required to pay zakat on these savings.</div>
        `;
    } else {
        const zakat = amount * ZAKAT_RATE;
        resultBox.innerHTML = `
            <div class="result-label">Your Zakat on Savings</div>
            <div class="result-amount">$${zakat.toFixed(2)}</div>
            <div class="result-note">2.5% of $${amount.toLocaleString()} = $${zakat.toFixed(2)}</div>
        `;
    }
    resultBox.classList.add('show');
}

// Calculate Gold Zakat
function calculateGoldZakat() {
    const weight = parseFloat(document.getElementById('goldWeight').value) || 0;
    const price = parseFloat(document.getElementById('goldPrice').value) || 60;
    const nisab = 85; // grams

    const resultBox = document.getElementById('goldResult');

    if (weight < nisab) {
        resultBox.innerHTML = `
            <div class="result-label">Your gold is below the Nisab threshold</div>
            <div class="result-amount" style="color: var(--text-secondary);">$0</div>
            <div class="result-note">Nisab: ${nisab}g. You need at least ${nisab}g of gold to pay zakat.</div>
        `;
    } else {
        const value = weight * price;
        const zakat = value * ZAKAT_RATE;
        resultBox.innerHTML = `
            <div class="result-label">Your Zakat on Gold</div>
            <div class="result-amount">$${zakat.toFixed(2)}</div>
            <div class="result-note">${weight}g × $${price}/g = $${value.toLocaleString()} → 2.5% = $${zakat.toFixed(2)}</div>
        `;
    }
    resultBox.classList.add('show');
}

// Calculate Silver Zakat
function calculateSilverZakat() {
    const weight = parseFloat(document.getElementById('silverWeight').value) || 0;
    const price = parseFloat(document.getElementById('silverPrice').value) || 0.75;
    const nisab = 595; // grams

    const resultBox = document.getElementById('silverResult');

    if (weight < nisab) {
        resultBox.innerHTML = `
            <div class="result-label">Your silver is below the Nisab threshold</div>
            <div class="result-amount" style="color: var(--text-secondary);">$0</div>
            <div class="result-note">Nisab: ${nisab}g. You need at least ${nisab}g of silver to pay zakat.</div>
        `;
    } else {
        const value = weight * price;
        const zakat = value * ZAKAT_RATE;
        resultBox.innerHTML = `
            <div class="result-label">Your Zakat on Silver</div>
            <div class="result-amount">$${zakat.toFixed(2)}</div>
            <div class="result-note">${weight}g × $${price}/g = $${value.toFixed(2)} → 2.5% = $${zakat.toFixed(2)}</div>
        `;
    }
    resultBox.classList.add('show');
}

// Calculate Income Zakat
function calculateIncomeZakat() {
    const gross = parseFloat(document.getElementById('grossIncome').value) || 0;
    const expenses = parseFloat(document.getElementById('expenses').value) || 0;
    const net = gross - expenses;
    const nisab = 5000;

    document.getElementById('netIncome').textContent = '$' + net.toLocaleString();

    const resultBox = document.getElementById('incomeResult');

    if (net < nisab) {
        resultBox.innerHTML = `
            <div class="result-label">Your net income is below the Nisab threshold</div>
            <div class="result-amount" style="color: var(--text-secondary);">$0</div>
            <div class="result-note">Net income: $${net.toLocaleString()}. Nisab: $${nisab.toLocaleString()}.</div>
        `;
    } else {
        const zakat = net * ZAKAT_RATE;
        resultBox.innerHTML = `
            <div class="result-label">Your Zakat on Income</div>
            <div class="result-amount">$${zakat.toFixed(2)}</div>
            <div class="result-note">2.5% of $${net.toLocaleString()} (net income) = $${zakat.toFixed(2)}</div>
        `;
    }
    resultBox.classList.add('show');
}

// Calculate Zakat Fitrah
function calculateFitrah() {
    const members = parseInt(document.getElementById('familyMembers').value) || 1;
    const rate = parseFloat(document.getElementById('fitrahRate').value) || 10;

    const total = members * rate;
    const resultBox = document.getElementById('fitrahResult');

    resultBox.innerHTML = `
        <div class="result-label">Your Zakat Fitrah</div>
        <div class="result-amount">$${total.toFixed(2)}</div>
        <div class="result-note">${members} person(s) × $${rate} = $${total.toFixed(2)}<br>Pay before Eid prayer</div>
    `;
    resultBox.classList.add('show');
}

// Update net income in real-time
document.getElementById('grossIncome')?.addEventListener('input', updateNetIncome);
document.getElementById('expenses')?.addEventListener('input', updateNetIncome);

function updateNetIncome() {
    const gross = parseFloat(document.getElementById('grossIncome').value) || 0;
    const expenses = parseFloat(document.getElementById('expenses').value) || 0;
    document.getElementById('netIncome').textContent = '$' + (gross - expenses).toLocaleString();
}
