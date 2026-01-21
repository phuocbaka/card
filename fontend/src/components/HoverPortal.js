import React from "react";
import { createPortal } from "react-dom";

const portalRoot = (() => {
  let el = document.getElementById("hover-layer");
  if (!el) {
    el = document.createElement("div");
    el.id = "hover-layer";
    document.body.appendChild(el);
  }
  return el;
})();

export default function HoverPortal({ children }) {
  return createPortal(children, portalRoot);
}
