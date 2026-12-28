const currentYearUrl = new URL("current_year.json", document.currentScript.src);

document.addEventListener("DOMContentLoaded", async function () {
  try {
    const response = await fetch(currentYearUrl);
    if (!response.ok) {
      throw new Error(`Failed to load current_year.json: ${response.status}`);
    }

    const data = await response.json();
    const currentYear = data?.currentYear;
    if (
      typeof currentYear !== "number" ||
      !Number.isInteger(currentYear) ||
      currentYear < 1000 ||
      currentYear > 9999
    ) {
      throw new Error("current_year.json must contain a four-digit integer.");
    }

    const currentYear2 = String(currentYear).slice(-2);
    const copyrightElements = document.querySelectorAll(
      "[data-copyright-year], [data-copyright-endyear], [data-copyright-currentyear]",
    );

    copyrightElements.forEach((element) => {
      const year = element.getAttribute("data-copyright-year");
      const endYear = element.getAttribute("data-copyright-endyear");

      if (element.hasAttribute("data-copyright-currentyear")) {
        element.textContent = currentYear;
      } else if (year && endYear === "currentyear") {
        element.textContent = `${year}–${currentYear}`;
      } else if (year && endYear === "currentyear2") {
        element.textContent = `${year}–${currentYear2}`;
      } else if (year && !endYear) {
        element.textContent = year;
      } else if (year && endYear) {
        element.textContent = `${year}–${endYear}`;
      }
    });
  } catch (error) {
    console.error("Unable to load a valid current year:", error);
  }
});
