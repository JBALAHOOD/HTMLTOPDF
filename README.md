# HTML to PDF Converter

Un convertisseur HTML vers PDF moderne, rapide et gratuit construit avec React et Vite.

## 🚀 Fonctionnalités

- **Conversion instantanée** : Convertissez HTML en PDF en quelques secondes
- **Plusieurs méthodes d'entrée** :
  - Code HTML direct
  - URL de site web
  - Upload de fichiers HTML
- **Options personnalisables** :
  - Formats de page (A4, A3, Letter, Legal)
  - Orientation (Portrait/Paysage)
  - Marges ajustables
- **Interface moderne** : Design responsive avec Tailwind CSS
- **Aucune inscription requise** : Utilisez immédiatement sans compte
- **Gratuit et sécurisé** : Aucune donnée stockée, traitement local

## 🛠️ Technologies Utilisées

- **React 18** - Interface utilisateur moderne
- **Vite** - Outil de build rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **Lucide React** - Icônes modernes
- **ESLint** - Qualité du code

## 📦 Installation

1. Clonez le repository :
```bash
git clone https://github.com/votre-username/htmltopdf.git
cd htmltopdf
```

2. Installez les dépendances :
```bash
npm install
```

3. Lancez le serveur de développement :
```bash
npm run dev
```

4. Ouvrez votre navigateur à `http://localhost:5173`

## 🏗️ Scripts Disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Construit l'application pour la production
- `npm run preview` - Prévisualise la build de production
- `npm run lint` - Vérifie la qualité du code

## 📁 Structure du Projet

```
htmltopdf/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation et menu
│   │   ├── Hero.jsx            # Section d'accueil
│   │   ├── ConversionTool.jsx  # Outil de conversion principal
│   │   ├── Features.jsx        # Présentation des fonctionnalités
│   │   ├── Testimonials.jsx    # Témoignages utilisateurs
│   │   └── Footer.jsx          # Pied de page
│   ├── App.jsx                 # Composant principal
│   ├── main.jsx               # Point d'entrée React
│   └── index.css              # Styles globaux
├── public/                     # Fichiers statiques
├── index.html                 # Template HTML
├── package.json               # Dépendances et scripts
├── vite.config.js            # Configuration Vite
├── tailwind.config.js        # Configuration Tailwind
└── postcss.config.js         # Configuration PostCSS
```

## 🎨 Fonctionnalités de l'Interface

### Navigation
- Menu responsive avec navigation fluide
- Logo et branding cohérents
- Menu mobile avec animation

### Outil de Conversion
- Interface à onglets pour différentes méthodes d'entrée
- Prévisualisation en temps réel
- Options de personnalisation avancées
- Feedback utilisateur avec animations

### Design Responsive
- Optimisé pour tous les appareils
- Animations fluides et modernes
- Palette de couleurs cohérente
- Typographie lisible

## 🚀 Déploiement

Pour déployer l'application :

1. Construisez l'application :
```bash
npm run build
```

2. Le dossier `dist` contient les fichiers prêts pour la production

3. Déployez sur votre plateforme préférée (Vercel, Netlify, etc.)

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- [React](https://reactjs.org/) pour le framework
- [Vite](https://vitejs.dev/) pour l'outil de build
- [Tailwind CSS](https://tailwindcss.com/) pour le styling
- [Lucide](https://lucide.dev/) pour les icônes

---

**Développé avec ❤️ pour la communauté des développeurs**