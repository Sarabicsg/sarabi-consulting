# Sarabi Consulting — Site vitrine officiel

Landing page du cabinet **Sarabi Consulting** (sarabi-consulting.com), développée avec Next.js, TypeScript et Tailwind CSS.

> Transformer l'analyse en décisions. Les décisions en résultats.

## Lancer le site en local

Prérequis : Node.js 18 ou plus récent.

```bash
npm install
npm run dev
```

Le site est accessible sur http://localhost:3000.

## Structure de la page

Une seule page, quatre rubriques : **Expertise**, **Méthode**, **À propos**, **Cible**.

## Images

| Fichier | Utilisation |
|---|---|
| `public/nalyssa-portrait.jpg` | Rubrique Expertise |
| `public/nalyssa-apropos.jpg` | Rubrique À propos |
| `public/symbole-sarabi.png` | Filigrane du hero |
| `public/logo-sarabi-bleu.png` | Header, footer, pages légales |
| `public/logo-sarabi-blanc.png` | Version sur fond bleu (réserve) |
| `public/logos/*.png` | Logos du parcours, affichés en blanc monochrome |

Pour remplacer une image, écrasez le fichier en conservant le même nom.

## Paramètres modifiables

Tout est centralisé dans **`lib/config.ts`** : lien Calendly (utilisé par tous les CTA), profil LinkedIn, e-mail de contact, URL du site, implantations et libellés des boutons.

À compléter avant publication :

1. `app/mentions-legales/page.tsx` — forme juridique, SIREN, adresse du siège.
2. `app/politique-de-confidentialite/page.tsx` — à relire selon vos traitements réels.

## Déploiement

Dépôt relié à Vercel : chaque `git push` sur `main` déclenche un nouveau déploiement.

## Composants

```
components/
├── Header.tsx          # Logo, navigation, CTA
├── Hero.tsx            # Promesse centrale
├── Expertise.tsx       # Rubrique 1 (photo + 4 domaines)
├── Methode.tsx         # Rubrique 2 (schéma de parcours en 5 étapes)
├── APropos.tsx         # Rubrique 3 (photo, diplômes, parcours, LinkedIn)
├── Cible.tsx           # Rubrique 4 + CTA final
├── LogoSarabi.tsx      # Logo officiel
├── LogoEntreprise.tsx  # Logos du parcours
├── Footer.tsx
└── PageLegale.tsx      # Gabarit des pages légales
```
