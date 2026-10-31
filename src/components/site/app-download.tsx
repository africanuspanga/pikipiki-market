import { T } from "./language";

function AndroidLogo() {
  return <svg viewBox="0 0 32 24" fill="currentColor" aria-hidden="true" className="h-7 w-9 shrink-0">
    <path d="m7.6 3.4-2-3 .9-.6 2.1 3.1A17 17 0 0 1 16 1.2a17 17 0 0 1 7.4 1.7L25.5-.2l.9.6-2 3A15.8 15.8 0 0 1 32 17H0A15.8 15.8 0 0 1 7.6 3.4Z" />
    <circle cx="8.5" cy="10.5" r="1.4" fill="#123cb0" /><circle cx="23.5" cy="10.5" r="1.4" fill="#123cb0" />
  </svg>;
}

export function AppDownload() {
  return <section id="app-download" aria-labelledby="app-download-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
    <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-7 sm:p-12">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-ignite" />
      <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:gap-16 lg:text-left">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal"><T>PikiPiki Market on Android</T></p>
          <h2 id="app-download-heading" className="mt-3 font-display text-4xl font-bold uppercase leading-tight text-bone sm:text-5xl"><T>Your next bike. On your phone.</T></h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-mute"><T>Browse motorcycles, compare prices and find spare parts in English or Kiswahili. No account needed to browse.</T></p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-3">
          <a href="/downloads/pikipiki-market-1.0.0.apk" download="pikipiki-market-1.0.0.apk" type="application/vnd.android.package-archive" className="inline-flex items-center justify-center gap-4 rounded-2xl bg-royal px-7 py-5 text-base font-bold text-white transition hover:bg-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"><AndroidLogo /><T>Download for Android</T></a>
          <p className="text-xs text-mute"><T>Android 7.0+ · 51 MB · Version 1.0.0</T></p>
          <p className="max-w-xs text-center text-xs leading-relaxed text-mute"><T>Open the downloaded APK to install. Internet connection required.</T></p>
        </div>
      </div>
    </div>
  </section>;
}
