# Το Ημερολόγιο της Επετείου μας

Ένα ρομαντικό παιχνίδι γρίφων πλήρους οθόνης, βελτιστοποιημένο για κινητό και έτοιμο για δημοσίευση στο **GitHub Pages**.

## Ανέβασμα στο GitHub & Launch με GitHub Pages

1. Δημιούργησε ένα νέο repository στο GitHub (π.χ. `anniversary-riddles`).
2. Ανέβασε τον κώδικα στο branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<TO-USERNAME>/<TO-REPO>.git
   git push -u origin main
   ```
3. Στο GitHub repository, πήγαινε **Settings → Pages → Build and deployment → Source** και επίλεξε **GitHub Actions**.
4. Με το push, το workflow `.github/workflows/deploy.yml` θα τρέξει αυτόματα και μόλις ολοκληρωθεί θα εμφανιστεί το live link του GitHub Pages!

## Επεξεργασία γρίφων

Όλοι οι γρίφοι και τα κείμενα βρίσκονται στο `src/data/riddles.ts` (`SITE_CONFIG` και `RIDDLES`).

Για τοπική δοκιμή:
```bash
npm install
npm run dev
```
