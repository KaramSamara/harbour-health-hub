"use strict";
// Plan selector: suggests a membership plan from two questions
(function () {
  var btn = document.getElementById("plan-btn");
  if (!btn) { return; }
  function value(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  btn.addEventListener("click", function () {
    var classes = value("classes");   // none | upto6 | more6 | group
    var priority = value("priority"); // yes | no
    var out = document.getElementById("plan-result");
    if (classes === "" || priority === "") {
      out.textContent = "Please answer both questions.";
      out.classList.add("show");
      return;
    }
    var plan, reason;
    if (classes === "group") {
      plan = "Custom Plans"; reason = "A group or company plan is arranged with the centre. Please contact us.";
    } else if (classes === "more6" || priority === "yes") {
      plan = "Premium"; reason = "You want many classes or priority booking, and Premium includes both.";
    } else if (classes === "upto6") {
      plan = "Standard"; reason = "You get up to 6 fitness classes a month and standard booking.";
    } else {
      plan = "Pay-As-You-Go"; reason = "You can book single sessions with no long-term commitment.";
    }
    document.querySelectorAll(".plan-card").forEach(function (c) {
      c.classList.toggle("suggested", c.getAttribute("data-plan") === plan);
    });
    out.innerHTML = "";
    var b = document.createElement("strong"); b.textContent = "Suggested plan: " + plan + ". ";
    out.appendChild(b); out.appendChild(document.createTextNode(reason));
    out.classList.add("show");
  });
})();
