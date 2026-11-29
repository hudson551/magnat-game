# Resurs Magnati: guruh simulyatori (veb-sayt)

Telefon va kompyuterdan oddiy havola bilan ochiladi, login kerak emas.
Boshqaruvchi (o'qituvchi) o'yinni boshqaradi, ishtirokchilar jamoalarda o'ynaydi.

## Fayllar
- `server.js` - server (o'yin qoidalari va real vaqt aloqasi)
- `public/index.html`, `public/game.js` - sayt
- `package.json` - Railway uchun

## Railway'ga joylash
1. GitHub'da yangi **Private** repository yarating (masalan `magnat-game`).
2. Zip'ni oching va hamma narsani, **`public` papkasi bilan birga**, repositoryga yuklang
   (Add file -> Upload files, papkani sudrab tashlang). Repository ildizida `server.js`,
   `package.json` va `public/` ko'rinishi kerak.
3. railway.com -> New Project -> Deploy from GitHub repo -> `magnat-game`.
4. Servisni oching -> **Variables** -> `HOST_KEY` = o'zingiz o'ylab topgan maxfiy kalit.
5. **Settings -> Networking -> Generate Domain** ni bosing (sayt uchun havola shu yerda chiqadi).
6. Chiqqan havolani ishtirokchilarga yuboring.

## O'ynash
- Ishtirokchilar havolani ochib, ismini yozadi va korxona tanlaydi (har birida 8 o'rin).
- Jamoa a'zolari "Rahbar qilish" tugmasi bilan rahbar tayinlaydi (✔ belgisi).
- Boshqaruvchi: sahifa pastidagi "Boshqaruvchi kirishi" -> `HOST_KEY` ni kiriting.
  Keyin "O'yinni boshlash", har raunddan keyin "Raundni yakunlash", oxirida
  "Yakuniy tekshiruvni boshlash".

## Eslatmalar
- Ma'lumotlar xotirada saqlanadi: server qayta ishga tushsa, o'yin boshidan boshlanadi.
- Korxona ko'rsatkichlari to'qima; soliq stavkalari soddalashtirilgan (suv 910 so'm/m3,
  mis va oltin 7%, gaz 10%). Soliq kodeksi bilan solishtiring.
