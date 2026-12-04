import { AppCategory, Language } from '../types';

export const CATEGORY_LABELS: Record<AppCategory, { km: string; en: string }> = {
  AI: { km: 'បញ្ញាសិប្បនិម្មិត (AI)', en: 'AI Assistant' },
  FinTech: { km: 'ហិរញ្ញវត្ថុឌីជីថល (FinTech)', en: 'Digital Finance' },
  '3D Game': { km: 'ហ្គេម 3D', en: '3D Game' },
  Productivity: { km: 'ផលិតភាពការងារ', en: 'Productivity' },
  Utility: { km: 'ឧបករណ៍ប្រើប្រាស់', en: 'Utility' },
  Other: { km: 'កម្មវិធីផ្សេងៗ', en: 'Application' },
};

export const UI_COPY: Record<
  Language,
  {
    navEcosystem: string;
    navApps: string;
    navCreator: string;
    manageBtn: string;
    bootTitle: string;
    bootSubtitle: string;
    bootButton: string;
    bootHint: string;
    skipIntro: string;
    replayIntro: string;
    heroKicker: string;
    heroHeading: string;
    heroLead: string;
    filterAll: string;
    appsSectionTitle: string;
    appsSectionSub: string;
    launchApp: string;
    editQuick: string;
    emptyAppsTitle: string;
    emptyAppsSub: string;
    manageModalTitle: string;
    manageModalSub: string;
    tabAdd: string;
    tabList: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldDesc: string;
    fieldDescPlaceholder: string;
    fieldCategory: string;
    fieldUrl: string;
    fieldUrlPlaceholder: string;
    addSubmit: string;
    saveChanges: string;
    cancelEdit: string;
    editBtn: string;
    deleteBtn: string;
    restoreDefaults: string;
    creatorKicker: string;
    creatorTitle: string;
    creatorBio: string;
    phoneLabel: string;
    copiedText: string;
    facebookBtn: string;
    footerLegal: string;
    urlError: string;
    nameError: string;
    closeBtn: string;
    appsCountLabel: (count: number) => string;
  }
