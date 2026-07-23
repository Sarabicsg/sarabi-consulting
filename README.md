# Sarabi Consulting — Site vitrine officiel

Landing page du cabinet **Sarabi Consulting** (sarabi-consulting.com), développée avec Next.js, TypeScript et Tailwind CSS.

> Stratégie. Performance. Impact.

## Lancer le site en local

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev
```

Le site est accessible sur http://localhost:3000.

Pour vérifier la version de production :

```bash
npm run build
npm start
```

## Où déposer les logos et la photo

Placez les fichiers dans le dossier `/public` avec ces noms exacts :

| Fichier | Utilisation |
|---|---|
| `logo-sarabi-bleu.png` | Header (fond clair) |
| `logo-sarabi-blanc.png` | Footer (fond bleu) |
| `symbole-sarabi.png` | Symbole seul, section d'ouverture |
| `photo-nalyssa.jpg` | Photo de la fondatrice (portrait, ratio 4:5 conseillé) |

Tant que ces fichiers sont absents, le site affiche des espaces réservés élégants aux couleurs de la marque. Aucune modification de code n'est nécessaire après le dépôt des fichiers.

## Éléments à remplacer avant publication

Tout est centralisé dans **`lib/config.ts`** :

1. `CALENDLY_URL` — remplacez `https://calendly.com/VOTRE-LIEN` par votre lien Calendly réel.
2. `CONTACT_EMAIL` — remplacez `contact@sarabi-consulting.com` si nécessaire.
3. `SITE_URL` — confirmez l'URL définitive (utilisée pour le SEO et Open Graph).

À compléter également :

4. `app/mentions-legales/page.tsx` — forme juridique, SIREN, adresse du siège (sections marquées « À compléter »).
5. `app/politique-de-confidentialite/page.tsx` — à relire selon vos traitements réels.
6. Les quatre images dans `/public` (voir tableau ci-dessus).

## Créer le dépôt GitHub

```bash
cd sarabi-consulting
git init
git add .
git commit -m "Site vitrine Sarabi Consulting"
```

Puis, sur github.com : **New repository** → nommez-le `sarabi-consulting` (privé conseillé) → ne cochez aucune option d'initialisation, puis :

```bash
git remote add origin https://github.com/VOTRE-COMPTE/sarabi-consulting.git
git branch -M main
git push -u origin main
```

## Déployer sur Vercel

1. Créez un compte sur [vercel.com](https://vercel.com) (connexion avec GitHub conseillée).
2. **Add New → Project** → importez le dépôt `sarabi-consulting`.
3. Vercel détecte automatiquement Next.js : aucune configuration à modifier. Cliquez sur **Deploy**.
4. Une fois le déploiement terminé, ajoutez votre domaine : **Settings → Domains → sarabi-consulting.com**, puis suivez les instructions DNS affichées (chez votre registrar, ajoutez l'enregistrement A ou CNAME indiqué).
5. Chaque `git push` sur `main` redéploiera automatiquement le site.

## Structure du projet

```
sarabi-consulting/
├── app/
│   ├── layout.tsx                        # Métadonnées SEO, Open Graph, police Montserrat
│   ├── page.tsx                          # Landing page (assemblage des sections)
│   ├── globals.css                       # Styles globaux et couleurs de marque
│   ├── icon.svg                          # Favicon (symbole Sarabi)
│   ├── mentions-legales/page.tsx         # Page légale
│   └── politique-de-confidentialite/page.tsx
├── components/
│   ├── Header.tsx                        # Navigation + bouton rendez-vous
│   ├── Hero.tsx                          # Section d'ouverture
│   ├── Expertise.tsx                     # Les trois offres
│   ├── Secteurs.tsx                      # Musique, sport, entertainment
│   ├── Approche.tsx                      # Méthode en quatre étapes
│   ├── APropos.tsx                       # Présentation de la fondatrice
│   ├── PourQui.tsx                       # Talents et structures
│   ├── AppelAction.tsx                   # Bloc final + Calendly
│   ├── Footer.tsx                        # Pied de page
│   ├── LogoSarabi.tsx                    # Logo avec repli typographique
│   ├── SymboleSarabi.tsx                 # Symbole avec repli SVG
│   ├── PortraitFondatrice.tsx            # Photo avec espace réservé élégant
│   └── PageLegale.tsx                    # Gabarit des pages légales
├── lib/
│   └── config.ts                         # ⚠️ Lien Calendly, e-mail, URL du site
└── public/                               # Logos et photo à déposer ici
```
