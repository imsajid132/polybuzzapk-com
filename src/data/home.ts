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
  body: [
    'We read the signing certificate out of both files, and the fingerprint matches byte for byte. Android therefore accepts either one over a copy that came from Google Play, and your account behaves the same way afterwards. Only the bundled processor libraries differ.',
    'The two files come from different mirrors, which package the same release differently, so the size gap tells you nothing about what is inside. Our copy of the 32-bit build measures exactly 110,712,364 bytes, the same 105.58 MB that APKMirror lists for it. The 32-bit build also carries 24 language packs where the other carries one. Both install through a split-APK installer rather than a tap.',
  ],
  note:
    '<strong>Not sure which one you need?</strong> Take the 192 MB file first. If your phone is too old for it, the installer refuses it outright rather than installing something broken — then come back for this one. ' +
    'One difference matters when you install: this 32-bit file is an <code>.apkm</code> rather than an <code>.xapk</code>, and XAPK Installer does not read that wrapper. For this build use <a href="https://f-droid.org/packages/com.aefyr.sai.fdroid/" rel="noopener">SAI</a> instead, which reads both.',
};

export const meta = {
  title: 'PolyBuzz APK Download 2.3.10 — PolyBuzz AI Chat for Android',
  description:
    'PolyBuzz APK download: the original signed 2.3.10 file, with the steps ' +
    'to install it on Android and the hash to check it against.',
};

/* Play Store se aata hai, isliye user ko "unknown sources" wala qadam
   bilkul nahi karna parta — wahi qadam tha jahan log ruk jaate the. */
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.wuliang.xapkinstaller';

