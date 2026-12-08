# Consultant Management (Workshop 3)

Angular 17 + HttpClient + JSON Server.

## Run
```bash
npm install
npm run api     # JSON Server  -> http://localhost:3000/consultants  (Db/db.json)
npm start       # Angular app  -> http://localhost:4200   (second terminal)
```

## Structure
```
Db/db.json                                  consultants collection
src/app/Consultant/model/consultant.ts
src/app/Consultant/Services/consultant.service.ts   GET / POST / PUT / DELETE
src/app/Consultant/Shared/header | footer
src/app/Consultant/Components/consultant-list       table, search, stat cards, success alert
src/app/Consultant/Components/consultant-form       add / update modal
```
