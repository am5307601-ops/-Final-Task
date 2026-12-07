alert("اهلا بكم في تقرير منصات التعلم الالكتروني");

let isLightBlueBg = false;

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    if (!isLightBlueBg) {
      document.body.style.backgroundColor = "#dbeafe";
      isLightBlueBg = true;
    } else {
      document.body.style.backgroundColor = "#f4f7fb";
      isLightBlueBg = false;
    }
  });
}
  