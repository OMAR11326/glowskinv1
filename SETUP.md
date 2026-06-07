# GlowSkin — Guide de démarrage

## 1. Installation

```bash
cd glowskin
npm install
```

## 2. Variables d'environnement

Copiez `.env.local.example` en `.env.local` et remplissez les valeurs :

```bash
cp .env.local.example .env.local
```

### Supabase (requis pour les réservations)

1. Créez un projet sur [supabase.com](https://supabase.com)
2. Allez dans **SQL Editor** et exécutez le fichier `supabase/schema.sql`
3. Récupérez votre **Project URL** et **anon key** dans Settings > API
4. Remplissez dans `.env.local` :
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

### WhatsApp

Remplissez votre numéro WhatsApp professionnel :
```
NEXT_PUBLIC_WHATSAPP_NUMBER=+33612345678
```

Le numéro doit inclure l'indicatif pays (ex: +33 pour la France).

## 3. Démarrage

```bash
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000)

## 4. Intégration Instagram

Pour remplacer les images placeholder par vos vraies photos Instagram :

1. Ouvrez `components/Instagram.tsx`
2. Remplacez les `src` dans le tableau `instaPosts` par vos vraies URLs d'images
3. Ou utilisez un service comme [Behold.so](https://behold.so) pour une intégration automatique

## 5. Personnalisation

### Couleurs
Modifiez `tailwind.config.ts` pour ajuster la palette

### Contenu
- **Hero** : `components/Hero.tsx`
- **À propos** : `components/About.tsx`
- **Soins** : `components/Services.tsx` — modifiez le tableau `services`
- **Témoignages** : `components/Testimonials.tsx` — modifiez le tableau `testimonials`
- **Pied de page** : `components/Footer.tsx`

### WhatsApp Message
Le format du message WhatsApp est dans `lib/utils.ts` → `formatWhatsAppMessage()`

## 6. Déploiement (Vercel)

```bash
npm run build  # Vérifier qu'il n'y a pas d'erreurs
```

Déployez sur [Vercel](https://vercel.com) en connectant votre repo GitHub.
N'oubliez pas d'ajouter vos variables d'environnement dans les Settings Vercel.

## Structure du projet

```
glowskin/
├── app/
│   ├── layout.tsx          # Métadonnées SEO, polices, structured data
│   ├── page.tsx            # Page principale
│   ├── globals.css         # Design tokens, animations CSS
│   └── actions/
│       └── booking.ts      # Server Action — Supabase + WhatsApp
├── components/
│   ├── LoadingScreen.tsx   # Écran de chargement luxe
│   ├── Navigation.tsx      # Nav flottante avec section active
│   ├── Hero.tsx            # Hero plein écran avec parallaxe
│   ├── About.tsx           # Histoire de la marque
│   ├── Services.tsx        # 6 cartes de soins
│   ├── BeforeAfter.tsx     # Slider avant/après interactif
│   ├── WhyChooseUs.tsx     # Raisons de choisir GlowSkin
│   ├── Testimonials.tsx    # Carousel de témoignages
│   ├── Booking.tsx         # Formulaire de réservation premium
│   ├── Instagram.tsx       # Galerie Instagram
│   └── Footer.tsx          # Pied de page complet
├── lib/
│   ├── supabase.ts         # Client Supabase
│   └── utils.ts            # Utilitaires (WhatsApp, cn)
├── types/
│   └── index.ts            # Types TypeScript
└── supabase/
    └── schema.sql          # Script SQL pour créer la table bookings
```
