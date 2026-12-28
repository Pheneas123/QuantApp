# QuantApp

A study app for quantitative finance: the maths, statistics, programming and machine learning behind it, with practice questions, worked problems and a searchable reference.

It runs in your browser, works offline and needs no account.

**[Open QuantApp](https://pheneas123.github.io/QuantApp/)**

## What's inside

| | |
| --- | --- |
| **Quick Practice** | 625 multiple-choice questions, each with an explanation |
| **Guided Problems** | 6 longer problems, split into 23 parts |
| **Written Problems** | 6 open-ended problems with worked solutions |
| **Reference** | 339 entries covering concepts, formulas and code examples |

There are eight subjects: Probability, Statistics, Measure Theory, Stochastic Processes, Stochastic Calculus, Finance, Programming and Machine Learning.

## How it works

- **Practise your way.** Choose a subject, topic, difficulty and session length. Answer everything, only questions you haven't seen, or only the ones you got wrong or weren't sure about.
- **Learn from each answer.** Every Quick Practice question has an explanation, and most link to the Reference. Many also have hints if you get stuck.
- **Work through longer problems.** Guided Problems take you through one part at a time. For Written Problems, write your answer in text, maths or code, then compare it with the worked solution and mark it yourself.
- **Remember what you learn.** Questions come back for review at growing intervals, and sooner if you got them wrong, weren't sure or used a hint. Flag anything you want to return to.
- **See your progress.** History shows your past attempts, and learning objectives show which skills you've practised.

## Install it

QuantApp can be installed like an app, and works offline once it has loaded.

- **iPhone or iPad:** open it in Safari, then choose **Share > Add to Home Screen**.
- **Android or computer:** use the install option in your browser's menu or address bar.

## Your progress

Progress is saved only in the browser you use. It isn't sent anywhere, and it doesn't sync between devices. Clearing your browser data can delete it, so export a backup from **History** now and then. You can import that backup to move to another browser or device.

An unfinished Quick Practice session isn't kept if you close or refresh the page, but the answers you've submitted are. Guided Problems and written drafts can be resumed.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1`–`4` or `A`–`D` | Choose an answer |
| `Enter` | Submit, or go to the next question |
| `N` | Next question or part |
| `U` | Not sure (Quick Practice) |
| `H` | Show a hint |
| `F` | Flag |
| `?` | Help |
| `Esc` | Close a dialog |

## Development

Built with React, TypeScript and Vite. You need Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Before publishing, run the tests and the production build:

```sh
npm test
npm run build
```

Browser checks are the `test:*` scripts in `package.json`. They need Chromium (`npx playwright install chromium`) and should be run one at a time. Every pull request runs the tests and browser checks, and every push to `main` publishes the site.

- [Writing content](docs/CONTENT_AUTHORING.md): how to add and review questions, problems and reference entries.
- [Storage and review schedule](docs/LEARNING_STORAGE.md): how progress is saved and reviews are timed.
