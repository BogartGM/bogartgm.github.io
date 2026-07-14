export function disableAltKeyGlobally() {
  document.addEventListener("keydown", function (e) {
    const isAlt = e.key === "Alt";
    const hasCustomAlt = e.target?.hasAttribute?.("data-allow-alt");
    if (isAlt && !hasCustomAlt) {
      e.preventDefault();
    }
  }, true);
}