const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateMotionPreference()
{
    document.documentElement.toggleAttribute(
        "data-reduced-motion",
        motionPreference.matches
    );
}

updateMotionPreference();
motionPreference.addEventListener("change", updateMotionPreference);

for (const link of document.querySelectorAll("a.card__details"))
{
    const card = link.closest(".card");

    link.addEventListener("click", () =>
    {
        // Не раскрываем карточку повторно под неподвижным указателем.
        card.setAttribute("data-link-opened", "");
        link.blur();
    });

    card.addEventListener("pointerleave", () =>
    {
        card.removeAttribute("data-link-opened");
    });

    card.addEventListener("focusin", () =>
    {
        card.removeAttribute("data-link-opened");
    });
}
