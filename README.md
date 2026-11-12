# Animated Credit Card — HTML, CSS and JavaScript

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-credit-card/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 14.4-second screen recording.

## Video observations

The video title is **Animated Credit Card Using HTML CSS and JS**. It shows a payment form with a floating dark bank-card preview:
- Card logo `VISA`, chip and masked number.
- Card holder and expiry fields.
- Expiration and CVV inputs.
- A blue Submit button.
- Card details update as the user types.
- Focusing the CVV field flips the card to show its back and signature strip.
- The source preview shows a 3D card with `transform-style: preserve-3d`, a half-second transition and `rotateY(180deg)`.

## CSS behavior visible in the video

```css
.card {
  position: absolute;
  width: 350px;
  height: 200px;
  transform-style: preserve-3d;
  transition: all .5s ease;
}

.card:hover {
  transform: rotateY(180deg);
}

.card-front, .card-back {
  position: absolute;
  backface-visibility: hidden;
}

.card-back {
  transform: rotateY(180deg);
}
```

The video does not show the entire original HTML/CSS/JS source. This project reconstructs the UI and the visible card-flip interaction, with responsive dimensions.

## Features

- Live card holder name preview.
- Live card number formatting (groups of four).
- Live expiry formatting (`MM/YY`).
- CVV input flips the card to its back.
- Front/back 3D flip using CSS transforms.
- Basic client-side demo validation.
- Responsive layout.
- Like, Save and Share demo controls.
- No dependencies or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Test with dummy details

Use fictitious details only, for example:
- Name: Alex Morgan
- Number: 4242 4242 4242 4242
- Expiry: 12/30
- CVV: 123

This is a UI demo only. It does not submit card details to a server or process payments. Do not enter real payment card details.

## Project structure

```text
animated-credit-card/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The visible CSS 3D-flip behavior and form layout were reconstructed from the recording. The complete creator source repository was not shown, so this is a functional recreation rather than a verbatim source extraction.
