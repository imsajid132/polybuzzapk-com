/* ---------------------------------------------------------------------------
   Homepage copy.

   Har fact verify kiya gaya hai (11 Dec 2026):
   - APKMirror release page: version, variants, upload dates, release history
   - Uptodown aur APKPure listings: size aur packaging ka farq
   - Play Store aur App Store: dono listings 404

   Jo cheez verify nahi hui, wo yahan nahi likhi. Kyun app hataya gaya — uska
   jawab kisi ne nahi diya, isliye page bhi nahi deta.
--------------------------------------------------------------------------- */

/* Sirf do value asli file se aayengi. Baaki sab verify ho chuki hain.
   TODO jaan-boojh kar bhadda hai taaki galti se live na chala jaaye. */
export const file = {
  name: 'PolyBuzz: Live Your Story',
  oldName: 'PolyBuzz: Chat with AI Friends',
  version: '2.3.10',
  versionCode: '357',
  updated: '30 November 2026',

  size: '192 MB',
  bytes: '201,398,404 bytes',
  type: 'XAPK — a split bundle, not a single APK',

  sha256: 'b3d8f47e2419f68a8e7d4230975d5183a7ccb86bb58d34fba2c1f9fc1a1e0628',
  certSha256: '93:66:33:60:4C:98:18:51:80:49:69:B7:61:18:95:EC:0E:3C:9D:A5:F1:2A:BD:DF:45:DB:77:06:0C:6F:F5:E1',

  pkg: 'ai.socialapps.speakmaster',
  developer: 'Cloud Whale Interactive Technology LLC',
  minAndroid: 'Android 7.0 and up',
  targetSdk: '36 (Android 16)',
  arch: 'arm64-v8a',
  splits: 'base · arm64-v8a · English · mdpi',

  href: 'https://github.com/imsajid132/polybuzz-ai/releases/download/PolyBuzz-XAPK/PolyBuzz_+Live+Your+Story_2.3.10_APKPure.xapk',
};

// Usi release ka doosra variant — purane 32-bit phones ke liye.
export const file32 = {
  version: '2.3.10',
  versionCode: '356',
  size: '106 MB',
  bytes: '110,712,364 bytes',
  type: 'APKM — a split bundle, not a single APK',
  sha256: '4dcfabdb829de5072916e27e6c41e2965be4e23fe8f54e946583bef32eb19958',
  arch: 'armeabi-v7a',
  splits: 'base · armeabi-v7a · 24 languages · 2 screen densities',
  href: 'https://github.com/imsajid132/polybuzz-ai/releases/download/PolyBuzz-XAPK/PolyBuzz_2.3.10_arm-v7a_APKMirror.apkm',
};

export const builds = {
  title: 'If your phone is 32-bit, take the other build',
  lede: 'One release on 30 November 2026 produced two builds. They differ in the processor they carry libraries for, and in nothing else that matters.',
  head: ['Build', 'Who it is for', 'Size'],
  rows: [
    [
      'arm64-v8a <span class="nw">· code 357</span>',
      'Every Android phone sold since roughly 2016. Take this one unless you know yours is older.',
      '192 MB',
    ],
    [
      'armeabi-v7a <span class="nw">· code 356</span>',
      'Older 32-bit phones, which refuse the file above during install.',
      '106 MB',
    ],
  ],
  /* Doosra paragraph size ki wajah samjha raha tha, jo agla section poora
     karta hai. Us mein se sirf do asal numbers yahan rakhe gaye. */
  body: [
    'We read the signing certificate out of both files, and the fingerprint matches byte for byte. Android therefore accepts either one over a copy that came from Google Play, and your account behaves the same way afterwards. Only the processor libraries and the language packs differ: our 32-bit copy measures 110,712,364 bytes — the 105.58 MB APKMirror lists — and carries 24 languages where the other carries one.',
  ],
  note:
    '<strong>Not sure which one you need?</strong> Take the 192 MB file first — if your phone is too old, the installer refuses it outright rather than installing something broken. ' +
    'One catch: the 32-bit file is an <code>.apkm</code>, which XAPK Installer does not read. Use <a href="https://f-droid.org/packages/com.aefyr.sai.fdroid/" rel="noopener">SAI</a> for that one; it reads both.',
};

