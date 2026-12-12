(() => {
  let preference
  try {
    preference = localStorage.getItem("theme")
  } catch {
    // The browser can disable storage.
  }
  const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  document.documentElement.classList.add(preference === "dark" || preference === "light" ? preference : system)
})()
