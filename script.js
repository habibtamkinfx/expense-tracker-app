const balanceEl = document.querySelector('.balance');
const incomeEl = document.querySelector('.income-amount');
const expenseEl = document.querySelector('.expnense-amount');
const transactionListEl = document.getElementById('transaction-list');
const transactionFormEl = document.getElementById('transaction-form');
const descriptionEl = document.getElementById('description');
const amountEl = document.getElementById('amount');

let transactionsList = JSON.parse(localStorage.getItem('transactions')) || [];

transactionFormEl.addEventListener('submit', addTransaction);

function addTransaction(e) {
  e.preventDefault();
  const descriptionValue = descriptionEl.value.trim();
  const amountValue = parseFloat(amountEl.value);
  if (descriptionValue === '' || amountValue === 0) {
    alert('Please enter description and amount.');
    return;
  }
  const transaction = {
    id: Date.now(),
    description: descriptionValue,
    amount: amountValue,
  };
  transactionsList.push(transaction);

  localStorage.setItem('transactions', JSON.stringify(transactionsList));
  updateTransactionList();
  updateBalance();
  transactionFormEl.reset();
}

function updateTransactionList() {
  transactionListEl.innerHTML = '';
  const sortedTransactionsList = [...transactionsList].reverse();
  sortedTransactionsList.forEach((item) => {
    const { description, amount, id } = item;
    const list = document.createElement('li');
    list.classList.add('transaction');
    list.classList.add(item.amount > 0 ? 'income' : 'expenses');
    const descriptionSpan = document.createElement('span');
    const amountSpan = document.createElement('span');
    const deleteBtnSpan = document.createElement('span');
    descriptionSpan.innerHTML = item.description;
    list.appendChild(descriptionSpan);
    amountSpan.innerHTML = formatBalance(amount);
    list.appendChild(amountSpan);
    deleteBtnSpan.textContent = 'X';
    deleteBtnSpan.classList.add('delete-btn');
    deleteBtnSpan.addEventListener('click', () => removeTransaction(id));
    amountSpan.appendChild(deleteBtnSpan);
    transactionListEl.appendChild(list);
  });
}

function updateBalance() {
  const balance = transactionsList.reduce((acc, current) => {
    return acc + current.amount;
  }, 0);

  const amounts = transactionsList.map((item) => item.amount);
  const amount = amounts
    .filter((item) => item > 0)
    .reduce((acc, current) => acc + current, 0);
  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, current) => acc + current, 0);
  balanceEl.textContent = formatBalance(balance);
  incomeEl.textContent = formatBalance(amount);
  expenseEl.textContent = formatBalance(expense);
}

function formatBalance(format) {
  const formater = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(format);
  return formater;
}

function removeTransaction(id) {
  transactionsList = transactionsList.filter((item) => item.id !== id);
  updateBalance();
  updateTransactionList();
  localStorage.setItem('transactions', JSON.stringify(transactionsList));
}

updateTransactionList();
updateBalance();
