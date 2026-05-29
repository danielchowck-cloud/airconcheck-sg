document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = form.querySelector("[data-form-message]");
    const data = new FormData(form);
    const subject = encodeURIComponent("AirconCheck quote request");
    const body = encodeURIComponent(
      [
        "New AirconCheck request",
        "",
        `Name: ${data.get("name") || ""}`,
        `WhatsApp: ${data.get("phone") || ""}`,
        `Area: ${data.get("area") || ""}`,
        `Request type: ${data.get("request") || ""}`,
        "",
        "Problem:",
        data.get("problem") || "",
      ].join("\n"),
    );

    window.location.href = `mailto:danielchowck@gmail.com?subject=${subject}&body=${body}`;

    if (message) {
      message.textContent = "Opening your email app with the request details.";
    }
  });
});
