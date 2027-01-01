# Hacker News Blocklist

Click **block** beside a Hacker News comment to replace that user's comments with
`[blocked]` across the site. Click **unblock** to show them again. Submissions
and replies from other users stay visible.

## Install the userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. [Install HN Blocklist](https://raw.githubusercontent.com/kramerc/hn_blocklist/master/hn-blocklist.user.js) and confirm the installation in your manager.
   For a local checkout, paste the contents of [hn-blocklist.user.js](hn-blocklist.user.js) into a new userscript and save it.
3. Disable the original Chrome extension if installed, then reload Hacker News.

Your userscript manager stores your personal blocklist separately from the
Chrome extension. Existing blocks do not transfer automatically.

## Import and export

On any Hacker News page, open your userscript manager's toolbar menu and
look for the commands under **HN Blocklist**.

- **Export blocklist** downloads `hn-blocklist.json`, a sorted JSON array of
  usernames such as `["alice", "bob"]`.
- **Import blocklist…** opens a dialog on the page. Click the file selector
  and choose a JSON export to add its
  usernames to your current list. Duplicates are ignored, capitalization is
  preserved, and invalid files leave your list unchanged.

If you saved the old Chrome extension's storage as JSON, you can also import
the `hn_banned` object directly or a storage export containing it.

## Screenshot
![Screenshot](images/screenshot.png)

## Acknowledgments

Originally created by Morgante Pell. Ported to a userscript and extended with blocklist import/export using OpenAI GPT-6.3 Astra via Codex.
