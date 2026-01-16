# IPL Social

## Auteur

- **Nom:** KAJEWSKI
- **Prénom:** Adrian 
- **Email:** adrian.kajewski@student.vinci.be

## URL projet GitHub

(https://github.com/Adikajak/IPL-social.git)


---

## Description/explication du code

Le projet **IPL Social** est une application TypeScript avec **TDD** et l'intégration dans un environnement **DevOps** avec **GitHub Actions**.

Le cœur du projet est une fonction **`isValidEmail`** qui vérifie si une chaîne de caractères est une adresse email valide, selon les règles:  
- Il doit contenir au moins un @
- Il doit contenir au moins un point dans le nom de domaine et pas le dernier caractère
- Il ne peut contenir aucun espace
- Il doit avoir du texte avant et après le @

Tous les comportements sont testés avec **Jest**, permettant de s’assurer que la fonction fonctionne correctement dans différents cas.  


## Commande pour exécuter les tests
Pour lancer les tests unitaires, utilisez la commande suivante dans le terminal :

npm test