# Vu, et alors ?

Une petite application web mobile pour déposer ses tracas et recevoir une réponse délicatement détachée.

## Lancer l'application

Depuis ce dossier :

```sh
python3 -m http.server 48735 --bind 127.0.0.1 --directory .
```

Ouvrir ensuite <http://127.0.0.1:48735>. Si le port est déjà utilisé, choisir un autre numéro dans la commande et dans l'adresse. Vérifier que la commande est lancée depuis le dossier du projet. Aucune dépendance ni serveur applicatif n'est nécessaire.

## Sur mobile

Déployer les fichiers sur un hébergement HTTPS, puis ouvrir l'adresse sur le téléphone. Utiliser « Ajouter à l'écran d'accueil » dans le menu du navigateur pour l'installer. Après une première visite, l'application fonctionne aussi hors ligne.

Le texte saisi reste dans la page : il n'est ni envoyé ni enregistré et disparaît à la validation ou au rechargement.

Chaque réponse est choisie au hasard parmi quatre messages, avec son propre GIF. Les GIF sont inclus dans l'application et restent disponibles hors ligne.
