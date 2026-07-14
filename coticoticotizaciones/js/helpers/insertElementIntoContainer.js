export function insertElementIntoContainer(element, container) {
  if (element && container) {
    container.appendChild(element);
  } else {
    console.error("Se deben proporcionar tanto el elemento como el contenedor.");
  }
}
