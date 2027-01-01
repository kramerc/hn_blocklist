// ==UserScript==
// @name         HN Blocklist
// @namespace    https://github.com/morgante/hn_blocklist
// @version      1.1.1
// @description  Hide comments by selected Hacker News users.
// @license      MIT
// @match        https://news.ycombinator.com/*
// @match        http://news.ycombinator.com/*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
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

    function save(blocked) {
        GM_setValue(key, [...blocked]);
        render(blocked);
    }

    function exportList() {
        const json = JSON.stringify(GM_getValue(key, []).sort(), null, 2);
        const file = new Blob([json], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = 'hn-blocklist.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }

    function parseList(text) {
        const data = JSON.parse(text);
        let names = data;
        if (!Array.isArray(data)) {
            // Chrome storage exports may wrap the username map in hn_banned.
            const records = data?.[key]?.username === key ? data : data?.[key] ?? data;
            if (!records || typeof records !== 'object' || Array.isArray(records)) {
                throw new Error('Expected a blocklist.');
            }
            names = Object.keys(records);
            for (const name of names) {
                const record = records[name];
                if (record?.username !== name || record.blocked !== true) {
                    throw new Error('Invalid Chrome blocklist entry.');
                }
            }
        }
        if (!names.every(name => typeof name === 'string' && /^[a-zA-Z0-9_-]+$/.test(name))) {
            throw new Error('Invalid username.');
        }
        return names;
    }

    function importList() {
        // Firefox doesn't carry user activation from the manager's menu to the page.
        const dialog = document.createElement('dialog');
        dialog.setAttribute('aria-label', 'Import HN blocklist');
        const label = document.createElement('label');
        label.textContent = 'Choose a JSON file to add users to your HN blocklist.';
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json';
        label.append(document.createElement('br'), input);
        const cancel = document.createElement('button');
        cancel.textContent = 'Cancel';
        cancel.addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => dialog.remove());
        dialog.append(label, cancel);

        input.addEventListener('change', async () => {
            const file = input.files[0];
            if (!file) return;
            dialog.close();
            let names;
            try {
                names = parseList(await file.text());
            } catch {
                alert('Could not read a valid HN blocklist JSON file. Your blocklist is unchanged.');
                return;
            }
            const blocked = new Set(GM_getValue(key, []));
            const previous = blocked.size;
            for (const name of names) blocked.add(name);
            save(blocked);
            alert(`Added ${blocked.size - previous} new blocks. Total blocked: ${blocked.size}.`);
        });
        document.body.append(dialog);
        dialog.showModal();
    }

    GM_registerMenuCommand('Import blocklist…', importList);
    GM_registerMenuCommand('Export blocklist', exportList);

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
            save(blocked);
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
