export function textareaAutosize() {
  document.addEventListener("DOMContentLoaded", function () {
    const textarea = document.getElementById("notes-field");

    function autoResize() {
      this.style.height = "auto";
      this.style.height = this.scrollHeight + "px";
    }

    autoResize.call(textarea);

    textarea.addEventListener("input", autoResize);
  });
}