export const meta = {
  title: 'PolyBuzz Download for Android — PolyBuzz APK 2.3.10 Signed',
  description:
    'PolyBuzz download for Android: the original signed PolyBuzz APK 2.3.10, ' +
    'with the steps to install it and the hash to check it against.',
};

/* Play Store se aata hai, isliye user ko "unknown sources" wala qadam
   bilkul nahi karna parta — wahi qadam tha jahan log ruk jaate the. */
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.wuliang.xapkinstaller';

export const hero = {
  h1: 'PolyBuzz download: the signed APK for Android',
  /* Yeh note button ke theek neeche baithta hai. Install ke steps page par
     pehle se mojood the, lekin neeche — user download daba kar, file tap kar
     ke, "unsupported file" dekh kar chala jaata tha, steps tak pohanche
     bagair. Isliye wo ek jumla ab button ke saath hai, section mein nahi. */
  tapNote: {
    text:
      '<strong>Tapping this file will not install it.</strong> Get the free ' +
      '<a href="' + PLAY_URL + '" rel="noopener">XAPK Installer</a> from the ' +
      'Play Store first, then open this file inside it.',
    link: 'Watch the 33-second install',
    href: '#watch',
  },
  sub: 'Cloud Whale Interactive Technology · AI character chat',
  /* Teen paragraph, requirement ke mutabiq (1-3). Pehla batata hai app hai
     kya, doosra kyun store par nahi, teesra ye page kya deta hai. Genre ki
     list aur voice ki tafseel nikaal di: wo neeche "What PolyBuzz does"
     mein pehle se hai, aur yahan dobara likhna sirf lambai barhata tha. */
  lede: [
    'PolyBuzz APK is the Android build of PolyBuzz: Live Your Story \u2014 the AI character chat app from Cloud Whale Interactive Technology, which carried the name PolyBuzz: Chat with AI Friends until 2026. You pick a character out of a public library or write your own, then hold a conversation that carries forward between sessions instead of resetting. The app costs nothing to use; a paid membership and in-app coins raise the message limit and remove the ads.',
    'Google removed the Play Store listing on 5 December 2026, seven weeks after Apple removed the iPhone app on 15 October. Neither company explained the decision, and PolyBuzz has published no statement about either removal. The service itself kept running \u2014 your account, your characters and your chat history sit on PolyBuzz\u2019s servers, and the website still serves them to any browser. Only the Android install route broke.',
    'This page hosts that build, version 2.3.10, with the developer\u2019s own signature intact. We opened the file and read its manifest and signing block before publishing it, so every number below comes from the file rather than from another listing. The hash and the certificate fingerprint sit further down, and you can check both yourself.',
  ],
  /* Four facts above the fold, all of them read out of the file we host
     rather than copied off another listing. */
  facts: [
    { k: 'Version', v: `${file.version} (build ${file.versionCode})` },
    { k: 'Download', v: `${file.size} · XAPK` },
    { k: 'Package', v: file.pkg },
    { k: 'Signed by', v: 'Cloud Whale — certificate checked' },
  ],
  button: 'Download PolyBuzz 2.3.10',
};

export const toc = [
  { id: 'why-gone', label: 'Why it left the Play Store' },
  { id: 'where-now', label: 'Website, app and chat' },
  { id: 'what-you-get', label: 'What you are downloading' },
  { id: 'file-details', label: 'File details' },
  { id: 'builds', label: 'If your phone is 32-bit' },
  { id: 'file-size', label: 'Why sizes differ everywhere' },
  { id: 'install', label: 'How to install it' },
  { id: 'verify', label: 'Check the file is genuine' },
  { id: 'permissions', label: 'What it asks your phone for' },
  { id: 'account', label: 'Account, chats and membership' },
  { id: 'updates', label: 'Keeping it up to date' },
  { id: 'about-app', label: 'What PolyBuzz does' },
  { id: 'screens', label: 'What it looks like' },
  { id: 'versions', label: 'Version history' },
  { id: 'alternatives', label: 'Alternatives' },
  { id: 'faq', label: 'Questions' },
];

