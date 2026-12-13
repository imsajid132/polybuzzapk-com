/* Copy for every page other than the homepage. */

export const whatHappened = {
  meta: {
    title: 'What Happened to PolyBuzz? Removed From Both App Stores',
    description:
      'PolyBuzz left the App Store on 15 October 2026 and Google Play on 5 ' +
      'December 2026. Whether it was deleted, whether it is safe to use now, ' +
      'and what still works.',
  },
  h1: 'What happened to PolyBuzz?',
  lede:
    'Short version: it is off both app stores, nobody has explained why, and ' +
    'the service itself is still running.',
  sections: [
    {
      id: 'timeline',
      title: 'The timeline',
      body: [
        '<strong>15 October 2026.</strong> The iPhone app is removed from the App Store. Apple has not named the app in connection with any policy, and PolyBuzz did not announce it.',
        '<strong>4 December 2026.</strong> A lawsuit naming Google and PolyBuzz’s developer is reported.',
        '<strong>5 December 2026.</strong> The Google Play listing stops resolving. Opening the old link returns a “not found” page. Searching Play for “polybuzz” returns Character.AI, Chai and Talkie instead.',
      ],
      callout:
        'Those two December dates are a day apart, and that is the whole basis for most of the theories going around. Nobody has publicly connected them. Treat anyone who tells you the reason with confidence as guessing.',
    },
    {
      id: 'deleted',
      title: 'Was PolyBuzz deleted?',
      body: [
        'Deleted, shut down and delisted are three different things, and only the last one happened. The listings came down. The accounts, the characters and the chat history did not, because none of them ever lived in the store or on your phone.',
        'You can settle this in a minute without trusting this page. Open polybuzz.ai in any browser, sign in with the account you used before, and look at your character list. If your chats load, nothing was deleted.',
        'The confusion is fair enough. From a phone it looks exactly like deletion \u2014 the store says the app does not exist, searching the name returns Character.AI and Chai instead, and every link you saved is dead. None of that touches what sits on the server.',
      ],
    },
    {
      id: 'banned',
      title: 'Is PolyBuzz banned?',
      body: [
        'There is no evidence of a ban, and “removed from a store” is not the same as “banned”. A listing can come down because a company pulled it, because a review flagged it, or because of a legal hold. None of those have been confirmed here.',
        'What can be checked is simple enough: the website works, logins work, and installed copies keep running. A banned or shut-down service does none of those things.',
      ],
    },
    {
      id: 'still-works',
      title: 'What still works, and what does not',
      body: [
        'This is the part worth checking yourself rather than taking anyone’s word for, because all of it is visible from your own phone in about a minute.',
        '<strong>Still working:</strong> polybuzz.ai loads. Signing in works, with the same email or the same Google or Apple account you used before. Your characters, your chat history and anything you paid for are all still there, because none of it ever lived on your phone. Copies of the app that were installed before 5 December keep running and keep talking to the same servers.',
        '<strong>Not working:</strong> the Play Store listing, the App Store listing, and every link that pointed at either of them. New installs through the stores, on either platform. Automatic updates, which came through the stores and now have nothing to come through.',
        'That split matters more than it sounds. A company that had shut down, run out of money or been ordered to stop would have taken the servers with it. Servers that answer are the clearest evidence available that this is a distribution problem, not the end of the service.',
      ],
    },
    {
      id: 'why',
      title: 'Why it probably happened',
      body: [
        'The only context anyone has is that both stores spent 2026 tightening the rules for AI companion apps, especially around age checks and adult roleplay. PolyBuzz itself changed what its characters will say earlier in the year and described the change as being in line with applicable regulations and app store review policies.',
        'That is context, not a cause. PolyBuzz has not given one, and this page is not going to invent one.',
      ],
    },
    {
      id: 'safe',
      title: 'Is PolyBuzz safe to use now?',
      body: [
        'The service itself did not change on 5 December. Same company, same servers, same account, and the same privacy policy you agreed to when you signed up. A listing coming down does not alter how your data is handled.',
        'The real change is updates. A sideloaded app gets none, so any fix the developer ships \u2014 a security fix included \u2014 sits there until you download the new file and install it yourself. That is a genuine downside, and it is the honest argument for using the website instead.',
        'The other risk is the one you choose: where the file comes from. A repackaged APK can carry anything and will not be signed by the developer, so check the certificate and the SHA-256 against what the <a href="/">download page</a> prints \u2014 here or anywhere else you get it.',
      ],
      callout:
        '<strong>Android itself gives you one free check.</strong> It refuses to install a differently signed build over your existing copy, so if an installer tells you to uninstall PolyBuzz first, the file you are holding is not the developer\u2019s.',
    },
    {
      id: 'android',
      title: 'If you are on Android',
      body: [
        'You have the easier route of the two. Android allows apps from outside the Play Store, so the original signed file installs normally once you let your browser hand it to the installer.',
        'Two things are worth getting right. Install the developer’s own signed build, not a repackaged one — Android refuses to install anything over your existing copy unless the signing certificate matches, so a modified file forces you to delete the app and lose your local data first. And know that nothing will update it for you any more; a sideloaded app stays on the version you installed until you install a newer one yourself.',
        'The <a href="/">PolyBuzz APK download</a> is on the homepage, with the package name, the file hash and the signing certificate printed next to it so you can check what you are installing against what we say it is.',
      ],
    },
    {
      id: 'iphone',
      title: 'If you are on iPhone',
      body: [
        'Nobody else writing about this seems willing to say it plainly, so: there is no sideloading route on iPhone. iOS installs apps from the App Store, and the App Store no longer lists this one. Any page offering you a PolyBuzz IPA, a profile to install, or an “Apple sideload” is either selling you something or worse.',
        'What does work is the website. Open polybuzz.ai in Safari, sign in, and tap Share, then <strong>Add to Home Screen</strong>. You get an icon on your home screen that opens straight into the chat with no browser chrome around it, and your account, characters and history are all the same ones.',
        'What you lose compared with the app is push notifications and anything that depended on the app being installed. For reading and writing chats, the browser does the same job.',
      ],
    },
    {
      id: 'not-working',
      title: 'If PolyBuzz is not working',
      body: [
        'An app that was already installed keeps working, so if yours has stopped, the removal is probably not the cause. Check the website first: open polybuzz.ai in a browser and sign in.',
        'If the site works and the app does not, the problem is the copy on your phone rather than the service. If neither works, it is your connection or an outage at their end, and there is nothing you can fix from this side.',
        'If you get in and your chats are missing, check which method you signed in with. An account made through Google is a different account from one made by email at the same address, and the chats belong to whichever one created them.',
      ],
    },
    {
      id: 'return',
      title: 'Will it come back?',
      body: [
        'Nobody can answer that honestly, and this page will not pretend to. What can be said is what a return would actually look like, so you can recognise it rather than take someone’s word for it.',
        'If the listing is restored, the Play Store link starts resolving again and searching Play for the name returns the app rather than its competitors. That is the only signal that counts. A post claiming it is back, a new listing under a slightly different name, or a download page saying “re-uploaded” is none of those things.',
        'Until then nothing you need to do is urgent. The account is safe on the server whether or not you install anything, so there is no version of this where waiting costs you your chats.',
      ],
    },
  ],
  /* Ye sawaal GSC ki queries aur Ahrefs ke cluster se aaye hain, isliye
     lafz wahi rakhe hain jo log asal mein search karte hain. */
  faq: [
    {
      q: 'Did PolyBuzz get deleted?',
      a: 'No. The store listings were removed, but the service was not deleted. Your account, characters and chat history sit on PolyBuzz\u2019s servers and load normally when you sign in at polybuzz.ai.',
    },
    {
      q: 'Is PolyBuzz shut down?',
      a: 'No. A shut-down service stops answering; this one still does. The website loads, logins work, and installed copies of the app keep talking to the same servers.',
    },
    {
      q: 'Is PolyBuzz banned?',
      a: 'Nothing has confirmed a ban. A listing can come down because the company pulled it, because a review flagged it, or because of a legal hold, and neither Apple, Google nor PolyBuzz has said which applies here.',
    },
    {
      q: 'Why was PolyBuzz removed from the App Store?',
      a: 'Nobody has given a reason. Apple removed the iPhone app on 15 October 2026 without naming a policy, and PolyBuzz has not commented on it.',
    },
    {
      q: 'Is PolyBuzz coming back to the Play Store?',
      a: 'There is no way to answer that honestly. The one signal that counts is the Play link resolving again and a search for the name returning the app rather than its competitors.',
    },
    {
      q: 'Is PolyBuzz safe to use?',
      a: 'The service runs as it did before, with the same privacy policy. The new risk is that a sideloaded app receives no automatic updates, so security fixes only arrive when you install a newer file yourself.',
    },
  ],
};

