# Civic • Probă practică

Citește [fișa de examen](Civic-Fisa-elev.pdf). Ai nevoie de Git, un cont GitHub și Node.js 22 sau 24 cu npm.

1. Creează un fork al proiectului pe GitHub în contul tău.
2. Copiază adresa HTTPS a forkului. Înlocuiește URL_FORK în comanda de mai jos.

```sh
git clone URL_FORK civic
cd civic
git remote -v
git switch -c examen
npm ci
npm run dev
```

Verifică dacă origin indică forkul tău. Deschide adresa afișată de Vite.
În alt terminal, din același director, urmărește modificările cu `git status` și `git diff`.
Folosește `git add` și `git commit` pentru fiecare corecție separat și pentru funcționalitatea nouă. Sunt necesare minimum patru commituri descriptive. Nu este necesar un raport separat.

## Verificare și predare

```sh
npm run build
git status
git log --oneline
git push -u origin examen
```

Verifică pe GitHub că ramura examen conține toate modificările. Predă linkul către ramură, de forma https://github.com/UTILIZATOR/PROIECT/tree/examen.