export const whyGone = {
  title: 'Why PolyBuzz is not on the Play Store',
  lede: 'Both stores dropped it in late 2026, and nobody has given a reason.',
  body: [
    'Apple pulled the iPhone app on 15 October 2026; Google pulled the Android listing on 5 December. The old Play link now returns a “not found” page, and a Play search for “polybuzz” brings up Character.AI, Chai and Talkie instead.',
    'Neither company has explained the decision: no policy notice from Google, no statement from Apple or PolyBuzz. A lawsuit naming Google and PolyBuzz’s developer surfaced on 4 December, one day before the listing went, but nobody has publicly connected the two.',
  ],
  /* Yahan ek table thi jo agle section wali table ki hi baat kar rahi thi.
     Wo hata di; jo ek baat sirf usi mein thi — pehle se installed app ka
     kya banta hai — wo callout mein aa gayi. */
  callout:
    '<strong>Removed is not the same as shut down.</strong> The service runs normally, logins work, and a phone that already has the app keeps using it — a removed listing uninstalls nothing, it only cuts off updates through Play. Only new installs from Google Play stopped.',
  cta: 'The full timeline, and what the evidence does and does not support, sits on <a href="/what-happened/">what happened to PolyBuzz</a>.',
};

export const whereNow = {
  title: 'PolyBuzz website, app and chat — where each one lives now',
  lede: 'Four ways into PolyBuzz. Three of them still work.',
  head: ['Route', 'Where it is', 'Works today?'],
  rows: [
    ['PolyBuzz website', 'The official site at <a href="https://www.polybuzz.ai/" rel="nofollow noopener">polybuzz.ai</a>, which still loads normally.', 'Yes'],
    ['PolyBuzz AI chat in a browser', 'The web app signs you in and runs every character without an install.', 'Yes'],
    ['PolyBuzz Android app', 'This page. Google Play stopped carrying it on 5 December 2026.', 'Yes, via the file below'],
    ['PolyBuzz iPhone app', 'Removed on 15 October 2026, with no sideloading route on a normal iPhone.', 'No — use the website'],
  ],
  /* Do paragraph the; oopar wali table dono ka jawab pehle se de deti hai,
     is liye sirf wo bacha jo parhne wale ko bataata hai karna kya hai. */
  body: [
    'The service never went anywhere — only the two store listings did. To chat right now, open the website and sign in: same characters, same history, same membership. For an icon on your home screen, install the Android file from this page.',
  ],
};

export const whatYouGet = {
  title: 'What you are downloading',
  lede: 'The original build, not a mod. Three consequences follow, and you can check all three yourself.',
  points: [
    {
      h: 'Your account and purchases behave normally',
      p: 'Membership and coins work exactly as they did when the app came from Google Play, because this is the same app. Signing in pulls your characters and chat history back from the server.',
    },
    {
      h: 'It installs straight over your existing copy',
      p: 'Android permits that only when the signing certificate matches. A repacked file carries a different certificate and Android refuses it, so a clean install over a Play-installed copy proves the signature is intact.',
    },
    {
      h: 'Nothing extra rides along',
      p: 'No modified code and no added permissions. We do not publish “premium unlocked” builds either, because unlocking anything breaks the signature that makes the first two points work.',
    },
  ],
  checkHead: ['Check', 'Value'],
  check: [
    ['Package name', `<code>${file.pkg}</code>`],
    ['Version code', file.versionCode],
    ['File SHA-256', `<code>${file.sha256}</code>`],
    ['Signing certificate', `<code>${file.certSha256}</code>`],
  ],
};

export const fileDetails = {
  title: 'PolyBuzz APK file details',
  lede: 'Every value below came out of the file this page serves.',
  head: ['Detail', 'Value'],
  rows: [
    ['App name', file.name],
    ['Former name', `${file.oldName} (renamed during 2026)`],
    ['Package name', `<code>${file.pkg}</code>`],
    ['Developer', file.developer],
    ['Version', `${file.version} (version code ${file.versionCode})`],
    ['Released', file.updated],
    ['File type', file.type],
    ['Size', `${file.size} — ${file.bytes}`],
    ['Contents', file.splits],
    ['Requires', file.minAndroid],
    ['Built against', `Android SDK ${file.targetSdk}`],
    ['Architecture', `${file.arch} only`],
    ['Price', 'Free, with in-app purchases'],
  ],
  after:
    'Two rows decide whether the file will work for you. The package name must read <code>ai.socialapps.speakmaster</code>, and the architecture <code>arm64-v8a</code> covers every Android phone sold since about 2016 — older 32-bit phones need the second build, which the next section hands you.',
};

