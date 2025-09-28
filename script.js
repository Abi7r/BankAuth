const heading = document.getElementById("form-heading");
const submit_b = document.getElementById("Submit-button");
const toggle_b = document.getElementById("toggle-button");
const btn_p = document.getElementById("btn-p");
let isLogin = true;

function toggleForm() {
  if (isLogin) {
    heading.textContent = "Register";
    btn_p.textContent = "Already have an account?";
    toggle_b.textContent = "Login";
    submit_b.textContent = "Register";
    e_addr.innerHTML = `<input
            type="text"
            placeholder="Enter email"
            class="form-control mt-3 me-2"
            id="email"
          />`;

    isLogin = false;
  } else {
    heading.textContent = "Login";
    btn_p.textContent = "Not Registered yet?";
    toggle_b.textContent = "Create an account";
    submit_b.textContent = "Login";
    e_addr.innerHTML = ``;
    isLogin = true;
  }
  document.getElementById("username").value = "";
  const pass = (document.getElementById("password").value = "");
}

function register() {
  const user = document.getElementById("username");
  const pass = document.getElementById("password");
  const email = document.getElementById("email");

  const userList = JSON.parse(localStorage.getItem("Users")) || [];

  if (
    userList.find((u) => u.username === user.value || u.email === email.value)
  ) {
    alert("User or email Already exists");
    return;
  }
  const newUser = {
    username: user.value,
    password: pass.value,
    email: email.value,
    balance: 0,
  };

  userList.push(newUser);
  localStorage.setItem("Users", JSON.stringify(userList));

  alert("User Registered Successfully");
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const userList = JSON.parse(localStorage.getItem("Users"));
  let authFlag = false;
  const UserObj = userList.find((u) => u.username === user);
  if (UserObj && UserObj.password === pass) {
    console.log("User authenticated");
    localStorage.setItem("currentUser", JSON.stringify(UserObj));
    window.location.href = "account.html";
  } else if (!UserObj) {
    alert("User Not Registered");
  } else {
    alert("wrong password");
  }
}

submit_b.addEventListener("click", () => {
  if (submit_b.textContent == "Login") {
    login();
  } else {
    register();
  }
});
