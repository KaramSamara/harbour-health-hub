"use strict";
// Form checks for the booking form and the contact form.
// The loop idea from my pseudocode: clear old errors, count new errors, and only continue when errors = 0.
(function () {
  var form = document.querySelector("form[data-validate]");
  if (!form) { return; }
  var isBooking = form.getAttribute("data-validate") === "booking";

  function field(id) { return document.getElementById(id); }
  function wrapOf(el) { return el.closest(".fld") || el.closest(".chkwrap"); }
  function setError(id, message) {
    var el = field(id), w = wrapOf(el);
    w.classList.add("bad"); w.classList.remove("ok");
    var err = w.querySelector(".err"); err.textContent = message;
    el.setAttribute("aria-invalid", "true");
    return 1;
  }
  function setOk(id) {
    var el = field(id), w = wrapOf(el);
    w.classList.remove("bad"); w.classList.add("ok");
    el.removeAttribute("aria-invalid");
  }
  function clearAll() {
    form.querySelectorAll(".fld, .chkwrap").forEach(function (w) { w.classList.remove("bad", "ok"); });
    form.querySelectorAll("[aria-invalid]").forEach(function (e) { e.removeAttribute("aria-invalid"); });
  }
  function todayString(offsetDays) {
    var d = new Date(); d.setDate(d.getDate() + offsetDays);
    var m = ("0" + (d.getMonth() + 1)).slice(-2), day = ("0" + d.getDate()).slice(-2);
    return d.getFullYear() + "-" + m + "-" + day;
  }
  var dateEl = field("date");
  if (dateEl) { dateEl.min = todayString(0); dateEl.max = todayString(90); }

  function validate() {
    var errors = 0;
    clearAll();
    var name = field("name").value.trim();
    if (!/^[A-Za-z][A-Za-z \-']{1,}$/.test(name)) { errors += setError("name", "Please enter your full name (at least 2 letters)."); } else { setOk("name"); }
    var email = field("email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errors += setError("email", "Please enter a valid email address, for example name@example.com."); } else { setOk("email"); }
    if (isBooking) {
      var phone = field("phone").value.trim();
      if (phone !== "") {
        var digits = phone.replace(/[\s+]/g, "");
        if (!/^[0-9]{8,15}$/.test(digits)) { errors += setError("phone", "Please enter a phone number with 8 to 15 digits, or leave it empty."); } else { setOk("phone"); }
      }
      if (field("service").value === "") { errors += setError("service", "Please choose a service."); } else { setOk("service"); }
      var date = field("date").value;
      if (date === "" || date < todayString(0) || date > todayString(90)) { errors += setError("date", "Please choose a date from today onwards."); } else { setOk("date"); }
      var time = field("time").value;
      if (time === "" || time < "08:00" || time > "18:00") { errors += setError("time", "Please choose a time between 08:00 and 18:00."); } else { setOk("time"); }
    } else {
      if (field("message").value.trim().length < 5) { errors += setError("message", "Please write a short message (at least 5 characters)."); } else { setOk("message"); }
    }
    if (!field("consent").checked) { errors += setError("consent", "Please tick the box to agree to the Privacy policy."); }
    return errors;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var errors = validate();
    var thanks = document.getElementById("thanks");
    if (errors > 0) {
      thanks.classList.remove("show");
      var first = form.querySelector(".bad input, .bad select, .bad textarea");
      if (first) { first.focus(); }
      return;
    }
    thanks.classList.add("show");
    thanks.focus();
    var lines = [];
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      if (el.type === "checkbox") { return; }
      lines.push(el.getAttribute("data-label") + ": " + el.value);
    });
    var subject = isBooking ? "Booking request" : "Question from the website";
    // No server or database: the request opens the visitor's email app, addressed to the centre.
    var link = "mailto:hello@harbourhealthhub.example?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    var note = document.getElementById("mailnote");
    if (!note) {
      note = document.createElement("p"); note.id = "mailnote"; note.className = "mailnote";
      thanks.appendChild(note);
    }
    note.innerHTML = "";
    note.appendChild(document.createTextNode("Your email app should open with your details. If it does not, "));
    var a = document.createElement("a"); a.href = link; a.textContent = "click here to send the email";
    note.appendChild(a); note.appendChild(document.createTextNode("."));
    window.location.href = link;
  });
})();