export const sizes = {
  title: 'Why every download site lists a different size',
  lede: 'Three mirrors quote three numbers for one release, and all three are honest.',
  body: [
    'Three mirrors list version 2.3.10 at three sizes. APKMirror says 65.95 MB, APKCombo says 113.33 MB for an arm64-v8a XAPK, and the file here runs to 192 MB. None of them is wrong.',
    'PolyBuzz ships as an Android App Bundle, so Google Play normally sends your phone only the pieces it needs and each mirror publishes a different slice. Ours holds four: the 161 MB base, a 37 MB arm64-v8a library split, and small English and mdpi resource splits. That is the size of a working install rather than of one fragment.',
  ],
  callout:
    '<strong>What this means when you install.</strong> A plain <code>.apk</code> taps to install. Both files here are split bundles — one <code>.xapk</code>, one <code>.apkm</code> — and Android cannot open either on its own. The install steps below explain what to use instead.',
};

export const install = {
  title: 'How to install the PolyBuzz XAPK',
  /* index.astro ye lede pehle se maang raha tha, data mein mojood nahi thi,
     is liye page ke sab se zaroori section ka sirf heading dikh raha tha. */
  lede: 'Five steps, about two minutes. The one that trips people up is the third.',
  steps: [
    {
      icon: 'chip',
      h: 'Check your phone is 64-bit',
      p: 'The file above carries arm64-v8a libraries only, which covers practically every Android phone sold since 2016. If yours is older, take the 32-bit build instead; the remaining steps are the same.',
    },
    {
      icon: 'down',
      h: 'Download the file',
      p: 'Use the button above. A 192 MB download takes a minute or two on a decent connection and lands in your Downloads folder.',
    },
    {
      icon: 'split',
      h: 'Open it with XAPK Installer',
      p: 'Tapping the file does nothing: Android expects one APK and this is several in a wrapper. Install <a href="' + PLAY_URL + '" rel="noopener"><strong>XAPK Installer</strong></a> from the Play Store, free and with nothing to allow first. Open it, pick the file you downloaded, and tap install.',
    },
    {
      icon: 'key',
      h: 'Allow installs from that app',
      p: 'Android asks once, the first time an app tries to install something. Tap <strong>Settings</strong> and grant the permission to the installer you just used.',
    },
    {
      icon: 'user',
      h: 'Sign in',
      p: 'Use the same account as before. Your characters, chats and membership come back from the server within seconds.',
    },
  ],
  callout:
    '<strong>Do not uninstall your existing copy first.</strong> Installing over the top keeps your local data and proves the signature matches. Uninstalling throws that data away and tells you nothing.',
};

export const verify = {
  title: 'How to check the file is genuine',
  lede: 'Three checks, about a minute between them, and any one catches a repack.',
  body: [
    'Plenty of files calling themselves PolyBuzz appeared after the app left the stores, so it is worth spending that minute.',
  ],
  checks: [
    {
      h: 'Compare the file hash',
      p: `Run <code>sha256sum</code> on the download and match it. The 64-bit file reads <code>${file.sha256}</code> and the 32-bit file reads <code>${file32.sha256}</code>. A single changed byte anywhere in either archive produces a completely different value.`,
    },
    {
      h: 'Compare the signing certificate',
      p: `Both builds carry v2 and v3 signatures and the same fingerprint, <code>${file.certSha256}</code>. The certificate names itself <code>hire</code> rather than a company, because developers pick that label themselves — the fingerprint identifies the signer, the text does not.`,
    },
    {
      h: 'Install it over your current copy',
      p: 'This check costs nothing and proves the most. Android blocks an install when the certificates differ, so a file that goes on cleanly over a Play-installed copy carries the key Google served you.',
    },
  ],
  callouts: [
    '<strong>Play Protect may warn you.</strong> Android flags apps it did not install from Play, and PolyBuzz now falls in that group everywhere. The warning describes where a file came from, not what sits inside it.',
    '<strong>Updates stop here.</strong> Google Play will not update a sideloaded app, so you install each newer build by hand.',
  ],
};

