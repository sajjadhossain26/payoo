document.getElementById("add-money-btn").addEventListener("click", function () {
  const bank = getValue("bank-option");
  const bankNumber = getValue("account-number");
  const amount = getValue("add-amount");
  const pin = getValue("add-password");
  const current = getAmountValue("currentamount");

  if (bankNumber.length !== 11) {
    alert("Bank Account Number Must Be 11 Digit");
    return;
  } else if (pin !== "1234") {
    alert("Incorrect Pin!");
    return;
  } else {
    alert(`Money Added from ${bank}`);
    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    addmoney(current, amount);

    newHistory.innerHTML = `
     <div class="transaction-card p-5 m-5 bg-base-100 rounded-xl">
       Money Added from ${bank}
       Account No : ${bankNumber}
       Date: ${new Date()} 
       Amount : ${amount}
     </div>
    `;
    history.append(newHistory);
  }
});
