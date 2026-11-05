/* Site content and links. Edit here; the markup picks these up automatically.
   Exposes window.SiteData. */
(function () {
  window.SiteData = {
    githubs: [
      { label: 'GitHub · mohakdev1220', url: 'https://github.com/mohakdev1220' },
      { label: 'GitHub · mohakchoubey', url: 'https://github.com/mohakchoubey' }
    ],

    toolsUrl: 'https://mohaktools.com/tools/',
    experimentsUrl: 'https://mohakdev1220.github.io/experiments',

    projects: [
      { name: 'Track', cat: 'Analytics', url: 'https://track.mohaktools.com',
        desc: 'A daily tracker for habits, goals, study and deep-work sessions, with charts. Export as JSON, PDF, CSV or text.' },
      { name: 'Nexus OS', cat: 'Productivity', url: 'https://mohakdev1220.github.io/personel_os/',
        desc: 'One dashboard for tasks, notes, a journal, planner, habits, goals, gym log, files, PDF tools and an AI chatbot.' },
      { name: 'FinFlow', cat: 'Finance', url: 'https://mohakdev1220.github.io/finance',
        desc: 'Transactions, monthly budgets, analytics, an EMI calculator, and CSV import and export.' },
      { name: 'Sutra', cat: 'Education', url: 'https://mohakdev1220.github.io/formulas/',
        desc: 'A searchable reference of NCERT Class 6 to 12 formulas, with typeset maths and a breakdown of each symbol.' },
      { name: 'Facts', cat: 'Education', url: 'https://interesting-fact.github.io/',
        desc: 'About 570 facts on space, animals, aviation, history, food and more, arranged by topic.' },
      { name: 'Telebey', cat: 'Social', url: 'https://mohakdev1220.github.io/telebey',
        desc: 'Real-time messaging with group chats, reactions, saved messages, Google sign-in and phone OTP login.' },
      { name: 'Daily Echo', cat: 'Productivity', url: 'https://mohakdev1220.github.io/dailyecho',
        desc: 'A private journal for notes and memories. Keep entries on your device, or sign in with Google to sync.' },
      { name: 'Chrome Portal', cat: 'Utility', url: 'https://mohakdev1220.github.io/chromeportal',
        desc: 'Organise your favourite sites into folders and shortcuts. No login needed; Google sign-in is optional.' },
      { name: 'StudioSearch', cat: 'Utility', url: 'https://mohakdev1220.github.io/youtube-search/',
        desc: 'Search YouTube, YouTube Music and Shorts from a plain page that skips the homepage feed.' },
      { name: 'MohakTube', cat: 'Media', url: 'https://mohakchoubey.github.io/mohaktube/',
        desc: "A video site for my YouTube videos, played through YouTube's own embed so nothing is re-hosted." }
    ],

    tools: [
      { name: 'Calculators', count: 34, notch: 62,
        desc: 'Scientific, EMI, SIP, income tax, GST, BMI, age and date calculators.',
        examples: 'Loan EMI · GST · Income Tax' },
      { name: 'Developer tools', count: 30, notch: 50,
        desc: 'JSON formatter, regex tester, Base64, JWT decoder, hashes and colour tools.',
        examples: 'JSON · Regex · UUID' },
      { name: 'Text tools', count: 26, notch: 70,
        desc: 'Word counter, case converter, diff checker, readability score and find and replace.',
        examples: 'Word Counter · Diff · Slug' },
      { name: 'Everyday utilities', count: 23, notch: 40,
        desc: 'Password generator, QR codes, image tools, PDF merge and split, and a random picker.',
        examples: 'Password · QR · PDF Merge' },
      { name: 'Converters', count: 20, notch: 58,
        desc: 'Units, live currency rates, time zones, data storage and number systems.',
        examples: 'Currency · Length · Weight' },
      { name: 'Time &amp; productivity', count: 17, notch: 48,
        desc: 'Pomodoro, stopwatch, alarm, habit tracker, to-do list and a meeting planner.',
        examples: 'Pomodoro · Habits · Alarm' }
    ],

    experiments: [
      { name: 'Visualisations', desc: 'Solar system, rain, proximity' },
      { name: 'Games', desc: 'Projectile physics, BMW REVV' },
      { name: 'Camera AI', desc: 'Mood mirror, study helper' },
      { name: 'WebRTC', desc: 'Browser-to-browser chat' }
    ]
  };
})();
