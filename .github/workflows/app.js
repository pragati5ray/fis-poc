"use strict";

// This client-side check is for demonstration only; it is not authentication.
const passwordHash = "eab2cc7917618de3d90b31012a26972b7d540199a6e10a5bd313ec1b340a03cd";
const clients = {
  a: {
    name: "Client A",
    records: [
      ["ABC001", "ABC Ltd", "100100", "Cash & Bank", "USD", "Dec-2026", 40000, 10000, 0, 50000],
      ["ABC001", "ABC Ltd", "110200", "Accounts Receivable", "USD", "Dec-2026", 25000, 8000, 3000, 30000],
      ["ABC002", "ABC Services Ltd", "120100", "Prepaid Expenses", "USD", "Dec-2026", 12000, 2000, 1000, 13000],
    ],
  },
  b: {
    name: "Client B",
    records: [
      ["XYZ001", "XYZ Ltd", "100100", "Cash & Bank", "EUR", "Dec-2026", 60000, 15000, 5000, 70000],
      ["XYZ001", "XYZ Ltd", "110200", "Accounts Receivable", "EUR", "Dec-2026", 32000, 6000, 4000, 34000],
      ["XYZ002", "XYZ Trading Ltd", "120100", "Prepaid Expenses", "EUR", "Dec-2026", 9000, 3000, 1000, 11000],
    ],
  },
};

const loginForm = document.querySelector("#login-form");
const loginScreen = document.querySelector("#login-screen");
const workspace = document.querySelector("#workspace");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const loginError = document.querySelector("#login-error");
const togglePassword = document.querySelector("#toggle-password");
const clientSelect = document.querySelector("#client");
const records = document.querySelector("#records");
const numberFormat = new Intl.NumberFormat("en-US");

function renderRecords() {
  const client = clients[clientSelect.value];
  document.querySelector("#client-name").textContent = client.name;
  document.querySelector("#record-count").textContent = `${client.records.length} records`;
  records.replaceChildren();

  for (const record of client.records) {
    const row = document.createElement("tr");
    record.forEach((value, index) => {
      const cell = document.createElement("td");
      cell.textContent = typeof value === "number" ? numberFormat.format(value) : value;
      if (index >= 6) cell.classList.add("numeric");
      if (index === 0) cell.classList.add("entity-id");
      if (index === 9) cell.classList.add("closing-balance");
      row.appendChild(cell);
    });
    records.appendChild(row);
  }
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.textContent = "";
  if (!globalThis.crypto?.subtle) {
    loginError.textContent = "Password verification is unavailable in this browser. Open the utility in a modern browser.";
    return;
  }
  try {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password.value));
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (username.value.trim().toLowerCase() !== "checker" || hash !== passwordHash) {
      loginError.textContent = "Incorrect username or password. Please try again.";
      return;
    }
    password.value = "";
    clientSelect.value = "a";
    renderRecords();
    loginScreen.hidden = true;
    workspace.hidden = false;
    clientSelect.focus();
  } catch (error) {
    console.error("Password verification failed:", error);
    loginError.textContent = "Unable to verify your password. Please try again.";
  }
});

togglePassword.addEventListener("click", () => {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  togglePassword.textContent = show ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", show ? "Hide password" : "Show password");
  togglePassword.setAttribute("aria-pressed", String(show));
});

clientSelect.addEventListener("change", renderRecords);
document.querySelector("#logout").addEventListener("click", () => {
  workspace.hidden = true;
  loginScreen.hidden = false;
  loginForm.reset();
  password.type = "password";
  togglePassword.textContent = "Show";
  togglePassword.setAttribute("aria-label", "Show password");
  togglePassword.setAttribute("aria-pressed", "false");
  loginError.textContent = "";
  username.focus();
});

