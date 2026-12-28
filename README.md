# 🌐 ZQZ IA — Site Vitrine Amélioré

Version complète, bilingue (**EN / FR**), rapide et alignée à 100 % sur le **Logo 4 (Cyber Hex Z)** et les **bannières animées GIF**.

## Ce qui a été amélioré vs. l’ancienne version ChatGPT Astra
- **Identité unifiée** : Logo 4 animé (`assets/logo-pulse.gif`), favicon, `og-logo.png` et bannières animées **`ZQZ IA`** (`assets/banner-store.gif`, `assets/banner-showcase.gif`) — plus d’ancien logo ni aucune mention de l’ancien nom.
- **Vraie invitation Discord publique** : `https://discord.gg/a6M8bufSd2` sur tous les CTAs (au lieu de liens `discord.com/channels/...` inaccessibles aux nouveaux visiteurs).
- **Héros vendeur + console de statut** : typography auto-hébergée (`Chakra Petch`, `Golos Text`, `JetBrains Mono`), console de statut transparente et sélecteur d’offres dynamique (`1j $3`, `7j $12`, `30j $30`, `90j $75`, essai 24h `/trial`).
- **Portail & vérification SHA-256** : aperçu du pass `/pass` (exemple synthétique clairement étiqueté), copie en 1 clic du hash SHA-256 et de la commande PowerShell `Get-FileHash`, raccourcis des commandes Discord.
- **Générateur de ticket bilingue EN / FR** + encadré sécurité anti-arnaque + FAQ complète + SEO Open Graph & Twitter Card.

## Prévisualisation locale
Ouvre directement `index.html` dans ton navigateur, ou lance :
```powershell
python -m http.server 8080
```
puis ouvre `http://localhost:8080`.

## Déploiement
Déploie ce dossier tel quel sur **Cloudflare Pages**, **Vercel** ou **Netlify** (100 % statique, aucune base ni build requis).
