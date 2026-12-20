# elmosa-website

Statische website van Elmosa BV, gehost op GitHub Pages.

## Structuur

- `index.html` – Nederlandstalige homepage
- `en/index.html` – Engelstalige homepage
- `privacybeleid/` en `en/privacy-policy/` – privacybeleid NL/EN (zelfde URL's als de vroegere WordPress-site)
- `assets/` – CSS, JavaScript, lettertype (Manrope, zelf gehost) en afbeeldingen
- `404.html` – foutpagina

## Contactformulier

Het formulier stuurt via [Web3Forms](https://web3forms.com) naar het e-mailadres dat aan de sleutel gekoppeld is.
De toegangssleutel staat als verborgen veld `access_key` in beide homepages; die sleutel is publiek bedoeld.
Spambescherming: controle aan de kant van Web3Forms plus een honeypot-veld (`botcheck`).

## Aanpassen

Teksten staan rechtstreeks in de HTML-bestanden. Een wijziging op `main` staat binnen een paar minuten online.

## Anti-spam

Er staan geen `mailto:`-links en geen leesbaar e-mailadres in de HTML. Het adres wordt in de browser opgebouwd uit
`<span class="email" data-u="…" data-d="…">` (zie `assets/js/site.js`).
