# Hacker News Blocklist

Click **block** beside a Hacker News comment to replace that user's comments with
`[blocked]` across the site. Click **unblock** to show them again. Submissions
and replies from other users stay visible.

## Install the userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. [Install HN Blocklist](https://raw.githubusercontent.com/morgante/hn_blocklist/master/hn-blocklist.user.js) and confirm the installation in your manager.
   For a local checkout, paste the contents of [hn-blocklist.user.js](hn-blocklist.user.js) into a new userscript and save it.
3. Disable the original Chrome extension if installed, then reload Hacker News.

Your userscript manager stores your personal blocklist separately from the
Chrome extension. Existing blocks do not transfer automatically.

## Screenshot
![Screenshot](images/screenshot.png)
