# Personal CFO

A phone app (PWA) showing personal bank and card spending by month, category and place.

Live: https://sagarchakraborty-creator.github.io/personal-cfo/

The figures in `data.enc.json` are encrypted (PBKDF2-SHA256 → AES-256-CBC + HMAC-SHA256).
They are built on a PC from bank alert emails and pushed here a few times a day.
The app needs the owner's key to open them; the key is never stored in this repo.