export const alternatives = {
  meta: {
    title: 'Apps Like PolyBuzz — 5 Alternatives That Are Still on Google Play',
    description:
      'PolyBuzz is off both app stores. These AI character chat apps do the ' +
      'same job and can still be installed normally.',
  },
  h1: 'Apps like PolyBuzz',
  lede:
    'If you would rather not sideload anything, these are the closest apps ' +
    'that are still distributed normally. Check the store listing before you ' +
    'install — this category changes fast.',
  warning:
    'Before you pick one: <strong>nothing comes with you.</strong> Characters, chat history and ' +
    'membership all live on PolyBuzz\u2019s own servers, and no app here can read them. ' +
    'Moving across means starting from an empty account, rebuilding any character ' +
    'you made yourself, and paying separately if you were paying before. That is ' +
    'true of every app on this list, so it is worth being sure you want to move ' +
    'rather than just open polybuzz.ai in a browser.',
  after:
    'One habit worth keeping whichever you choose: these apps sit in the category ' +
    'both stores spent 2026 tightening the rules around, and listings in it move. ' +
    'Open the store page and check the app is still there and still updated before ' +
    'you put time into building an account inside it.',
  apps: [
    {
      id: 'character-ai',
      name: 'Character.AI',
      by: 'Character.AI',
      p: 'The biggest character library by a wide margin, and the most consistent writing. Its filter is stricter than PolyBuzz ever was, which is the main thing people complain about when they move across.',
      good: 'Size of the library, quality of replies',
      bad: 'Strictest content filter of the group',
    },
    {
      id: 'talkie',
      name: 'Talkie',
      by: 'SUBSUP',
      p: 'The closest thing to PolyBuzz in feel: character cards, images, voice, and a big library of user-made characters. If you want a straight swap, start here.',
      good: 'Closest match to the PolyBuzz experience',
      bad: 'Heavier monetisation than it first appears',
    },
    {
      id: 'emochi',
      name: 'Emochi',
      by: 'FlowGPT',
      p: 'Smaller and newer, but actively updated and still on Google Play. Worth a look if the big two feel too restrictive.',
      good: 'Lighter moderation than Character.AI',
      bad: 'Smaller character library',
    },
    {
      id: 'chai',
      name: 'Chai',
      by: 'Chai Research',
      p: 'Simple, fast, and built almost entirely on user-made bots. Its store status has been unstable through 2026, so check before you rely on it.',
      good: 'Fast, simple, lots of user bots',
      bad: 'Store availability has been inconsistent',
    },
    {
      id: 'polybuzz-web',
      name: 'The PolyBuzz website',
      by: 'Cloud Whale',
      p: 'Not an alternative so much as the obvious answer: polybuzz.ai still works, in any browser, with your existing account. Add it to your home screen and it behaves close enough to the app.',
      good: 'Your actual account, nothing to install',
      bad: 'No push notifications, browser-dependent',
    },
  ],
};

