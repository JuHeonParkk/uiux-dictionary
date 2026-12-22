import styles from "./dictionary-loader.module.css";

function Page() {
  return (
    <>
      <path d="M0 28Q29 10 69 18Q72 19 72 22V92Q72 96 68 95Q30 88 0 104Z" fill="var(--color-paper)" stroke="var(--color-cloud)" />
      <path d="M0 28Q6 24 12 22V99L0 104Z" fill="var(--color-mist)" />
      <path d="M17 37Q28 33 39 33" stroke="var(--color-cobalt)" strokeWidth="5" strokeLinecap="round" />
      <path d="M17 50Q37 44 58 47M17 61Q37 55 58 58M17 72Q29 68 42 68" fill="none"
        stroke="var(--color-cloud)" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

export function DictionaryLoader({ startup = false }: { startup?: boolean }) {
  return (
    <div role="status" className={styles.screen} data-startup={startup || undefined}>
      <div className={styles.book} aria-hidden="true">
        <svg viewBox="0 0 176 128" className="w-full">
          <path d="M88 37Q57 18 9 26Q3 27 3 34V106Q3 113 10 112Q53 105 79 118Q88 123 97 118Q123 105 166 112Q173 113 173 106V34Q173 27 167 26Q119 18 88 37Z"
            fill="var(--color-cobalt)" />
          <path d="M88 34Q57 15 15 22Q10 23 10 28V100Q10 105 16 104Q58 98 88 113Q118 98 160 104Q166 105 166 100V28Q166 23 161 22Q119 15 88 34Z"
            fill="var(--color-focus-inverse)" />
          <path d="M130 94V123L139 116L148 123V94Z" fill="var(--color-mint)" />
          <g transform="translate(88 0) scale(-1 1)"><Page /></g>
          <g transform="translate(88 0)"><Page /></g>
        </svg>
        {[0, 1, 2].map((index) => (
          <svg key={index} viewBox="0 0 88 128" className={styles.leaf}>
            <Page />
          </svg>
        ))}
      </div>
      <div className="grid gap-2 text-center">
        <span className="type-wordmark" translate="no">UIlingo</span>
        <span className="type-small text-on-midnight-muted">사전을 펼치는 중…</span>
      </div>
    </div>
  );
}
