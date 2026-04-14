(function () {
    var rootClass = "mediclog-ios-tutorial-safe-area";
    var spacerClass = "mediclog-ios-tutorial-spacer";
    var observer;

    function isVisible(element) {
        if (!element) {
            return false;
        }

        var style = window.getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
            return false;
        }

        var rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    function isTutorialButton(element) {
        if (!isVisible(element)) {
            return false;
        }

        var text = (element.innerText || element.textContent || "").trim().toLowerCase();
        return text === "next" || text === "next >" || text === "next →";
    }

    function visibleNextButton() {
        var selectors = [
            "button",
            "[role='button']",
            "a",
            "input[type='button']",
            "input[type='submit']"
        ];

        for (var i = 0; i < selectors.length; i += 1) {
            var nodes = document.querySelectorAll(selectors[i]);
            for (var j = 0; j < nodes.length; j += 1) {
                if (isTutorialButton(nodes[j])) {
                    return nodes[j];
                }
            }
        }

        return null;
    }

    function ensureSpacer() {
        if (document.querySelector("." + spacerClass)) {
            return;
        }

        var spacer = document.createElement("div");
        spacer.className = spacerClass;
        spacer.setAttribute("aria-hidden", "true");
        (document.body || document.documentElement).appendChild(spacer);
    }

    function updateTutorialSafeArea() {
        var nextButton = visibleNextButton();
        var root = document.documentElement;

        if (nextButton) {
            root.classList.add(rootClass);
            ensureSpacer();
        } else {
            root.classList.remove(rootClass);
            var spacer = document.querySelector("." + spacerClass);
            if (spacer) {
                spacer.remove();
            }
        }
    }

    function startObserver() {
        if (observer) {
            observer.disconnect();
        }

        observer = new MutationObserver(function () {
            window.requestAnimationFrame(updateTutorialSafeArea);
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true
        });
    }

    function initialize() {
        updateTutorialSafeArea();
        startObserver();
        window.addEventListener("resize", updateTutorialSafeArea, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
}());