export const about = {
  meta: {
    title: 'About polybuzzapk.com',
    description: 'Who runs this site, what it hosts, and what it will not do.',
  },
  h1: 'About this site',
  body: [
    'polybuzzapk.com exists for one reason: PolyBuzz left both app stores in late 2026, and people on Android still need a way to install it.',
    'We host the original APK as the developer signed it. We do not repack it, we do not add anything to it, and we do not host modified builds that promise unlocked membership or free coins. A modified file cannot carry the developer’s signature, which means it cannot install over a copy from Google Play — and that is exactly the check we tell people to run.',
    'We also do not publish ways around the app’s content filter. It is a safety control, and the app is currently the subject of a lawsuit. If the restrictions do not suit you, the alternatives page lists apps that might.',
    'This site is not affiliated with PolyBuzz or Cloud Whale Interactive Technology LLC in any way. If you represent the developer and want the file removed, write to us and it comes down.',
  ],
};

export const contact = {
  meta: {
    title: 'Contact polybuzzapk.com',
    description: 'How to reach us about a broken link, a bad file, or a takedown.',
  },
  h1: 'Contact',
  body: [
    'Write to <a href="mailto:contact@polybuzzapk.com">contact@polybuzzapk.com</a>. One person reads it, usually within a day or two.',
  ],
  reasons: [
    { h: 'A file will not install', p: 'Tell us your Android version and what the error said. “App not installed” almost always means an existing copy with a different signature.' },
    { h: 'A link is broken', p: 'Send the page you were on and the link you clicked.' },
    { h: 'Takedown request', p: 'If you represent Cloud Whale Interactive Technology, say so and the file comes down. You do not need a lawyer to ask.' },
  ],
  note: 'There is no contact form here on purpose. A form means storing what you type on someone else’s server, and email does the same job.',
};

