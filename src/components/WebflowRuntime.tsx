"use client";

import { useEffect } from "react";

const JQUERY_SRC =
  "https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=635708aab1dd169d3b9ed6aa";

export default function WebflowRuntime() {
  useEffect(() => {
    const startWebflow = () => {
      if (document.querySelector("script[data-webflow-runtime]")) return;
      const script = document.createElement("script");
      script.src = "/js/blurrd-studi.js";
      script.async = false;
      script.dataset.webflowRuntime = "true";
      document.body.appendChild(script);
    };

    if ("jQuery" in window) {
      startWebflow();
      return;
    }

    const jquery = document.createElement("script");
    jquery.src = JQUERY_SRC;
    jquery.async = false;
    jquery.onload = startWebflow;
    document.body.appendChild(jquery);
  }, []);

  return null;
}
