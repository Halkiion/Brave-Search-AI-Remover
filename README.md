# ⚠️ IMPORTANT
This project is archived and unmaintained, as Brave [finally gave us an official way to turn off AI completely](https://brave.com/blog/search-subdomains/), with the same result as this script. Though, I will be keeping this repository up, as it may still be useful in  certain circumstances (i.e. for a browser that can use userscripts but not support custom search engines)

[Official instructions](https://noai.search.brave.com/default)

If your browser provides a way to add custom search engines, use these strings:
###### Search string URL
```
https://noai.search.brave.com/search?q=%s
```
###### Search suggestion APl
```
https://search.brave.com/api/suggest?q=%s
```

# Brave Search AI Remover
A userscript to remove AI features from Brave Search. Works on desktop browsers and supported browsers on mobile operating systems.

# Why does this exist?
As the name suggests, the purpose of this script is to remove AI features from [Brave's search engine](https://search.brave.com/), it does so by adding a CSS stylesheet to hide AI elements as well as adding a cookie on page load for disabling the AI summaries feature. This could be done with a set of uBlock filters but it would be inadequate for disabling the AI summaries as it would only hide them. Massive amounts of energy is wasted on unwanted generative AI features every day and this problem cannot be solved through cosmetic tweaks; filters alone arguably makes this issue even worse as energy is being used with no trade off for the user.

This userscript makes it so these AI features will stay off when cookies are cleared or in Incognito/InPrivate sessions. As a downside, it means running your userscript manager in these sessions which can have negative implications for privacy and security.
# Installation
This userscript can be installed [here](https://github.com/Halkiion/Brave-Search-AI-Remover/raw/refs/heads/main/main.user.js)

***
AI was not used in the development of this project.
