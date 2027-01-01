// ==UserScript==
// @name         HN Blocklist
// @namespace    https://github.com/morgante/hn_blocklist
// @version      1.0.0
// @description  Hide comments by selected Hacker News users.
// @license      MIT
// @match        https://news.ycombinator.com/*
// @match        http://news.ycombinator.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// ==/UserScript==

(function () {
    'use strict';

    const key = 'hn_banned';
    const comments = [];

    function render(blocked) {
        for (const { username, body, marker, action } of comments) {
            const hidden = blocked.has(username);
            body.hidden = hidden;
            marker.hidden = !hidden;
            action.textContent = hidden ? 'unblock' : 'block';
        }
    }

    for (const item of document.querySelectorAll('.default')) {
        const header = item.querySelector('.comhead');
        const username = header?.querySelector('a[href^="user?id="], a.hnuser')?.textContent.trim();
        const body = item.querySelector('.comment .commtext') || item.querySelector('.comment > span');
        if (!username || !body) continue;

        const marker = document.createElement('span');
        marker.textContent = '[blocked]';
        body.after(marker);

        const action = document.createElement('a');
        action.href = '#';
        action.addEventListener('click', event => {
            event.preventDefault();
            // Read again so edits in other tabs are preserved.
            const blocked = new Set(GM_getValue(key, []));
            if (body.hidden) {
                blocked.delete(username);
            } else {
                blocked.add(username);
            }
            GM_setValue(key, [...blocked]);
            render(blocked);
        });
        header.append(' | ', action);
        comments.push({ username, body, marker, action });
    }

    if (!comments.length) return;
    render(new Set(GM_getValue(key, [])));
    if (typeof GM_addValueChangeListener === 'function') {
        GM_addValueChangeListener(key, (_key, _oldValue, value, remote) => {
            if (remote) render(new Set(value));
        });
    }
})();