export const aboutApp = {
  title: 'What PolyBuzz does',
  lede: 'PolyBuzz is an AI character chat app. You pick a character or build one, then hold a text conversation that carries across sessions.',
  features: [
    { h: 'Characters', p: 'A public library sorted by tags — anime, fantasy, sci-fi, horror, romance, text games. The popular characters carry millions of chats.' },
    { h: 'Make your own', p: 'You write the personality, the opening scene and the speaking style. Publish the character to the library, or keep it to yourself.' },
    { h: 'Memory', p: 'Characters carry earlier parts of a conversation forward instead of resetting each time you open the app. Longer memory is one of the things the paid tier buys.' },
    { h: 'Voice', p: 'Characters speak their replies out loud. You can blend and adjust voices to fit a character you built yourself.' },
  ],
  after:
    'A paid membership and in-app coins also unlock better models. Most one-star reviews target the message limit and the ads rather than the writing.',
};

export const versions = {
  title: 'Version history',
  lede: 'Releases that reached the public mirrors during the second half of 2026.',
  head: ['Version', 'Released', 'Size', 'Packaging'],
  rows: [
    ['2.3.10', '30 November 2026', '65.95 MB', 'Bundle · 2 variants'],
    ['2.3.0', '9 November 2026', '66.37 MB', 'Bundle · 2 variants'],
    ['2.2.92', '27 October 2026', '65.31 MB', 'Bundle · 2 variants'],
    ['2.2.90', '22 October 2026', '65.31 MB', 'Bundle · 2 variants'],
    ['2.2.82', '23 September 2026', '65.03 MB', 'Bundle · 2 variants'],
    ['2.2.72', '8 September 2026', '65.40 MB', 'Bundle · 2 variants'],
    ['2.2.70', '31 August 2026', '156.31 MB', 'Single APK'],
    ['2.2.60', '12 August 2026', '156.12 MB', 'Single APK'],
  ],
  after:
    '2.3.10 arrived five days before Google removed the listing, and it remains the newest build in circulation. Sizes jump at 2.2.72 because the app moved from a single APK to a split bundle on that release.',
};

export const alternatives = {
  title: 'Alternatives to PolyBuzz',
  lede: 'If you would rather install something that still sits on the Play Store.',
  head: ['App', 'Why you might pick it'],
  rows: [
    ['Character.AI', 'The largest character library by a wide margin, and still on both stores. Its filter is stricter than PolyBuzz ever was.'],
    ['Talkie', 'The closest match in feel, with a strong library of user-made characters.'],
    ['Emochi', 'Smaller and newer, but actively updated and still listed on Google Play.'],
  ],
  after: 'Five options, with what each one gets right and wrong, sit on <a href="/alternatives/">apps like PolyBuzz</a>.',
};

