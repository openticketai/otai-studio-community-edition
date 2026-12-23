(function () {
    function bind(card) {
        var raw = document.getElementById("OTAIReviewCardData-" + card.getAttribute("attribute"));
        if (!raw) {
            return;
        }
        var data = JSON.parse(raw.textContent || "{}");
        card.label = data.label || "";
        card.current = data.current || "";
        card.predicted = data.predicted || "";
        card.percent = data.percent || "";
        card.canAccept = !!data.canAccept;
        card.options = data.options || [];
        card.selectedId = data.selectedId || "";
        card.addEventListener("otai-ts-review", function (event) {
            var form = document.getElementById("OTAIReviewForm-" + event.detail.attribute);
            if (!form) {
                return;
            }
            form.Decision.value = event.detail.decision;
            form.ValueID.value = event.detail.valueId || "";
            form.submit();
        });
    }
    function boot() {
        document.querySelectorAll("otai-ts-review-card").forEach(bind);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
