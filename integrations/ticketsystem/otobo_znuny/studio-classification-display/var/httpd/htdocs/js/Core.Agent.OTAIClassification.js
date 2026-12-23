(function () {
    function ready(card) {
        var raw = document.getElementById("OTAIClassificationCardData");
        if (!raw) {
            return;
        }
        card.heading = raw.getAttribute("data-heading") || "Ticket Information";
        card.rows = JSON.parse(raw.textContent || "[]");
        card.addEventListener("otai-ts-accept", function (event) {
            var key = event.detail && event.detail.key;
            var form = document.getElementById("OTAIClassificationAccept");
            if (!form || !key) {
                return;
            }
            form.Attribute.value = key;
            form.submit();
        });
    }
    function boot() {
        var card = document.querySelector("otai-ts-classification-card");
        if (card) {
            ready(card);
        }
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
