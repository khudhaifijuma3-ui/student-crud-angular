# Student CRUD System — Angular

A simple Student Management CRUD system built with Angular.

## Features
- Create / Insert student
- Read / View students
- Update student
- Delete student
- Search students
- Responsive UI
- LocalStorage persistence

## Run locally

Install Node.js, then inside this project folder:

```bash
npm install
ng serve
```

Open:

http://localhost:4200

## Project structure

```text
src/
  app/
    app.component.ts
    app.component.html
    app.component.css
    student.ts
    student.service.ts
  main.ts
  index.html
  styles.css
```

## Note

This version uses browser LocalStorage as the data store, so it demonstrates the complete CRUD operations without requiring a backend.
