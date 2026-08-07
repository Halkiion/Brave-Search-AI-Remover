// ==UserScript==
// @name         Brave Search AI Remover
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Removes AI from the Brave Search engine (Works on both desktop and mobile browsers with extension support)
// @author       Halkion
// @match        *://search.brave.com/*
// @icon         https://cdn.search.brave.com/serp/v3/_app/immutable/assets/apple-touch-icon.qCHP7i0S.png
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        .ai-features,
        .ai-features-button-icon,
        .ai-features-mobile,
        .snippet.standalone footer div.spacing,
        .snippet.standalone:has(path[d^="M9.942 3.333c-3.624 0-6.45 2.679-6.45 5.85 0 1.412.553 2.714 1.487 3.734.467.51 1.026 1.385.712 2.378a4 4 0 0 1-.113.314 4 4 0 0 0 1.89-.71.75.75 0 0 1 .627-.11 7 7 0 0 0 1.847.243c3.625 0 6.45-2.679 6.45-5.85s-2.825-5.85-6.45-5.85M"]),
        [id^='submit-llm-wrapper'],
        a[href^="/ask?q="],
        button#submit-llm-button,
        div.ai-digest,
        section section:has(path[d^="M11.352 2.005a2.234 2.234 0 0 0-2.168 1.693l-.49 1.963A4.17 4.17 0 0 1 5.66 8.693l-1.963.491a2.234 2.234 0 0 0 0 4.335l1.963.491a4.17 4.17 0 0 1 3.032 3.032l.491 1.964a2.234 2.234 0 0 0 4.335 0l.491-1.964a4.17 4.17 0 0 1 3.032-3.032l1.964-.49a2.234 2.234 0 0 0 0-4.336l-1.964-.49A4.17 4.17 0 0 1 14.01 5.66l-.49-1.963a2.234 2.234 0 0 0-2.168-1.693m"]) {
            display:none !important;
        }
        button#ai-features-button {
            pointer-events: none;
        }
        body.is-mobile form#searchform {
            border-radius:64px !important;
        }
    `);

    if (document.cookie.includes('summarizer=0')) {
        return;
    }
    document.cookie = "summarizer=0; domain=.search.brave.com; path=/; secure; samesite=lax";
    location.reload();
})();
