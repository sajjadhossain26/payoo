// get value

function getValue(id) {
  const input = document.getElementById(id);
  const value = input.value;
  return value;
}

// Get Current amount
function getAmountValue(id) {
  const amount = document.getElementById(id);
  const amountValue = amount.innerHTML;
  return amountValue;
}

//Set New balance

function cashout(current, uservalue) {
  const balanceEl = document.getElementById("currentamount");

  const amount = Number(uservalue);
  const currentBal = Number(current);

  // Check if amount is negative or zero
  if (amount <= 0) {
    alert("Amount must be positive!");
    return;
  }

  const newAmount = currentBal - amount;

  // Check insufficient balance
  if (newAmount < 0) {
    alert("Insufficient fund!");
    return;
  }

  balanceEl.innerText = newAmount;
}

//add money
function addmoney(current, uservalue) {
  const balanceEl = document.getElementById("currentamount");

  const amount = Number(uservalue);
  const currentBal = Number(current);
  // Check if amount is negative or zero
  if (amount <= 0) {
    alert("Amount must be positive!");
    return;
  }

  const newAmount = currentBal + amount;
  balanceEl.innerText = newAmount;
  return;
}

// Show Section
function showsection(id) {
  const addmoney = document.getElementById("add-money");
  const cashout = document.getElementById("cashout");
  const historys = document.getElementById("history");

  addmoney.classList.add("hidden");
  cashout.classList.add("hidden");
  historys.classList.add("hidden");

  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}
