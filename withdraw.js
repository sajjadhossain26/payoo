document.getElementById("withdraw").addEventListener("click", function () {
  const getAgentNumber = getValue("number");
  const getAmount = getValue("amount");
  const getPin = getValue("password");
  const getCurrentAmount = getAmountValue("currentamount");

  if (getAgentNumber.length != 11) {
    alert("Invalid agent number!");
    return;
  } else if (getPin !== "1234") {
    alert("Wrong Pin!");
    return;
  } else {
    cashout(getCurrentAmount, getAmount);
    const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");

    newHistory.innerHTML = `
     <div class="transaction-card p-5 m-5 bg-base-100 rounded-xl">
       Cashout ${getAmount}
       Agent No : ${getAgentNumber}
       Date: ${new Date()} 
     </div>
    `;
    history.append(newHistory);
  }
});
