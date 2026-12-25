/* wf-terms: trial request forms cannot submit until the terms box is ticked. */
(function () {
  var isFr = document.documentElement.lang === "fr";
  var MSG = isFr
    ? "Veuillez cocher la case pour confirmer que vous avez lu et acceptez les conditions générales."
    : "Please tick the box to confirm you have read and agree to the Terms and Conditions.";

  function statusEl(form) {
    return form.querySelector(".formStatus") || form.querySelector("#formStatus");
  }

  function show(form, box) {
    box.setAttribute("aria-invalid", "true");
    var err = form.querySelector(".terms-error");
    if (err) {
      err.hidden = false;
      err.textContent = MSG;
    }
    var st = statusEl(form);
    if (st) {
      st.style.color = "#E63329";
      st.textContent = MSG;
    }
  }

  function clear(form, box) {
    box.removeAttribute("aria-invalid");
    var err = form.querySelector(".terms-error");
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    var st = statusEl(form);
    if (st && st.textContent === MSG) {
      st.textContent = "";
    }
  }

  document.querySelectorAll('form[data-goal="Trial request"]').forEach(function (form) {
    var box = form.querySelector('input.terms-agree-box');
    if (!box) return;

    box.addEventListener("change", function () {
      if (box.checked) clear(form, box);
    });
    box.addEventListener("invalid", function () {
      show(form, box);
    });
    form.addEventListener(
      "submit",
      function (e) {
        if (box.checked) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        show(form, box);
        box.focus();
      },
      true
    );
  });
})();
