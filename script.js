let selectedVP = null;

function selectPackage(vp) {
  selectedVP = vp;
  localStorage.setItem("selectedVP", vp); // save for payment page
  alert(`You selected ${vp} VP`);
}

document.addEventListener("DOMContentLoaded", () => {
  // Payment page logic
  const paymentForm = document.getElementById("paymentForm");
  const vpSummary = document.getElementById("vpSummary");

  if (vpSummary) {
    const vp = localStorage.getItem("selectedVP");
    if (vp) {
      vpSummary.innerHTML = `<p>You selected <strong>${vp} VP</strong></p>`;
    } else {
      vpSummary.innerHTML = `<p style="color:#ff4655;">No VP package selected! Please go back to <a href="topup.html">Top-Up</a>.</p>`;
    }
  }

  if (paymentForm) {
    paymentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const vp = localStorage.getItem("selectedVP");
      if (!vp) {
        alert("Please select a VP package first!");
        return;
      }
      alert(`Payment confirmed for ${vp} VP!`);
      localStorage.removeItem("selectedVP");
    });
  }
});
