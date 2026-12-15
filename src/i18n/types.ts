export interface LocaleDict {
  readonly lang: string;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly ogTitle: string;
    readonly ogDescription: string;
  };
  readonly brand: {
    readonly name: string;
    readonly version: string;
  };
  readonly nav: {
    readonly links: ReadonlyArray<{ readonly label: string; readonly href: string }>;
    readonly cta: string;
    readonly themeLabel: string;
    readonly menuLabel: string;
    readonly langBadge: string;
    readonly skipToContent: string;
  };
  readonly hero: {
    readonly badge: string;
    readonly headline: string;
    readonly subheadline: string;
    readonly waitlistMicrocopy: string;
    readonly windowsCtaDesktop: string;
    readonly windowsCtaMobilePrefix: string;
    readonly windowsCtaMobileLink: string;
    readonly windowsPendingNote: string;
    readonly windowsInstallNote: string;
    readonly frameTitle: string;
    readonly screenshotAlt: string;
    readonly androidBadgeTitle: string;
    readonly androidBadgeStatus: string;
    readonly androidBadgeHint: string;
  };
  readonly waitlist: {
    readonly emailLabel: string;
    readonly placeholder: string;
    readonly submit: string;
    readonly submitting: string;
    readonly invalidEmail: string;
    readonly previewSuccess: string;
    readonly liveSuccess: string;
    readonly errorGeneric: string;
  };
  readonly trustStrip: ReadonlyArray<{
    readonly title: string;
    readonly desc: string;
    readonly icon: 'hard-drive' | 'user-x' | 'eye-off' | 'sparkles';
  }>;
  readonly problemSolution: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly problemLabel: string;
    readonly solutionLabel: string;
    readonly items: ReadonlyArray<{
      readonly problem: string;
      readonly solutionTitle: string;
      readonly solution: string;
    }>;
  };
  readonly features: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: ReadonlyArray<{
      readonly title: string;
      readonly desc: string;
      readonly disclaimer?: string;
      readonly icon: 'wallet' | 'bell' | 'lightbulb' | 'bar-chart' | 'file-spreadsheet' | 'book-open' | 'landmark' | 'target' | 'trending-up' | 'cloud';
      readonly tag: string;
    }>;
  };
  readonly showcase: {
    readonly eyebrow: string;
    readonly title: string;
    readonly tabs: ReadonlyArray<{
      readonly id: string;
      readonly label: string;
      readonly caption: string;
      readonly frameTitle: string;
      readonly alt: string;
    }>;
    readonly androidSlot: {
      readonly badge: string;
      readonly title: string;
      readonly desc: string;
      readonly previewRows: ReadonlyArray<{ readonly label: string; readonly value: string }>;
    };
  };
  readonly privacy: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly points: ReadonlyArray<{ readonly title: string; readonly desc: string }>;
    readonly diagram: {
      readonly title: string;
      readonly steps: ReadonlyArray<{
        readonly label: string;
        readonly sub: string;
        readonly status: string;
      }>;
      readonly note: string;
    };
  };
  readonly howItWorks: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly steps: ReadonlyArray<{
      readonly step: string;
      readonly title: string;
      readonly desc: string;
    }>;
  };
  readonly roadmap: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly items: ReadonlyArray<{
      readonly badge: string;
      readonly status: string;
      readonly title: string;
      readonly desc: string;
      readonly highlight: boolean;
    }>;
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly title: string;
    readonly items: ReadonlyArray<{ readonly q: string; readonly a: string }>;
  };
  readonly closingCta: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly note: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly versionLabel: string;
    readonly navTitle: string;
    readonly legalTitle: string;
    readonly privacyLinkLabel: string;
    readonly creditsLinkLabel: string;
    readonly madeByPrefix: string;
    readonly disclaimer: string;
  };
  readonly privacyPage: {
    readonly title: string;
    readonly description: string;
    readonly backLabel: string;
    readonly heading: string;
    readonly updated: string;
    readonly sections: ReadonlyArray<{ readonly title: string; readonly body: string }>;
  };
  readonly creditsPage: {
    readonly title: string;
    readonly description: string;
    readonly heading: string;
    readonly makerTitle: string;
    readonly makerBody: string;
    readonly assetsTitle: string;
    readonly assetsIntro: string;
    readonly assets: ReadonlyArray<{
      readonly name: string;
      readonly role: string;
      readonly author: string;
      readonly license: string;
      readonly href: string;
    }>;
    readonly screenshotNote: string;
  };
}