export const legal = {
  privacy: {
    meta: {
      title: 'Privacy Policy — polybuzzapk.com',
      description: 'What this site collects, which is close to nothing.',
    },
    h1: 'Privacy policy',
    updated: '11 December 2026',
    body: [
      '<strong>What we collect.</strong> Nothing you type, because there is nothing to type. There is no account, no form and no comment section.',
      '<strong>Server logs.</strong> Our host records standard request logs — IP address, time, page, user agent — the way every web server does. They are used to spot abuse and broken links, and nothing else.',
      '<strong>Cookies.</strong> One, and only if you use the dark/light switch. It stores your choice so the page does not flip back. It is kept in your own browser and never sent anywhere.',
      '<strong>Analytics.</strong> If analytics are running on this site, they are configured without cookies and without cross-site tracking.',
      '<strong>Third parties.</strong> We do not sell, share or trade anything, mostly because we do not have anything to trade.',
      '<strong>Children.</strong> This site is not aimed at children, and the app it writes about is not either.',
      'Questions go to <a href="mailto:contact@polybuzzapk.com">contact@polybuzzapk.com</a>.',
    ],
  },
  dmca: {
    meta: {
      title: 'DMCA — polybuzzapk.com',
      description: 'How to request removal of a file or a page.',
    },
    h1: 'DMCA and takedowns',
    updated: '11 December 2026',
    body: [
      'We host one application file, unmodified, for people who cannot reach its store listing. We make no ownership claim over it.',
      'If you own the rights to something on this site and want it gone, email <a href="mailto:contact@polybuzzapk.com">contact@polybuzzapk.com</a> with the URL, what it is, and a line confirming you hold the rights or act for whoever does.',
      'We do not argue about this. A credible request from the rights holder is acted on, usually the same day, and you will get a reply confirming it.',
    ],
  },
  disclaimer: {
    meta: {
      title: 'Disclaimer — polybuzzapk.com',
      description: 'What this site is and is not responsible for.',
    },
    h1: 'Disclaimer',
    updated: '11 December 2026',
    body: [
      'polybuzzapk.com is an independent site. It is not affiliated with, endorsed by, or connected to PolyBuzz or Cloud Whale Interactive Technology LLC. All trademarks belong to their owners.',
      'Installing applications from outside an app store is your decision and your responsibility. We publish the package name and file hash so you can verify what you are installing, and we recommend you actually check them — here and anywhere else.',
      'Information on this site is written in good faith and dated. Where something is not publicly confirmed, we say so rather than fill the gap with a guess. Nothing here is legal advice.',
    ],
  },
};

