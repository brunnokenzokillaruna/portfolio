# Brunno's portfolio

Hi, I'm Brunno. I used to practice law in Brazil. Now I'm a full stack developer in Canada, and I graduated in Information Technology Programmer-Analyst.

This is the code behind my website: **[portfolio.pineclair.com](https://portfolio.pineclair.com/)**

## What's on the site

A bit about me, the tools I work with, some of my projects and a contact form. You can read it in English, French, Spanish or Portuguese, and it remembers the language you picked for your next visit.

These are the projects you'll find there:

- **[Wealth Wise](https://wealthwise-three.vercel.app/)**: keeps track of expenses, budgets, bills and savings.
- **[CareerTrack Pro](https://careertrackpro.vercel.app/)**: organizes a job search and uses AI to help write the documents.
- **LinguaTalk**: practice speaking English and French through role-play with an AI. I'm still building this one.
- **[Info Stream](https://github.com/Android-Final-Project/android_news_app/)**: an Android news app written in Java.
- **[Grandeur](https://grandeur-roan.vercel.app/)**: a real estate site ([code](https://github.com/brunnokenzokillaruna/grandeur)).
- **[Trivia Quest](https://github.com/brunnokenzokillaruna/TriviaQuizGame)**: a desktop quiz game made with Python and Tkinter.

## How it's built

It's a React app made with Create React App. Bootstrap handles some of the base styles, and the rest is plain CSS. The translations use i18next and all live in [`src/i18n.js`](src/i18n.js). The contact form sends messages through Formspree, so there's no backend to look after.

## Running it on your machine

You'll need Node.js and npm.

```bash
git clone https://github.com/brunnokenzokillaruna/portfolio.git
cd portfolio
npm install
npm start
```

It opens at `http://localhost:3000`. The contact form is live even there, so anything you send from it goes to me. If you're reusing the code, change the Formspree address in [`src/ContactSection.js`](src/ContactSection.js) first.

## Publishing

Merging into `main` doesn't update the site. This does:

```bash
npm run deploy
```

It builds the project and pushes the result to the `gh-pages` branch, which GitHub Pages serves.

## Say hi

If you have a project in mind, or just a question about the code, use the [contact form](https://portfolio.pineclair.com/#contact) or find me on [LinkedIn](https://www.linkedin.com/in/brunnokenzo/).