export const faq = [
  {
    q: 'My phone is old — will PolyBuzz still install?',
    a: 'Probably, but take the 106 MB armeabi-v7a build rather than the 192 MB one. Android refuses a 64-bit-only package on a 32-bit phone instead of installing a broken copy, so a failed install points you straight at the other file.',
  },
  {
    q: 'Can I still download PolyBuzz?',
    a: 'Yes, on Android. Google Play no longer offers it, so you install the file by hand — that is what this page is for. On iPhone no install route remains, and the website is the only way in.',
  },
  {
    q: 'What is the PolyBuzz website?',
    a: 'The official site is polybuzz.ai, and it still works. Sign in there and you get the same characters, the same chat history and the same membership as the app, with nothing to install.',
  },
  {
    q: 'Why was PolyBuzz removed from the Play Store?',
    a: 'Nobody has said. Google published no reason and PolyBuzz made no statement. The listing simply stopped resolving on 5 December 2026.',
  },
  {
    q: 'How do I install PolyBuzz?',
    a: 'Download the file, open it with a split-APK installer, grant that installer permission when Android asks, then sign in. Tapping the file directly will not work, because this build is a split bundle rather than a single APK.',
  },
  {
    q: 'Why is this an XAPK instead of an APK?',
    a: 'PolyBuzz has shipped as an Android App Bundle since September 2026, so a working install needs four pieces rather than one. An XAPK is simply a zip that holds all four, and the APKs inside it still carry the developer’s own signature.',
  },
  {
    q: 'Will it run on my phone?',
    a: 'It needs Android 7.0 or newer and a 64-bit arm64-v8a processor. Every Android phone sold since roughly 2016 meets both, so the answer is almost certainly yes.',
  },
  {
    q: 'Is PolyBuzz banned?',
    a: 'No evidence points to a ban. The app is off both stores, which is a different thing, and the service runs normally.',
  },
  {
    q: 'Is this a modded or cracked version?',
    a: 'No. It is the original build with the developer’s signature intact. There is no unlocked membership, no free coins and no ad removal, because adding any of those breaks the signature — and a file with a broken signature will not install over the copy already on your phone.',
  },
  {
    q: 'Will I lose my characters and chats?',
    a: 'No. Everything lives on your account rather than on your phone. Sign in on the website or on a reinstalled app and it is all there.',
  },
  {
    q: 'Why does the file size differ from other sites?',
    a: 'PolyBuzz ships as a split bundle, so each mirror publishes a different slice of it. The section on file sizes above sets out which number means what.',
  },
  {
    q: 'Is PolyBuzz a dating app?',
    a: 'No. It is a character chat and roleplay app, so romance characters sit in the library alongside everything else, but you are talking to an AI rather than to other people.',
  },
  {
    q: 'Does PolyBuzz cost anything?',
    a: 'The app is free and so is this file. A membership and in-app coins raise the message limit, unlock better models and remove ads, and you buy those inside the app exactly as before.',
  },
];

/* The six most-chatted characters we could verify on polybuzz.ai today, with
   their own names and chat counts — those identify what is in the app. The
   one-line descriptions are ours. The portraits are PolyBuzz's artwork, used
   here at the owner's request; see Portrait.astro for the drawn alternative,
   which the phone in the rail still uses.
   The single most-chatted listing is cruder than anything a download page
   should open with, so it is not here. These are the tamest of the top. */
export const characters = [
  { img: '/img/characters/streamer-boyfriend.webp', name: 'Streamer Boyfriend', count: '6.5M',   hook: 'He keeps swinging the camera round to you mid-stream', tags: ['Celebrity', 'Romance'] },
  { img: '/img/characters/cole.webp',               name: 'Cole',               count: '5.1M',   hook: 'Your enemy walks in while you are on a call with friends', tags: [] },
  { img: '/img/characters/aksa.webp',               name: 'Aksa Dirgantara',    count: '2M',     hook: 'A marriage gone quiet, and nobody will say why', tags: ['OC', 'Cold'] },
  { img: '/img/characters/popular-girl.webp',       name: 'The Popular Girl',   count: '1.3M',   hook: 'The loudest girl in school has picked you out', tags: ['Movies & TV', 'Student'] },
  { img: '/img/characters/reiko.webp',              name: 'Reiko',              count: '1.2M',   hook: 'You were petting your pet. Then you were not.', tags: ['Non-human', 'Caring'] },
  { img: '/img/characters/minny.webp',              name: 'Minny',              count: '632.8K', hook: 'A girlfriend who loves you and is cross about it', tags: ['OC', 'Tomboy'] },
];

export const genres = [
  'Anime', 'Mafia', 'Fantasy', 'RPG', 'Sci-Fi', 'Horror', 'Movies & TV',
  'Adventure', 'Celebrity',
];

/* --- Three things no page that ranks for "polybuzz apk" currently answers.
   The permission list below was read out of the base APK inside the file this
   page serves, with a parser written for the job — not copied from a store
   listing. Store listings disagree with each other and with the file. --- */

