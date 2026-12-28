# Carte RP – Project Wasteland 2302 : guide d'hébergement GitHub Pages

Contenu du dossier : `index.html` (la carte), `data.json` (les lieux, zones, réglages), `emblems.json` (les emblèmes par défaut), `journal.json` (l’historique des modifications), `images/` (images ajoutées depuis le mode édition).

## 1. Mettre le site en ligne (gratuit)
1. Sur github.com, créez un dépôt **public** (par exemple `carte-wasteland`). GitHub Pages gratuit exige un dépôt public : la carte et ses données seront lisibles par toute personne ayant l'adresse.
2. Dans le dépôt : « Add file » puis « Upload files ». Glissez `index.html`, `data.json`, `emblems.json`, `journal.json` et le dossier `images`, puis « Commit changes ».
3. « Settings » puis « Pages » : source « Deploy from a branch », branche `main`, dossier `/ (root)`, « Save ».
4. Après 1 à 2 minutes, la carte est disponible sur `https://VOTRE-PSEUDO.github.io/carte-wasteland/`.

## 2. Autoriser les modifications (jeton GitHub)
1. GitHub : « Settings » (votre compte) puis « Developer settings » puis « Personal access tokens » puis « Fine-grained tokens » puis « Generate new token ».
2. « Repository access » : **Only select repositories** et choisissez le dépôt de la carte. « Permissions » puis « Repository permissions » : **Contents = Read and write**. Choisissez une durée, puis générez et copiez le jeton (il commence par `github_pat_`).
3. Sur la carte : « Modifier la carte », renseignez compte, dépôt, branche (`main`) et jeton, puis « Se connecter ». Le jeton reste uniquement dans votre navigateur. Ne le partagez jamais.
4. « Mode édition », modifiez, puis **Enregistrer** : la page met à jour `data.json` dans le dépôt, et envoie les images dans `images/`. Les joueurs voient les changements après 1 à 10 minutes (Ctrl+F5 si besoin).

## 3. Imagerie satellite (clé Esri recommandée)
1. Créez un compte développeur gratuit Esri (ArcGIS Location Platform) et une **clé API** autorisant les services de fonds de carte. Restreignez-la à `https://VOTRE-PSEUDO.github.io`.
2. Mode édition, « Réglages » : collez la clé, « Appliquer », puis « Enregistrer ».
3. Si l'imagerie ne s'affiche pas avec la clé, retirez-la : la carte utilise alors l'accès public d'Esri. Conditions d'usage à vérifier chez Esri (non commercial, attribution affichée).

## 4. Fonctions utiles
- **Partager** : copie un lien en lecture seule (`#obs`), sans aucun outil d'édition.
- **Importer KML** : lisez un vrai fichier KML (pas le lien de téléchargement Google), puis « Fusionner » ou « Remplacer ». Les miniatures, images, pictogrammes et statuts majeurs sont conservés. Annulable, puis Enregistrer.
- **Sauvegarde** : télécharge `data.json`.
- **Cartes de ville** : jusqu'à 3 images par lieu, vues une par une.
- **Pictogrammes** : 63 icônes Fallout 4 incluses ; importez les vôtres (SVG simple ou PNG) depuis la fiche d'un lieu.

## 5. Dépannage
- « Droits insuffisants » : le jeton doit avoir Contents en lecture/écriture sur ce dépôt.
- Modification non visible : attendez quelques minutes et rechargez sans cache.
- Fond de secours affiché : hors ligne ou clé Esri refusée.

Projet de fans non commercial. Fallout et ses pictogrammes © Bethesda. Imagerie et relief © Esri et ses fournisseurs.
