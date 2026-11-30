# Tap Auctions Home

Build the Home screen for Tap Auctions, a mobile penny-auction app for iPhone and Android. 

HEADER

- Show the Tap Auctions wordmark on the left.

- Show the user’s points balance, such as “240 pts,” and a “Get points” button that opens the Points Shop.

- Put a full-width search field below the header. Use “Search gift cards” as the placeholder. Search by brand or auction name.

COUNTDOWNS

- Under 24 hours, use zero-padded HH:MM:SS, including 00:00:42 in the final minute.

- At 24 hours or more, use compact days and hours, such as 2d 4h.

- Use fixed-width digits so the layout stays steady as the clock ticks. Use a muted red accent for the final minute while keeping the label visible.

- Drive the timers and upcoming start labels from auction timestamps. When a live timer reaches zero, show “Ended.”

BOTTOM NAVIGATION

Use four labeled tabs in this order: Home, Browse, My Auctions, Profile. Keep Home selected. Keep the bottom bar visible as the auction grid scrolls and respect device safe areas.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5deb3106-4b23-5878-9802-dadf8b4a710e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
