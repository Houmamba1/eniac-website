# 🌐 ENIAC IT Club - Plateforme Web Officielle

<p align="center">
  <img src="public/images/logo.png" alt="ENIAC Logo" width="140" />
</p>

<p align="center">
  <strong>Club d'Informatique & d'Innovation Technologique</strong><br>
  <em>Innovate • Code • Empower</em>
</p>

---

## 🚀 À Propos du Projet

La plateforme web officielle du **Club ENIAC** est une application web moderne et interactive développée avec **Next.js 15**, **React 19**, **TypeScript** et **Tailwind CSS**. Elle est conçue pour présenter les activités du club, ses membres, ses événements, sa boutique officielle ainsi qu'un module interactif d'évaluation des compétences techniques en **Python** et en **Langage C**.

---

## ✨ Fonctionnalités Clés

- 🧠 **Design Moderne & Épuré** : Interface fluide aux reflets violet néon, typographies modernes et animations interactives.
- 🎯 **Test de Niveau IT Interactif** :
  - `🐍 Python Débutant` : Syntaxe, types de base, mutabilité des listes, fonctions.
  - `⚡ Python Intermédiaire` : List comprehensions, fonctions lambda, POO.
  - `⚙️ Langage C & Systèmes` : Pointeurs, allocation dynamique `malloc()`, gestion de la mémoire.
- 👥 **Bureau Exécutif ENIAC** : Présentation des membres avec leurs rôles respectifs et réseaux sociaux.
- 🛍️ **Boutique Officielle ENIAC (Merch)** :
  - Showcase interactif de la Veste Zip-Up Officielle (250 MAD).
  - Sélection des tailles (`S`, `M`, `L`, `XL`, `XXL`).
  - Commande instantanée via **WhatsApp Direct**.
- ✉️ **Formulaire d'Adhésion en Ligne** : Système de candidature complet avec transmission par email à l'administration du club.
- 📸 **Galerie Photos Défilante** : Immersion dans les ateliers, bootcamps et hackathons organisés par le club.

---

## 🛠️ Stack Technique

- **Framework** : [Next.js 15 (App Router)](https://nextjs.org/)
- **Bibliothèque UI** : [React 19](https://react.dev/)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Icônes** : [Lucide React](https://lucide.dev/)

---

## 📦 Installation & Démarrage Local

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com/Houmamba1/eniac-website.git
   cd eniac-website
   ```

2. **Installer les dépendances :**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement :**
   ```bash
   npm run dev
   ```

4. **Accéder à l'application :**
   Ouvrez votre navigateur à l'adresse [http://localhost:3000](http://localhost:3000) (ou `3001`).

---

## 📁 Structure du Projet

```text
├── app/
│   ├── api/
│   │   └── join/          # API d'adhésion au club
│   ├── globals.css        # Styles globaux & animations
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Page d'accueil & sections
├── components/
│   ├── AssessmentHeroBanner.tsx # Bannière d'introduction au test
│   ├── BoutiqueShowcase.tsx     # Vitrine & commande de la veste
│   ├── EventsShowcase.tsx       # Événements & sessions
│   ├── ExecutiveBoard.tsx       # Bureau exécutif
│   ├── Footer.tsx               # Pied de page
│   ├── JoinModal.tsx            # Modal de candidature
│   ├── MerchHeroBanner.tsx      # Bannière merch
│   ├── Navbar.tsx               # Barre de navigation
│   └── SkillAssessment.tsx      # Module de test Python & C
├── context/
│   └── AppContext.tsx     # Gestion d'état global
└── public/
    └── images/            # Logos, photos & visuels 3D
```

---

## 👨‍💻 Bureau Exécutif ENIAC

- **Meryem Semagazz** — Présidente
- **Sara Adrabzz** — Vice-Présidente
- **El Badra Houmam** — Chef Média & Design
- **Sunduss Dehmani** — Secrétaire Générale
- **Aya Fahim** — Event Manager

---

## 📄 Licence

Ce projet est sous licence [MIT](LICENSE).
Développé avec passion pour la communauté **ENIAC Club**.