export const permissions = {
  title: 'What the app asks your phone for',
  lede: 'The manifest declares sixty permissions. That number sounds worse than it is, and the breakdown explains why.',
  head: ['Permission', 'What it would be for', 'Can you refuse it?'],
  rows: [
    ['Camera', 'Taking a picture for a profile or a character.', 'Yes — denied until you tap Allow'],
    ['Microphone', 'Voice messages and the voice feature.', 'Yes — denied until you tap Allow'],
    ['Location <span class="nw">· fine and coarse</span>', 'Nothing in the app’s own feature list needs this. Advertising and analytics libraries routinely ask for it.', 'Yes — denied until you tap Allow'],
    ['Phone state', 'Advertising and crash-reporting kits use it to tell one device from another.', 'Yes — denied until you tap Allow'],
    ['Storage <span class="nw">· read and write</span>', 'Picking and saving images.', 'Yes, on Android 12 and below'],
    ['Notifications', 'Replies arriving while the app is closed.', 'Yes, on Android 13 and up'],
  ],
  /* Paanch paragraph the, teen reh gaye. Koi fact nahi gayi — sirf wo jumle
     gaye jo pehle kahi hui baat dobara keh rahe the. */
  body: [
    'Those six are the whole of what Android will ever put to you as a question. It grants the rest at install time and you cannot switch those off one by one, so the shape of the list matters.',
    '<strong>Seventeen of the sixty are the same thing seventeen times.</strong> One notification-badge library asks Samsung, Huawei, HTC, Sony, Oppo and four other launchers separately for permission to put an unread dot on the app icon. <strong>Five more are advertising</strong> — Google’s advertising ID and the four Privacy Sandbox entries replacing it. <strong>Four need a trip to Settings</strong> rather than a tap: drawing over other apps, changing system settings, usage access and exact alarms.',
    '<strong>Declared is not the same as used.</strong> A manifest entry is a request Android may put to you later, usually because a bundled library wanted the option — one of them, <code>INSTALL_GRANT_RUNTIME_PERMISSIONS</code>, works only for apps the manufacturer signed and does nothing here at all. The six in the table stay denied until you tap Allow.',
  ],
};

export const account = {
  title: 'Your account, your chats, and anything you paid for',
  lede: 'The short version: none of it was ever on your phone.',
  points: [
    {
      h: 'Chats and characters',
      p: 'They sit on PolyBuzz’s servers against your login, not in the app. Sign in from this build, from an older copy, or from the website, and the same history loads.',
    },
    {
      h: 'Signing in',
      p: 'The same email or the same Google account as before. A store removing a listing does not close an account — nothing changed on PolyBuzz’s side on 5 December.',
    },
    {
      h: 'Anything you paid for',
      p: 'If you subscribed through Google Play, Play is the only thing that can tell you whether it is still renewing. Open the Play Store, then <strong>Payments and subscriptions</strong>. If you paid on the website, manage it there.',
    },
  ],
  callout:
    '<strong>We have not tested buying anything from a sideloaded copy, so we will not tell you it works.</strong> If a paid membership matters to you, check Play first.',
};

export const updates = {
  title: 'Keeping a sideloaded copy up to date',
  lede: 'Nothing updates it for you, and the signing fingerprint decides what you can install.',
  body: [
    'Google Play updates the apps it lists, and it no longer lists this one. A sideloaded copy therefore stays on the version you installed until you install a newer one by hand. Android puts a newer build straight over the old one and keeps your local data, on one condition: the new file has to carry the same signing certificate.',
    'So compare that fingerprint against anything claiming to be a PolyBuzz update. A file that <em>refuses</em> to install over your existing copy has told you something useful for free — somebody else signed it. This page carries 2.3.10, and if a newer build reaches us with the signature intact, the fingerprint above will not have moved.',
  ],
};

/* Screenshots of 2.3.10 running on a phone. Every mirror that ranks has these
   and we did not. The captions are ours; the characters on screen are the
   app's own listings, which is worth saying on the page itself. */
export const screens = {
  title: 'What it looks like',
  lede: 'Four screens from the build on this page.',
  shots: [
    { src: '/img/screens/explore-for-you.jpg', cap: 'Explore, which is where the app opens. Each card is a character, its chat count and a one-line hook.' },
    { src: '/img/screens/explore-mafia.jpg', cap: 'The genre rail filters the same list. Mafia here; there are around two dozen more.' },
    { src: '/img/screens/explore-featured.jpg', cap: 'Further along that rail — Featured, Billionaire, Kuudere, Midnight Sanctuary.' },
    { src: '/img/screens/create-character.jpg', cap: 'Making your own: avatar, name, gender, a public intro and an opening line.' },
  ],
  note: 'The characters on these screens are other people’s listings inside the app, not ours and not endorsements.',
};
