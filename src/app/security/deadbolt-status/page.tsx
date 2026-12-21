import type { Metadata } from "next";
import Link from "next/link";
import { CompanyHeader, CompanyFooter } from "@/components/company/CompanySite";
import { SecurityContact } from "@/components/security/SecurityContact";
import { securityEmail } from "@/lib/security-services";
import styles from "../security.module.css";

export const metadata: Metadata = {
  title: "DeadBolt Watch public status",
  description: "Public reporting status for DeadBolt Watch: no installs are reporting yet, so there are no admission or refusal counts to show. Counts will only ever come from Watch installs whose owners opt in.",
  alternates: { canonical: "/security/deadbolt-status" },
  openGraph: { title: "DeadBolt Watch public status | NextEleven", description: "No installs reporting yet. No invented counts.", url: "/security/deadbolt-status", images: ["/security/opengraph-image"] },
};

export default function DeadBoltStatusPage() {
  return <>
    <a className="skip-link" href="#status-content">Skip to DeadBolt Watch status</a>
    <CompanyHeader />
    <main className={styles.main} id="status-content">
      <section className={styles.pricingHero}>
        <Link className={styles.back} href="/security">← Security engineering &amp; care</Link>
        <p className="section-label">DeadBolt Watch · Public status</p>
        <h1>No installs are <em>reporting yet.</em></h1>
        <p className={styles.lead}>DeadBolt is local-first: it runs in front of your agents, on your systems, and sends NextEleven no telemetry by default. So this page has no admission or refusal counts to show — and we will not invent any.</p>
        <p className={styles.heroNote}>Last updated December 17, 2026 · This date changes when the reporting state below changes, not on a schedule.</p>
      </section>

      <section className={styles.section} aria-labelledby="reporting-title">
        <div className={styles.sectionIntro}><p className="section-label">What is reporting</p><h2 id="reporting-title">The honest count is: none.</h2><p>Any number that ever appears here will come only from a DeadBolt Watch install whose owner has opted in to public reporting. Until the first one does, every count on this page stays empty.</p></div>
        <div className={styles.evidenceGrid}>
          <article><span className={styles.evidenceIndex}>Reporting installs</span><h3>None yet</h3><p>No Watch install is currently reporting aggregate counts to this page.</p></article>
          <article><span className={styles.evidenceIndex}>Admitted actions</span><h3>Not reported</h3><p>Actions a reporting install admitted through its gate. Nothing to total yet.</p></article>
          <article><span className={styles.evidenceIndex}>Refused actions</span><h3>Not reported</h3><p>Actions a reporting install refused before they ran. Nothing to total yet.</p></article>
        </div>
        <div className={styles.businessNote}><span aria-hidden="true">↳</span><p><strong>An empty page is the accurate page.</strong> A status page full of impressive numbers nobody can trace would be marketing, not evidence. When real installs report, their counts will be labeled with the period they cover and how many installs they came from.</p></div>
      </section>

      <section className={styles.section} aria-labelledby="optin-title">
        <div className={styles.sectionIntro}><p className="section-label">How reporting would work</p><h2 id="optin-title">Opt-in, aggregate, revocable.</h2></div>
        <div className={styles.fitGrid}>
          <article><h3>Watch customers</h3><p>Your weekly Witness evidence report — decisions, refusals and policy changes — is private to you by default. Public reporting is separate and only happens if you opt in, in writing, as part of your Watch agreement. You can withdraw that opt-in, and your install stops contributing to this page.</p></article>
          <article><h3>What would be shared</h3><p>Aggregate counts only: how many actions reporting installs admitted and refused over a stated period. Never prompts, keys, tool arguments, customer records, or anything that identifies your systems.</p></article>
          <article><h3>Self-hosted DeadBolt</h3><p>DeadBolt is free and open source, and it does not phone home. There is nothing to enable and no reporting switch to find. If you run it yourself and want your counts counted here, talk to us about Watch — that is the reporting path.</p></article>
          <article><h3>What the counts would mean</h3><p>Only actions routed through a reporting install&rsquo;s enforcement boundary are counted. An admission is a protected action the gate let run; a refusal is one it stopped first. Counts say nothing about actions that never reached the gate.</p></article>
        </div>
      </section>

      <section className={styles.agreement} aria-labelledby="next-title">
        <div><p className="section-label">Be the first install on this page</p><h2 id="next-title">Start with the review.<br />Then put the gate in.</h2><p>DeadBolt Watch ($299/month) follows a DeadBolt Install ($1,749). Most teams start with the $499 AI Spend-Leak Review to see what their agents can reach and spend.</p><a className="primary-action" href={securityEmail("DeadBolt Watch — project fit")}>Discuss Watch <span aria-hidden="true">↗</span></a></div>
        <ul>
          <li><strong>Inspect the gate first.</strong> <Link href="/deadbolt">DeadBolt is open source</Link> — read the code and its documented limits before you pay us anything.</li>
          <li><strong>See the full scope.</strong> <Link href={{ pathname: "/security/pricing", hash: "deadbolt-watch" }}>What Watch includes, and what it does not</Link>, in writing.</li>
          <li><strong>No social proof, on purpose.</strong> Until a customer opts in to reporting, this page stays empty — that is the standard we would want from anyone selling a security gate.</li>
        </ul>
      </section>
      <SecurityContact />
    </main>
    <CompanyFooter />
  </>;
}
