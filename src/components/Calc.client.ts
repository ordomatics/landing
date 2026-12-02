// Developer's month at the first pace: 20 FCFA an hour always, plus 40 for each hour open.
const HOURS_A_MONTH = 730;
const WEEKS_A_MONTH = HOURS_A_MONTH / 168;

for (const calc of document.querySelectorAll<HTMLElement>("[data-calc]")) {
    const number = new Intl.NumberFormat(calc.dataset.lang === "fr" ? "fr-FR" : "en-US");
    const input = (name: string) => calc.querySelector<HTMLInputElement>(`[data-in="${name}"]`)!;
    const out = (name: string) => calc.querySelector<HTMLElement>(`[data-out="${name}"]`)!;

    const update = () => {
        const hours = Number(input("hours").value);
        const days = Number(input("days").value);
        const month = 20 * HOURS_A_MONTH + 40 * hours * days * WEEKS_A_MONTH;
        out("hours").textContent = String(hours);
        out("days").textContent = String(days);
        out("month").textContent = number.format(Math.round(month / 50) * 50);
        out("day").textContent = number.format(Math.round(month / (HOURS_A_MONTH / 24) / 10) * 10);
    };
    for (const name of ["hours", "days"]) {
        input(name).addEventListener("input", update);
    }
    update();
}
