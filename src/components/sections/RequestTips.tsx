import Image from "next/image";
import Link from "next/link";
import { requestTips } from "@/lib/content";
import styles from "./RequestTips.module.css";

function Check() {
  return (
    <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Before You Write: a photo with a small Try It card over it, and the four
 * details of a good request as a checklist beside it.
 */
export function RequestTipsPractice() {
  return (
    <div className={styles.practice}>
      <figure className={styles.media}>
        <Image
          src="/images/people/team-tablet-review.webp"
          alt="Two planners reading a request together on a tablet"
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className={styles.photo}
        />
        <Link href="/assist#describe" className={styles.overlay}>
          <span className={styles.overlayTitle}>Try It With Assist</span>
          <span className={styles.overlayLink}>Describe Your Event →</span>
        </Link>
      </figure>

      <div className={styles.detail}>
        <h3 className={styles.detailTitle}>A Clear Request, in Four Details</h3>
        <p className={styles.detailBody}>
          Write it the way you would tell a colleague. Assist reads the details, and each venue sees exactly what it
          needs to reply.
        </p>
        <p className={styles.listLabel}>What to Include</p>
        <ul className={styles.checks}>
          {requestTips.map((t) => (
            <li key={t.title} className={styles.checkItem}>
              <Check />
              <div>
                <span className={styles.checkTitle}>{t.title}</span>
                <span className={styles.checkBody}>{t.body}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
