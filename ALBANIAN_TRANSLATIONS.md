# Albanian Translations Summary

This document summarizes all the English to Albanian translations made across the application.

## Overview
All user-facing strings in the DOM have been translated to Albanian, **except** for pages that have an English/Albanian toggle feature (like the disclaimer page).

## Files Modified

### 1. Main Protected Page (`app/(protected)/page.tsx`)
- **"Site Blocked?"** → **"Faqja e Bllokuar?"**
- **"Access guide if site is blocked"** → **"Udhëzues për hyrje nëse faqja është e bllokuar"**
- **"Day"** → **"Dita"**

### 2. VideoPlayer Component (`components/VideoPlayer.tsx`)
- **"Continue Watching"** → **"Vazhdo të Shikosh"**
- **"Watch a short ad to continue enjoying the live stream"** → **"Shiko një reklamë të shkurtër për të vazhduar të shijosh transmetimin live"**
- **"Watch Ad to Continue"** → **"Shiko Reklamën për të Vazhduar"**
- **"Close"** → **"Mbyll"**

### 3. Voting Component (`components/Voting.tsx`)

#### Vote Type Labels:
- **"Like"** → **"Pëlqej"**
- **"Flower"** → **"Lule"**
- **"Heart"** → **"Zemër"**
- **"Dislike"** → **"Nuk Pëlqej"**

#### Main Section:
- **"Vote for Contestants"** → **"Voto për Konkurrentët"**
- **"Show your support for your favorite contestants! You can vote once every 10 minutes"** → **"Trego mbështetjen tënde për konkurrentët e preferuar! Mund të votosh një herë çdo 10 minuta"**
- **"Search contestants..."** → **"Kërko konkurrentë..."**
- **"No contestants found with this name"** → **"Nuk u gjetën konkurrentë me këtë emër"**
- **"No contestants available"** → **"Nuk ka konkurrentë të disponueshëm"**
- **"total votes"** → **"vota totale"**

#### Comments Section:
- **"Comments"** → **"Komente"**
- **"Write a comment..."** → **"Shkruaj një koment..."**
- **"Loading comments..."** → **"Duke ngarkuar komentet..."**
- **"Previous"** → **"Mëparshme"**
- **"Next"** → **"Tjetër"**
- **"Page X of Y"** → **"Faqja X nga Y"**
- **"comments"** → **"komente"**
- **"Be the first to comment!"** → **"Bëhu i pari që komenton!"**
- **"Sign in to comment"** → **"Kyçu për të komentuar"**

#### Alert Messages:
- **"Please sign in to vote"** → **"Ju lutem kyçuni për të votuar"**
- **"Vote failed"** → **"Votimi dështoi"**
- **"An error occurred while voting"** → **"Ndëodhi një gabim gjatë votimit"**
- **"Please upload images only"** → **"Ju lutem ngarkoni vetëm imazhe"**
- **"Image cannot be larger than 5MB"** → **"Imazhi nuk mund të jetë më i madh se 5MB"**
- **"Image upload failed"** → **"Ngarkimi i imazhit dështoi"**
- **"Please sign in to comment"** → **"Ju lutem kyçuni për të komentuar"**
- **"Comment failed"** → **"Komentimi dështoi"**
- **"An error occurred while commenting"** → **"Ndëodhi një gabim gjatë komentimit"**

#### Support Section:
- **"Like the platform? Support development!"** → **"Të pëlqen platforma? Mbështet zhvillimin!"**

### 4. Chat Component (`components/Chat.tsx`)

#### Profile Upload Modal:
- **"Change Profile Picture"** → **"Ndrysho Foton e Profilit"**
- **"Uploading..."** → **"Duke ngarkuar..."**
- **"Choose Image"** → **"Zgjidh Imazh"**
- **"Color"** → **"Ngjyra"**
- **"Choose custom color"** → **"Zgjidh ngjyrë të personalizuar"**

#### Chat Interface:
- **"Write a message... (use @ to mention)"** → **"Shkruaj një mesazh... (përdor @ për të përmendur)"**
- **"Sign in to chat"** → **"Kyçu për të biseduar"**
- **"Sign in"** → **"Kyçu"**

#### Tooltips and Aria Labels:
- **"Change profile picture"** → **"Ndrysho foton e profilit"**
- **"Close chat"** → **"Mbyll bisedën"**
- **"Open chat"** → **"Hap bisedën"**
- **"Scroll to bottom"** → **"Shko në fund"**
- **"Click to change profile picture"** → **"Kliko për të ndryshuar foton e profilit"**
- **"Click to view profile"** → **"Kliko për të parë profilin"**

### 5. DonateButton Component (`components/DonateButton.tsx`)
- **"Support ❤️"** → **"Mbështet ❤️"**

### 6. PWAPrompt Component (`components/PWAPrompt.tsx`)

#### iOS Instructions:
- **"Install on iPhone"** → **"Instalo në iPhone"**
- **"Tap the Share button (⌄ or ⤴︎) and select 'Add to Home Screen'."** → **"Prek butonin Share (⌄ ose ⇤︎) dhe zgjidh 'Shto në Ekranin Kryesor'."**

#### Android Instructions:
- **"Install on Android"** → **"Instalo në Android"**
- **"Tap the browser menu (⋮) or Share and choose 'Add to Home screen'."** → **"Prek menynë e shfletuesit (⋮) ose Share dhe zgjidh 'Shto në ekranin kryesor'."**
- **"Install"** → **"Instalo"**

#### Generic Instructions:
- **"Add to Home Screen"** → **"Shto në Ekranin Kryesor"**
- **"Use your browser's menu and tap 'Add to Home screen' to save the app."** → **"Përdor menynë e shfletuesit tënd dhe prek 'Shto në ekranin kryesor' për të ruajtur aplikacionin."**

#### Action Buttons:
- **"Don't show again"** → **"Mos e shfaq përsëri"**
- **"Dismiss"** → **"Mbyll"**

### 7. ChatToggleButton Component (`components/ChatToggleButton.tsx`)
- **"Open chat"** (aria-label) → **"Hap bisedën"**

### 8. ChatWithToggle Component (`components/ChatWithToggle.tsx`)
- **"Open chat"** (aria-label) → **"Hap bisedën"**

## Pages NOT Translated

The following pages have **NOT** been translated because they already have an English/Albanian toggle feature:

1. **Disclaimer Page** (`app/disclaimer/page.tsx`) - Has language toggle between English and Albanian
2. **Privacy Policy Page** (if exists) - Likely has similar toggle
3. **Admin Pages** - Administrative interface, typically kept in English

## Notes

- All translations maintain the same tone and formality as the original English text
- Technical terms like "BBVK" (BigBrother VIP Kosova) are kept as-is
- Emojis and special characters are preserved
- The translations are in standard Albanian (Shqip)
- Alert messages and error messages are all translated for consistency
- Aria-labels and tooltips are translated for accessibility

## Testing Recommendations

1. Test all voting functionality with Albanian messages
2. Verify comment submission with Albanian placeholders
3. Check PWA installation prompts on both iOS and Android
4. Verify chat functionality with Albanian interface
5. Test all error messages and alerts
6. Ensure tooltips display correctly in Albanian