> = {
  km: {
    navEcosystem: 'ប្រព័ន្ធអេកូឡូស៊ី',
    navApps: 'កម្មវិធី និងហ្គេម',
    navCreator: 'ទំនាក់ទំនងអ្នកបង្កើត',
    manageBtn: '⚙️ គ្រប់គ្រង / បន្ថែមកម្មវិធីថ្មី',
    bootTitle: 'TryPiseth Hub™',
    bootSubtitle: 'Official Ecosystem of TryPiseth.LLC • Cambodia',
    bootButton: '⚡ ចុចដើម្បីចូលទៅកាន់ TryPiseth Hub',
    bootHint: 'ចុចដើម្បីបើកសំឡេង PS1 Startup និងចូលទៅកាន់មជ្ឈមណ្ឌលកម្មវិធីផ្លូវការ',
    skipIntro: 'រំលងចលនា',
    replayIntro: 'ចាក់ PS1 Intro ឡើងវិញ',
    heroKicker: 'Official Ecosystem of TryPiseth.LLC • Cambodia',
    heroHeading: 'មជ្ឈមណ្ឌលប្រមូលផ្តុំកម្មវិធី និងហ្គេមផ្លូវការ TryPiseth Hub™',
    heroLead:
      'ស្វែងយល់ និងបើកប្រើប្រាស់ស្នាដៃបច្ចេកវិទ្យាឌីជីថលទាំងអស់របស់ TryPiseth ពីជំនួយការ AI ប្រព័ន្ធហិរញ្ញវត្ថុ D.F.T.C រហូតដល់ហ្គេម 3D ជំនាន់ថ្មីនៅកន្លែងតែមួយ។',
    filterAll: 'ទាំងអស់',
    appsSectionTitle: 'កម្មវិធី និងហ្គេមទាំងអស់',
    appsSectionSub: 'ជ្រើសរើសកម្មវិធីខាងក្រោមដើម្បីបើកដំណើរការភ្លាមៗ ឬចុចគ្រប់គ្រងដើម្បីបន្ថែម និងកែប្រែ Link។',
    launchApp: 'បើកដំណើរការ',
    editQuick: 'កែប្រែ',
    emptyAppsTitle: 'មិនទាន់មានកម្មវិធីក្នុងប្រភេទនេះទេ',
    emptyAppsSub: 'សូមប្តូរតម្រងប្រភេទ ឬបន្ថែមកម្មវិធីថ្មីតាមរយៈប៊ូតុងគ្រប់គ្រង។',
    manageModalTitle: 'គ្រប់គ្រង និងបន្ថែមកម្មវិធីថ្មី',
    manageModalSub: 'បន្ថែម កែប្រែ Link ឬលុបកម្មវិធីភ្លាមៗ (រក្សាទុកដោយស្វ័យប្រវត្តិក្នុង Browser)។',
    tabAdd: 'បន្ថែមកម្មវិធីថ្មី',
    tabList: 'បញ្ជីកម្មវិធីបច្ចុប្បន្ន',
    fieldName: 'ឈ្មោះកម្មវិធី / ហ្គេម',
    fieldNamePlaceholder: 'ឧ. PisethCloud™',
    fieldDesc: 'ការពិពណ៌នា',
    fieldDescPlaceholder: 'ពិពណ៌នាខ្លីអំពីមុខងារកម្មវិធី...',
    fieldCategory: 'ប្រភេទ',
    fieldUrl: 'Link URL',
    fieldUrlPlaceholder: 'https://example.com/',
    addSubmit: 'រក្សាទុក និងបន្ថែមកម្មវិធី',
    saveChanges: 'រក្សាទុកការកែប្រែ',
    cancelEdit: 'បោះបង់',
    editBtn: 'កែប្រែ',
    deleteBtn: 'លុប',
    restoreDefaults: 'ស្ដារកម្មវិធីដើមទាំង 4 ឡើងវិញ',
    creatorKicker: 'Creator Profile & Contact',
    creatorTitle: 'TryPiseth (Digital Creator & Developer in Cambodia)',
    creatorBio:
      'អ្នកបង្កើតមាតិកាឌីជីថល និងអ្នកអភិវឌ្ឍន៍កម្មវិធី AI ប្រព័ន្ធហិរញ្ញវត្ថុ និងហ្គេម 3D នៅកម្ពុជា។ ទំនាក់ទំនងសម្រាប់កិច្ចសហការ គម្រោងបច្ចេកវិទ្យា ឬការគាំទ្រប្រព័ន្ធអេកូឡូស៊ី TryPiseth.LLC។',
    phoneLabel: 'ហៅទូរសព្ទ ឬចុចចម្លងលេខ',
    copiedText: 'បានចម្លង',
    facebookBtn: 'Facebook Channel · mazerseth6769',
    footerLegal: '© 2026 TryPiseth.LLC • Cambodia. រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    urlError: 'សូមបញ្ចូល Link URL ត្រឹមត្រូវ (ចាប់ផ្តើមដោយ https:// ឬ http://)',
    nameError: 'សូមបញ្ចូលឈ្មោះកម្មវិធី',
    closeBtn: 'បិទ',
    appsCountLabel: (count: number) => `${count} កម្មវិធី`,
  },
  en: {
    navEcosystem: 'Ecosystem',
    navApps: 'Apps & Games',
    navCreator: 'Creator Contact',
    manageBtn: '⚙️ Manage & Add Apps',
    bootTitle: 'TryPiseth Hub™',
    bootSubtitle: 'Official Ecosystem of TryPiseth.LLC • Cambodia',
    bootButton: '⚡ ចុចដើម្បីចូលទៅកាន់ TryPiseth Hub',
    bootHint: 'Click to play PS1 startup audio and launch the official hub',
    skipIntro: 'Skip Intro',
    replayIntro: 'Replay PS1 Intro',
    heroKicker: 'Official Ecosystem of TryPiseth.LLC • Cambodia',
    heroHeading: 'Official Apps & 3D Games Ecosystem — TryPiseth Hub™',
    heroLead:
      'Explore and launch TryPiseth’s unified suite of digital products—from intelligent AI assistance and D.F.T.C digital finance to multiplayer 3D games—engineered in Cambodia.',
    filterAll: 'All Apps',
    appsSectionTitle: 'Ecosystem Catalog',
    appsSectionSub: 'Select any card to launch immediately, or open Manage & Add Apps to update links without touching code.',
    launchApp: 'Launch App',
    editQuick: 'Edit',
    emptyAppsTitle: 'No apps in this category yet',
    emptyAppsSub: 'Switch category filters or add a new application from the manager panel.',
    manageModalTitle: 'Manage & Add Apps',
    manageModalSub: 'Add new apps, edit live links, or remove entries instantaneously (saved locally).',
    tabAdd: 'Add New App',
    tabList: 'Installed Apps',
    fieldName: 'App / Game Name',
    fieldNamePlaceholder: 'e.g. PisethCloud™',
    fieldDesc: 'Description',
    fieldDescPlaceholder: 'Concise summary of what this app does...',
    fieldCategory: 'Category',
    fieldUrl: 'Link URL',
    fieldUrlPlaceholder: 'https://example.com/',
    addSubmit: 'Add Application',
    saveChanges: 'Save Changes',
    cancelEdit: 'Cancel',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    restoreDefaults: 'Restore Default 4 Apps',
    creatorKicker: 'Creator Profile & Contact',
    creatorTitle: 'TryPiseth (Digital Creator & Developer in Cambodia)',
    creatorBio:
      'Independent digital creator and software developer building AI tools, financial systems, and interactive 3D games in Cambodia under TryPiseth.LLC.',
    phoneLabel: 'Tap to call or copy number',
    copiedText: 'Copied',
    facebookBtn: 'Facebook Channel · mazerseth6769',
    footerLegal: '© 2026 TryPiseth.LLC • Cambodia. All rights reserved.',
    urlError: 'Please enter a valid URL starting with https:// or http://',
    nameError: 'Please enter an application name',
    closeBtn: 'Close',
    appsCountLabel: (count: number) => `${count} Apps`,
  },
};
