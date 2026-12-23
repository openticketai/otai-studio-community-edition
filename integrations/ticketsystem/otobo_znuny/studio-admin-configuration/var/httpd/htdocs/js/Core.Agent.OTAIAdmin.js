(function () {
    function bootEditor() {
        var editor = document.querySelector("otai-ts-agent-editor");
        var raw = document.getElementById("OTAIAgentEditorData");
        if (!editor || !raw) {
            return;
        }
        var data = JSON.parse(raw.textContent || "{}");
        editor.target = data.target || "";
        editor.error = data.error || "";
        editor.preview = data.preview || "";
        editor.draft = data.draft || editor.draft;
        editor.addEventListener("otai-ts-agent", function (event) {
            var form = document.getElementById("OTAIAgentEditorForm");
            if (!form) {
                return;
            }
            form.Subaction.value = event.detail.action;
            form.DraftJSON.value = JSON.stringify(event.detail.draft);
            form.submit();
        });
    }
    function bootTiles() {
        document.querySelectorAll("otai-ts-admin-tile").forEach(function (tile) {
            var raw = document.getElementById(tile.getAttribute("data-tile"));
            if (!raw) {
                return;
            }
            var data = JSON.parse(raw.textContent || "{}");
            tile.label = data.label || "";
            tile.status = data.status || "";
            tile.href = data.href || "";
        });
    }
    function boot() {
        bootEditor();
        bootTiles();
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
})();
