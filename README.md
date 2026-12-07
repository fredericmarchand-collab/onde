# ONDES — billetterie fictive

Site pédagogique (Mercatique, Terminale STMG, dossier 5 « Les politiques tarifaires ») pour découvrir le yield management. Salle, artistes, prix et avis sont fictifs.

## Mode classe (vente en direct)

- `prof.html` : écran du professeur, à projeter. Il crée une salle avec un code de 4 lettres et un QR code. Il permet d'ouvrir ou de fermer la vente, de faire avancer le temps (J-60 à J-1) et d'afficher le bilan.
- `deroule.html` : déroulé professeur des deux séances, avec les liens préremplis (`prof.html?cap=30&max=2`).
- `classe.html` : page élève, pour un téléphone ou un PC. L'élève entre son prénom et reçoit un budget maximum tiré au hasard. Il achète 1 ou 2 places au prix du moment.
- Les données sont partagées en temps réel via Firebase Realtime Database (projet `onde-6da86`), configuré dans `classe-core.js`.

## Food trucks (MSDGN — seuil de rentabilité)

Jeu en équipes sur le seuil de rentabilité, dossier 5 de MSDGN. Même hébergement et même base Firebase que le mode classe d'ONDES, chemin `games/<code>`.

- `foodtruck/prof.html` : écran du professeur (à projeter) : création ou reprise d'une partie, chronomètres, événements, résultats, classements, export CSV.
- `foodtruck/equipe.html` : page de l'équipe (un téléphone par équipe, ouvert seulement pendant la fenêtre de saisie de 2 minutes).
- `foodtruck/ft-model.js` : règles et calculs (fonctions pures). Les règles du marché sont cachées aux élèves.
