# tidewater-theater

Tidewater Civic Theater is a community playhouse in New Bedford. This repository is the season listing page: a single static `index.html`, no build step, no framework.

Two incidents this season: a hero image shipped at full camera resolution and made the page crawl on a phone, and a patron using a screen reader told the box office the page was unusable because an image had no description. From now on every change runs through Lighthouse before it can reach main: a score gate for performance and accessibility, and a byte budget for every resource type.
