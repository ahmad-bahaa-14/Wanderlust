const views = document.querySelectorAll(".view");

function router() {
  const hash = location.hash.replace("#", "") || "dashboard";
  views.forEach(v => v.style.display = "none");
  document.getElementById(hash).style.display = "block";
}

window.addEventListener("hashchange", router);
router();

// LocalStorage Plans
function savePlan(plan) {
  const plans = JSON.parse(localStorage.getItem("plans")) || [];
  plans.push(plan);
  localStorage.setItem("plans", JSON.stringify(plans));
  loadPlans();
}

function loadPlans() {
  const list = document.getElementById("plansList");
  list.innerHTML = "";
  const plans = JSON.parse(localStorage.getItem("plans")) || [];
  plans.forEach((p, i) => {
    const li = document.createElement("li");
    li.innerHTML = `${p} <button onclick="deletePlan(${i})">❌</button>`;
    list.appendChild(li);
  });
}

function deletePlan(index) {
  const plans = JSON.parse(localStorage.getItem("plans"));
  plans.splice(index, 1);
  localStorage.setItem("plans", JSON.stringify(plans));
  loadPlans();
}

loadPlans();

// Currency (Mock)
function convert() {
  const amount = document.getElementById("amount").value;
  document.getElementById("result").innerText =
    amount + " converted ✔️";
}
