# Pages légales de Farm Connect

Trois pages statiques : assistance, politique de confidentialité, conditions d'utilisation.

**Elles ne s'écrivent pas ici.** Elles sont engendrées depuis l'application, qui reste la seule
source — deux textes séparés dériveraient à la première correction, et c'est toujours la version
web qu'on oublie : celle que lit l'examinateur d'Apple, et l'utilisateur qui vérifie à qui il
confie ses données.

```
cd ../farm_connect
node scripts/generer-site-legal.mjs
```

Le script lit `app/cgu.tsx` et `app/privacy.tsx` et réécrit les trois fichiers ici. Il reste à les
committer.

## Pourquoi un dépôt à part

App Store Connect exige deux adresses web publiques : la politique de confidentialité et le
support. Toutes deux doivent répondre à un visiteur anonyme.

Le dépôt de l'application est privé, et doit le rester : il porte le code, le schéma de la base et
l'identifiant du projet Supabase. On ne rend pas un dépôt public pour héberger trois pages de
texte — d'où celui-ci, qui ne contient rien d'autre.

## Publier

Sur Netlify, deux façons :

- **Glisser-déposer** le dossier sur app.netlify.com/drop. Aucun compte Git, en ligne trente
  secondes plus tard.
- **Relier ce dépôt**, et chaque `git push` redéploie. `netlify.toml` dit déjà tout ce qu'il faut :
  site statique, racine, pas de construction.

Puis le domaine : `farmconnect.fr` est déjà chez OVH pour l'envoi des e-mails. Un enregistrement
CNAME vers le site Netlify, et les adresses deviennent `https://farmconnect.fr/confidentialite`.

Ce n'est pas cosmétique. Les CGU désignent PREST AGRI SERVICES comme éditeur ; une politique de
confidentialité servie depuis un sous-domaine anonyme dit autre chose, et c'est la première chose
que lit qui vérifie à qui il confie ses données.

C'est aussi le préalable aux **liens universels** : tant que l'invitation par e-mail pointe vers
`farmconnect://`, elle ne s'ouvre que si l'application est déjà installée. Une page sur
farmconnect.fr ouvrirait l'application quand elle est là, et proposerait le magasin sinon.

## Dans App Store Connect

| Champ | Valeur |
| --- | --- |
| Privacy Policy URL | `https://farmconnect.fr/confidentialite` |
| Support URL | `https://farmconnect.fr/` |
# farm-connect-legal
