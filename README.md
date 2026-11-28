# Le Comptoir des Mobiles 94 – site ifixparis.com

Site statique (HTML, CSS, JavaScript) publié avec GitHub Pages.

- `index.html` : page d'accueil (réparations, vente, accessoires, rendez-vous, boutique)
- `catalog.js` : listes des modèles (coques, verres trempés), câbles, casques, écouteurs
- `products.json` : téléphones et ordinateurs en vente
- `app.js` : menus, catalogue, formulaires (envoyés par e-mail via FormSubmit)
- `mentions-legales.html` : mentions légales, confidentialité, CGV

## Ajouter un produit en vente
Dans `products.json`, ajoutez par exemple :

```json
[
  {"categorie": "Téléphone", "nom": "iPhone 13 128 Go", "etat": "Reconditionné – Très bon état",
   "stockage": "128 Go", "couleur": "Minuit", "batterie": "89 %", "garantie": "6 mois",
   "prix": 399, "photo": "img/produits/iphone13.jpg", "vendu": false}
]
```
`categorie` vaut `Téléphone` ou `Ordinateur portable`.