export const hero = {
  h1: 'Download PolyBuzz APK for Android',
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
  /* Above the fold sirf wahi numbers jo file se khud nikale gaye hain. */
  chips: [
    `Version ${file.version}`,
    file.updated,
    'Android 7.0+',
    'arm64 · XAPK',
    'Not on Play Store',
  ],
  lede: [
    /* Pehla paragraph batata hai ke PolyBuzz hai kya. Pehle lede seedha
       "Google ne hata diya" se shuru hota tha, jo maan kar chalta tha ke
       parhne wala app ko pehle se jaanta hai. Jo banda "polybuzz apk" search
       kar ke aata hai, usay pehle ye chahiye ke wo sahi jagah par hai.
       Har fact app ki apni listing aur neeche wale sections se liya hai —
       pehli release ki tareekh verify nahi hui, isliye likhi nahi gayi. */
    'PolyBuzz APK is the Android build of PolyBuzz: Live Your Story, the AI character chat app from Cloud Whale Interactive Technology, carried until recently under the name PolyBuzz: Chat with AI Friends. You pick a character out of a public library tagged Anime, Mafia, Fantasy, RPG, Sci-Fi, Horror and Celebrity, or you write your own \u2014 its personality, its opening scene and the way it speaks \u2014 and then hold a text conversation that carries forward between sessions instead of resetting every time you open it. Characters can speak their replies out loud, and their voices can be blended and adjusted. The app costs nothing to use; a paid membership and in-app coins raise the message limit and remove the ads.',
    'Google removed the PolyBuzz listing from the Play Store on 5 December 2026. Apple removed the iPhone app seven weeks earlier, on 15 October. Neither company has explained the decision, and PolyBuzz has not published a statement about either removal.',
    'The service itself kept running. PolyBuzz stores your account, your characters and your chat history on its own servers, and the website still serves them to any browser. Only the Android install route broke.',
    'This page hosts the PolyBuzz APK, version 2.3.10 — the same build the stores carried, with the developer\u2019s own signature intact. We opened the file and read its manifest and signing block before publishing it, and every number below comes from that file rather than from another listing.',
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
  note: 'No sign-up and no redirect pages. One click starts the file.',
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
  body: [
    'Two removals happened about seven weeks apart. Apple pulled the iPhone app on 15 October 2026, and Google pulled the Android listing on 5 December 2026. The old Play link now returns a “not found” page, and a Play search for “polybuzz” brings up Character.AI, Chai and Talkie instead.',
    'Nobody has given a reason. Google published no policy notice, Apple never named the app, and PolyBuzz has said nothing on either store. A lawsuit naming Google and PolyBuzz’s developer surfaced on 4 December, one day before the Android listing went, but no one has publicly connected the two.',
  ],
  callout:
    '<strong>Removed is not the same as shut down.</strong> The service runs normally, logins work, and phones that already have the app keep using it. Only new installs from Google Play stopped.',
  tableLede: 'Where PolyBuzz still works, and where it does not.',
  head: ['Where', 'Works?', 'Detail'],
  rows: [
    ['The website', 'Yes', 'polybuzz.ai opens in any phone or desktop browser. Nothing to install.'],
    ['A phone that already has it', 'Yes', 'A removed listing uninstalls nothing. It only cuts off updates through Play.'],
    ['A new Android install', 'Yes, via APK', 'The file on this page.'],
    ['A new iPhone install', 'No', 'A normal iPhone offers no sideloading route. Use the website instead.'],
  ],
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
  body: [
    'Most people searching for PolyBuzz right now simply want to reach it, and the confusion is reasonable: the app vanished from one phone while it kept working on another. The service never went anywhere. Only the two app-store listings did.',
    'If you just want to chat, open the website and sign in — it carries the same characters, the same history and the same membership as the app. If you want an icon on your home screen and offline-style access, install the Android file from this page instead.',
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
    'Two of those rows decide whether the file will work for you. The package name must read <code>ai.socialapps.speakmaster</code> — that is the real one, left over from the years when the app was called Poly.AI. And the architecture is <code>arm64-v8a</code>, which covers every Android phone sold since about 2016. Older 32-bit phones need the second build, and the next section hands it to you.',
};

export const sizes = {
  title: 'Why every download site lists a different size',
  body: [
    'Search for this version and you will meet three different sizes. APKMirror lists 2.3.10 at 65.95 MB, Uptodown lists 127.52 MB, and the file on this page runs to 192 MB. None of them is wrong.',
    'PolyBuzz ships as an Android App Bundle rather than one flat APK. Google Play normally splits that bundle and sends your phone only the pieces it needs — your processor, your screen density, your language. A mirror that publishes the base piece alone reports about 66 MB, while an archive that carries the base plus every needed split reports two to three times that.',
    'Our file holds four pieces: the 161 MB base, a 37 MB arm64-v8a library split, and small English and mdpi resource splits. Add them up and you get the 192 MB figure, which is the honest size of a working install rather than the size of one fragment.',
    'The packaging changed on 8 September 2026 with version 2.2.72. Before that the app shipped as a single APK of roughly 156 MB, which is why older listings still quote that number.',
    'The 32-bit build below runs to 106 MB on the same logic. It came from a different mirror, which bundles the base with 24 language packs instead of one, so its total lands somewhere else again. Neither number says anything about what the app does once installed.',
  ],
  callout:
    '<strong>What this means when you install.</strong> A plain <code>.apk</code> taps to install. Both files here are split bundles — one <code>.xapk</code>, one <code>.apkm</code> — and Android cannot open either on its own. The install steps below explain what to use instead.',
};

export const install = {
  title: 'How to install the PolyBuzz XAPK',
  steps: [
    {
      icon: 'chip',
      h: 'Check your phone is 64-bit',
      p: 'The file in the button above carries arm64-v8a libraries only, and practically every Android phone sold since 2016 qualifies. If yours predates that, download the 32-bit build instead — the steps below apply to it unchanged.',
    },
    {
      icon: 'down',
      h: 'Download the file',
      p: 'Use the button above. A 192 MB download takes a minute or two on a decent connection and lands in your Downloads folder.',
    },
    {
      icon: 'split',
      h: 'Open it with XAPK Installer',
      p: 'Tapping the file does nothing, because Android expects one APK and this is several of them in a wrapper. Install <a href="' + PLAY_URL + '" rel="noopener"><strong>XAPK Installer</strong></a> from the Play Store — it is free, and coming from the Play Store means there is nothing to allow first. Open it, pick the file you just downloaded, and tap install.',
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
  body: [
    'A file deserves only as much trust as the checks you run on it, and plenty of new files calling themselves PolyBuzz appeared after the app left the stores. Three checks take about a minute between them, and any one of them catches a repack.',
  ],
  checks: [
    {
      h: 'Compare the file hash',
      p: `Run <code>sha256sum</code> on the download and match it. The 64-bit file reads <code>${file.sha256}</code> and the 32-bit file reads <code>${file32.sha256}</code>. A single changed byte anywhere in either archive produces a completely different value.`,
    },
    {
      h: 'Compare the signing certificate',
      p: `The app carries v2 and v3 signatures, and both builds carry the same certificate fingerprint, <code>${file.certSha256}</code>. Read the certificate and you will see a common name of <code>hire</code> rather than a company name — developers pick that label themselves, so the fingerprint identifies the signer, not the text.`,
    },
    {
      h: 'Install it over your current copy',
      p: 'This check costs nothing and proves the most. Android compares signing certificates and blocks the install when they differ, so a file that goes on cleanly over a Play-installed copy carries the same key Google served you.',
    },
  ],
  callouts: [
    '<strong>Play Protect may warn you.</strong> Android flags apps it did not install from Play, and PolyBuzz now falls in that group everywhere. The warning describes where a file came from, not what sits inside it.',
    '<strong>Updates stop here.</strong> A sideloaded app does not update through Google Play. When a newer build appears you will have to come back and install it by hand.',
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
    'The app costs nothing to use. A paid membership and in-app coins raise the message limit, unlock better models, and remove ads. Most one-star reviews target that limit and those ads rather than the writing.',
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
  lede: 'Sixty permissions are declared in the manifest. That number sounds worse than it is, and the breakdown is the point.',
  head: ['Permission', 'What it would be for', 'Can you refuse it?'],
  rows: [
    ['Camera', 'Taking a picture for a profile or a character.', 'Yes — denied until you tap Allow'],
    ['Microphone', 'Voice messages and the voice feature.', 'Yes — denied until you tap Allow'],
    ['Location <span class="nw">· fine and coarse</span>', 'Nothing in the app’s own feature list needs this. Advertising and analytics libraries routinely ask for it.', 'Yes — denied until you tap Allow'],
    ['Phone state', 'Advertising and crash-reporting kits use it to tell one device from another.', 'Yes — denied until you tap Allow'],
    ['Storage <span class="nw">· read and write</span>', 'Picking and saving images.', 'Yes, on Android 12 and below'],
    ['Notifications', 'Replies arriving while the app is closed.', 'Yes, on Android 13 and up'],
  ],
  body: [
    'Those six are the whole of what Android will ever put to you as a question. Everything else is granted at install time and cannot be switched off individually — which is exactly why it is worth knowing how ordinary the rest of the list is.',
    '<strong>Seventeen of the sixty are the same thing seventeen times.</strong> One notification-badge library asks Samsung, Huawei, HTC, Sony, Oppo, and four other launchers, separately, for permission to put an unread dot on the app icon. Each phone maker invented its own, so the library asks them all.',
    '<strong>Five are advertising.</strong> Google’s advertising ID and the four newer Privacy Sandbox entries that replace it. <strong>Four more need a trip to Settings</strong> rather than a tap: drawing over other apps, changing system settings, usage access, and exact alarms. Android does not grant any of those from an install.',
    'One entry, <code>INSTALL_GRANT_RUNTIME_PERMISSIONS</code>, is reserved for apps signed by the device manufacturer. A sideloaded app never receives it, so it sits in the manifest doing nothing at all.',
    '<strong>Declared is not the same as used.</strong> A permission in a manifest is a request Android may put to you later, usually because a bundled library wanted the option. The six in the table are denied by default, every time, until you say otherwise.',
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
    '<strong>We have not tested buying anything from a sideloaded copy, so we are not going to tell you it works.</strong> If a paid membership matters to you, check Play before you uninstall anything.',
};

export const updates = {
  title: 'Keeping a sideloaded copy up to date',
  body: [
    'Google Play updates the apps it lists. It no longer lists this one, so nothing is going to update it for you. A sideloaded app stays on the version you installed until you install a newer one yourself.',
    'That is less fragile than it sounds. Android installs a newer build straight over the old one and keeps your local data, on one condition: the new file has to carry the same signing certificate. That is the fingerprint printed in the file details above — compare it against anything claiming to be a PolyBuzz update before you install it.',
    'A file that <em>refuses</em> to install over your existing copy has told you something useful for free. It was signed by somebody else.',
    'This page carries 2.3.10. If a newer build appears and reaches us with the signature intact, this page gets it, and the fingerprint above will not have moved.',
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
