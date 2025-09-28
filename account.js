function withdraw() {
  const loggedUser = JSON.parse(localStorage.getItem("currentUser"));
  const withAmt = parseFloat(document.getElementById("withAmt").value) || 0;
  loggedUser.balance -= withAmt;
  updateUser(loggedUser);
  document.getElementById("balance").value = loggedUser.balance;
  alert("Amount withdrawed Successfully");
}
function deposit() {
  const loggedUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!loggedUser) {
    alert("user not logged in");
    return;
  }
  const depAmt = parseFloat(document.getElementById("depAmt").value) || 0;
  loggedUser.balance += depAmt;
  updateUser(loggedUser);
  document.getElementById("balance").value = loggedUser.balance;
  alert("Amount deposited Successfully");
}
function updateUser(curr_user) {
  const UsersList = JSON.parse(localStorage.getItem("Users"));
  const UserIndex = UsersList.findIndex(
    (i) => i.username == curr_user.username
  );
  if (UserIndex != -1) {
    UsersList[UserIndex] = curr_user;
    localStorage.setItem("Users", JSON.stringify(UsersList));
    localStorage.setItem("currentUser", JSON.stringify(curr_user));
  } else {
    alert("User not Found");
  }
}
let isDeposit = false;
let isWithdraw = false;
function form_toggle() {
  if (isDeposit) {
    document.getElementById("heading").textContent = "Deposit";
    const depositDiv = document.getElementById("prompt");
    depositDiv.innerHTML = `<div class="d-flex justify-content-end flex-column  ms-5   mt-2">
                            <input type="number" class="form-control" id="depAmt" placeholder='Enter Amount to Deposit' />
                            <button class="btn bttn" onclick="deposit()">Deposit</button>
                            </div>`;
    isDeposit = false;
  } else {
    document.getElementById("heading").textContent = "Withdraw";
    const depositDiv = document.getElementById("prompt");
    depositDiv.innerHTML = `<div class="d-flex justify-content-end flex-column  ms-5  mt-2">
                            <input type="number" id="withAmt" class=form-control placeholder='Enter Amount to Withdraw' />
                            <button class="btn bttn " onclick="withdraw()">Withdraw</button>
                            </div>`;
    isWithdraw = false;
  }
}
function callDeposit() {
  isDeposit = true;
  form_toggle();
}
function callWithdraw() {
  isWithdraw = true;
  form_toggle();
}
const loggedUser = JSON.parse(localStorage.getItem("currentUser"));
document.getElementById("balance").value = loggedUser.balance;
function logout() {
  localStorage.removeItem("currentUser");
  window.location = "index.html";
}
