# Bloonym

Une plateforme confidentielle dédiée à la santé sexuelle des jeunes, offrant des informations fiables, des consultations avec des experts, et une boutique discrète.
lien demo: https://bloonymapp.netlify.app/

## À propos

Bloonym est une application web moderne qui permet aux utilisateurs d'accéder de manière anonyme et confidentielle à :
- Des articles d'information sur la santé sexuelle
- Des consultations privées avec des experts
- Une boutique pour commander des produits de santé sexuelle
- Un système de retrait discret via des distributeurs automatiques

## Fonctionnalités

### 🔒 Connexion Anonyme
- Utilisation de pseudonymes pour préserver l'anonymat
- Aucune donnée personnelle requise
- Protection de la confidentialité des utilisateurs

### 📚 Information
- Articles sur la contraception, les IST, les relations
- Système de favoris pour sauvegarder les articles
- Filtrage par catégories
- Recherche par mots-clés

### 💬 Experts
- Chat en direct avec des professionnels de santé
- Spécialistes en sexologie, gynécologie, santé mentale
- Consultations privées disponibles
- Filtrage par domaine de spécialité

### 🛍️ Boutique
- Commande de produits (préservatifs, tests, lubrifiants)
- Sélection de marques et types pour certains produits
- Système de panier intuitif
- Génération de codes de retrait uniques
- Retrait discret dans des distributeurs automatiques

### 🎨 Publicités
- Espace publicitaire pour partenaires (ex: Durex, Trojan)
- Mise en avant d'experts privés
- Design attractif avec images

## Technologies Utilisées

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Database**: Supabase (configuré, prêt à l'emploi)
- **Storage**: LocalStorage (pour les données temporaires)

## Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. Cloner le repository
```bash
git clone https://github.com/ayinin-cherifdine/Bloonym
cd bloonym
```

2. Installer les dépendances
```bash
npm install
```

3. Configurer les variables d'environnement
```bash
# Créer un fichier .env à la racine du projet
cp .env.example .env
```

4. Ajouter vos clés Supabase dans le fichier `.env`
```env
VITE_SUPABASE_URL=votre_url_supabase
VITE_SUPABASE_ANON_KEY=votre_cle_anonyme_supabase
```

5. Lancer le serveur de développement
```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile le projet pour la production
- `npm run preview` - Prévisualise la version de production
- `npm run lint` - Vérifie le code avec ESLint
- `npm run typecheck` - Vérifie les types TypeScript

## Structure du Projet

```
bloonym/
├── src/
│   ├── components/          # Composants React
│   │   ├── Auth.tsx        # Connexion anonyme
│   │   ├── Home.tsx        # Page d'accueil
│   │   ├── Information.tsx # Section articles
│   │   ├── Experts.tsx     # Chat avec experts
│   │   ├── Shop.tsx        # Boutique
│   │   └── Logo.tsx        # Logo du site
│   ├── utils/
│   │   └── storage.ts      # Gestion des données (articles, produits, etc.)
│   ├── App.tsx             # Composant principal
│   ├── main.tsx            # Point d'entrée
│   └── index.css           # Styles globaux
├── public/                  # Assets statiques
├── .env                    # Variables d'environnement (non commité)
├── .gitignore             # Fichiers ignorés par Git
├── package.json           # Dépendances du projet
├── tsconfig.json          # Configuration TypeScript
├── vite.config.ts         # Configuration Vite
└── README.md              # Documentation

```

## Configuration

### Personnalisation des Couleurs
Le thème principal utilise le bleu `#0078B8`. Pour modifier les couleurs :
- Rechercher `#0078B8` dans les fichiers
- Remplacer par votre couleur principale
- La couleur hover est `#005fa3`

### Personnalisation du Logo
Le logo se trouve dans `src/components/Logo.tsx`. Vous pouvez :
- Remplacer l'icône SVG par votre propre logo
- Modifier la taille et le style
- Ajouter votre propre image

### Ajout de Produits
Les produits sont définis dans `src/utils/storage.ts` :
```typescript
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nom du produit',
    category: 'Catégorie',
    price: 9.99,
    description: 'Description',
    stock: 50,
    variants: [...] // Optionnel pour les variantes
  }
]
```

### Ajout d'Articles
Les articles sont dans `src/utils/storage.ts` :
```typescript
export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Titre',
    category: 'Catégorie',
    summary: 'Résumé',
    content: 'Contenu complet'
  }
]
```

## Déploiement

### Build pour Production
```bash
npm run build
```
Les fichiers de production seront dans le dossier `dist/`.

### Déploiement sur Vercel
1. Installer Vercel CLI : `npm i -g vercel`
2. Déployer : `vercel`

### Déploiement sur Netlify
1. Installer Netlify CLI : `npm i -g netlify-cli`
2. Déployer : `netlify deploy`

### Configuration des Variables d'Environnement en Production
N'oubliez pas d'ajouter vos variables d'environnement sur votre plateforme de déploiement :
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Sécurité

⚠️ **Important** :
- Ne jamais commiter le fichier `.env` (déjà dans `.gitignore`)
- Les clés Supabase doivent rester privées
- Utiliser les RLS (Row Level Security) de Supabase pour protéger les données
- Garder le dépôt GitHub privé si le code contient des informations sensibles

## Contribution

Les contributions sont les bienvenues ! Pour contribuer :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## Roadmap

- [ ] Ajouter l'authentification avec Supabase Auth
- [ ] Système de notifications
- [ ] Version mobile (PWA)
- [ ] Historique des commandes
- [ ] Système de paiement en ligne
- [ ] Multilingue (FR/EN)
- [ ] Mode sombre

## Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe via [email]

## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## Auteurs

- Votre Nom - Développeur principal

## Remerciements

- Pexels pour les images
- Supabase pour l'infrastructure backend
- La communauté React et Tailwind CSS

---

Fait avec ❤️ pour la santé et le bien-être des jeunes
