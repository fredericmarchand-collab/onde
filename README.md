# ONDES — billetterie fictive

Site pédagogique (Mercatique, Terminale STMG, dossier 5 « Les politiques tarifaires ») pour découvrir le yield management. Salle, artistes, prix et avis sont fictifs.

## Mode classe (vente en direct)

- `prof.html` : écran du professeur, à projeter. Il crée une salle avec un code de 4 lettres et un QR code. Il permet d'ouvrir ou de fermer la vente, de faire avancer le temps (J-60 à J-1) et d'afficher le bilan.
- `deroule.html` : déroulé professeur des deux séances, avec les liens préremplis (`prof.html?cap=30&max=2`).
- `classe.html` : page élève, pour un téléphone ou un PC. L'élève entre son prénom et reçoit un budget maximum tiré au hasard. Il achète 1 ou 2 places au prix du moment.
- Les données sont partagées en temps réel via Firebase Realtime Database (projet `onde-6da86`), configuré dans `classe-core.js`.


## Accueil des activités
`accueil.html` : page d'accueil avec une vignette par activité (billetterie, écran professeur 30 ou 60 places, page élève, déroulé) et un champ pour rejoindre une vente avec le code. Installable comme application (`manifest.webmanifest`, icônes dans `icons/`).