const PLAY_INSTALLER =
  'https://play.google.com/store/apps/details?id=com.wuliang.xapkinstaller';

/* The install guide gets its own page because "how to install xapk" is a
   thing people search on its own, and because the homepage should answer
   "where is the file" without turning into a manual.

   Kept deliberately short. Somebody reading this is stuck mid-install with a
   192 MB file already on their phone; they want the next tap, not an essay.
   The errors section is the one part worth its length, because it is the part
   a generic guide elsewhere cannot give - it names our file and our wrapper. */
export const howToInstall = {
  meta: {
    title: 'How to Install an XAPK File on Android — Step by Step',
    description:
      'An XAPK will not install by tapping it. Four steps, about two minutes, ' +
      'and what each error message means.',
  },
  h1: 'How to install an XAPK file on Android',
  lede:
    'Tapping the file does nothing, and that is not a broken download. Four ' +
    'steps, about two minutes, and you only ever do the first one once.',
  cta: {
    text: 'You need one free app from the Play Store, and nothing else:',
    label: 'Get XAPK Installer',
    href: PLAY_INSTALLER,
  },
  /* The owner's own screenshots, taken on his phone during a real install,
     cut together into one clip. Nothing here is a mock-up or a drawing.
     His profile photo was in the corner of the first shot and is painted
     over - it is his face and it has no business on a public page. */
  /* The filenames carry a version because the site sits behind Cloudflare,
     which caches images for four hours by default. Replacing the bytes under
     the same name left the old poster being served from cache while the new
     clip played underneath it. A new name is a new cache key, so a replacement
     is live everywhere the moment it deploys. Bump the number next time. */
  video: {
    src: '/install-xapk-v2.mp4',
    poster: '/install-xapk-v2.jpg',
    caption: 'The whole install, end to end. 33 seconds.',
  },
  sections: [
    {
      id: 'steps',
      title: 'The four steps',
      video: true,
      body: [
        '<strong>1. Install <a href="' + PLAY_INSTALLER + '" rel="noopener">XAPK Installer</a>.</strong> Free, from the Play Store, so nothing has to be allowed first.',
        '<strong>2. Download our file.</strong> It lands in your Downloads folder.',
        '<strong>3. Open XAPK Installer and pick the file there.</strong> Not by tapping the file itself — that is the step that fails.',
        '<strong>4. Tap install.</strong> Android asks for permission once, the first time. Allow it and the install runs.',
      ],
      callout:
        '<strong>Do not uninstall an older copy first.</strong> Installing over the top keeps your chats.',
    },
    {
      id: 'why',
      title: 'Why tapping the file does nothing',
      body: [
        'An <code>.apk</code> is one file holding one app. An <code>.xapk</code> is not an Android format at all — it is a wrapper holding several APKs that have to go in together. Ours holds four: the app, the arm64 processor libraries, and two small ones for text and screen resources.',
        'So Android answers a tap with <strong>“Can’t open file”</strong>. It is not refusing the app; it has been handed a wrapper it has no instructions for. Every site that mirrors this app gives you the same thing, because the developer publishes it as a bundle.',
      ],
    },
    {
      id: 'errors',
      title: 'What each error means',
      body: [
        '<strong>“Can’t open file” / “unsupported file type.”</strong> You tapped the <code>.xapk</code> directly. Open it from inside the installer.',
        '<strong>“App not installed.”</strong> A copy from somewhere else is already on the phone, signed with a different key. Uninstall that one first — and yes, that costs you its local data.',
        '<strong>“Problem parsing the package.”</strong> The download did not finish. Check the size against the download page.',
        '<strong>It refuses on an older phone.</strong> That is the 64-bit build meeting a 32-bit processor. Take the 32-bit file instead — it is an <code>.apkm</code>, which XAPK Installer does not read, so use <a href="https://f-droid.org/packages/com.aefyr.sai.fdroid/" rel="noopener">SAI</a> for that one.',
        '<strong>Play Protect warns you.</strong> It does that for anything installed outside the Play Store, genuine or not. It is a note about where the file came from, not about what is in it.',
      ],
    },
  ],
};
