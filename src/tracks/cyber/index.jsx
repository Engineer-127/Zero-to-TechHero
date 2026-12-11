import { PHASES, R, WEEKS, LIB } from "./roadmap.js";
import p1 from "./lessons/p1.js";
import p2 from "./lessons/p2.js";
import p3 from "./lessons/p3.js";
import p4 from "./lessons/p4.js";
import p5 from "./lessons/p5.js";
import p6 from "./lessons/p6.js";
import p7 from "./lessons/p7.js";
import p8 from "./lessons/p8.js";
import p9 from "./lessons/p9.js";

const STEPS = [
  { name: "Set up", desc: "Law, ethics, the hacker mindset, and a safe legal lab on your own machine.", phase: "Phases 1–2", c: "#D1453B" },
  { name: "Recon", desc: "Networking, Linux, OSINT, scanning and enumeration of authorised targets.", phase: "Phases 2–3", c: "#C2690A" },
  { name: "Break in", desc: "Web hacking, system exploitation, privilege escalation and Active Directory.", phase: "Phases 4–6", c: "#5C9A12" },
  { name: "Wireless & mobile", desc: "Wi-Fi attacks on your own network, and Android & iOS app hacking.", phase: "Phases 7–8", c: "#0A8CB0" },
  { name: "Report & grow", desc: "A full capstone engagement, a professional report, certifications and the job.", phase: "Phase 9", c: "#C13584" },
];

function CyberMap() {
  return (
    <div className="mern-map">
      <div className="lab-note" role="note">
        <b>⚖ The one rule, on every step:</b> only ever test systems you own or are given written permission to test.
        Everything in this path happens on your own lab VMs and devices, official training labs (TryHackMe, Hack The Box,
        PortSwigger, OWASP MAS), or in-scope bug-bounty targets. Unauthorised access to any other system is a crime.
      </div>
      <div className="flow flow5" role="list" aria-label="The ethical hacking journey">
        {STEPS.map((s, i) => (
          <div className="flow-step" role="listitem" key={s.name} style={{ "--pc": s.c }}>
            <div className="flow-card">
              <span className="flow-letter" aria-hidden="true">{i + 1}</span>
              <div className="flow-text">
                <b>{s.name}</b>
                <span>{s.desc}</span>
                <em>{s.phase}</em>
              </div>
            </div>
            {i < STEPS.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <div className="foundation">
        <b>Hands-on at every step, and legal at every step</b>
        <span>You learn to attack real systems, web apps, machines, Active Directory, Wi-Fi and mobile apps, on targets you own or are authorised to test, and pair each attack with the fix. Foundations: law &amp; ethics, a safe lab, networking &amp; Linux (Phases 1–2), building to a full capstone and a career.</span>
      </div>
    </div>
  );
}

const GLOSSARY = [
  ["Ethical hacker", "Someone who tests systems for weaknesses with the owner's written permission, to help fix them."],
  ["Authorisation", "Written permission from the owner to test a system. Without it, testing is a crime."],
  ["Scope", "The exact systems you're allowed to test. Everything else is off-limits."],
  ["Red team", "The offensive side: simulating attacks to find weaknesses (with permission)."],
  ["Vulnerability", "A weakness in a system that could be exploited."],
  ["Exploit", "Code or steps that take advantage of a vulnerability."],
  ["Payload", "What an exploit delivers or runs after it succeeds, often a shell."],
  ["CVE", "A public identifier for a specific known vulnerability."],
  ["CIA triad", "Confidentiality, Integrity, Availability: the three core goals of security."],
  ["Lab / VM", "Virtual machines (and emulators/devices) you own and may freely attack."],
  ["Kali Linux", "A Linux system preloaded with security tools, used as the attacker machine."],
  ["Reconnaissance", "Gathering information about a target before testing it."],
  ["OSINT", "Open-Source Intelligence: information gathered from public sources."],
  ["Enumeration", "Investigating a service in depth to find what it exposes."],
  ["Port", "A numbered 'door' on a machine where a service listens (80 = web, 22 = SSH)."],
  ["Nmap", "The standard tool for scanning hosts, ports and services."],
  ["OWASP Top 10", "The industry's list of the most common web application security risks."],
  ["SQL injection", "Tricking a database by injecting input that changes a query's meaning."],
  ["XSS", "Cross-site scripting: injecting script that runs in another user's browser."],
  ["IDOR / BOLA", "Accessing other users' data by changing an id, when the server doesn't check ownership. The top API/mobile-backend bug."],
  ["Privilege escalation", "Turning low-level access into full admin/root control."],
  ["Shell", "Interactive command-line access to a machine."],
  ["Hash", "A one-way scramble of data; passwords should be stored as salted hashes."],
  ["MFA", "Multi-factor authentication: a second factor beyond a password."],
  ["Least privilege", "Giving each user or program only the access it needs. A core defence."],
  ["Active Directory", "Microsoft's system for managing users and computers across an organisation. The backbone of most enterprise networks."],
  ["MITRE ATT&CK", "A shared catalogue of attacker techniques, used to map and communicate findings."],
  ["WPA2 / WPA3", "The modern Wi-Fi encryption standards; WPA3 resists the offline key-cracking that WPA2 allows."],
  ["Monitor mode", "A wireless-adapter mode that captures all nearby Wi-Fi frames, used for wireless recon (your own airspace only)."],
  ["Evil twin", "A rogue access point impersonating a trusted Wi-Fi name so devices connect to the attacker."],
  ["Deauthentication", "Forged frames that knock clients off legacy Wi-Fi; mitigated by 802.11w and WPA3."],
  ["APK", "The package format of an Android app; it can be decompiled and inspected (on apps you own)."],
  ["MASVS / MASTG", "OWASP's mobile security verification standard and testing guide: what secure means and how to test it."],
  ["Frida / objection", "Dynamic instrumentation tools that hook into a running mobile app to inspect and change its behaviour."],
  ["Certificate pinning", "A mobile defence where the app accepts only expected TLS certificates, resisting traffic interception."],
  ["Keychain / Keystore", "The iOS and Android system stores for secrets and keys, hardware-backed where available."],
  ["Jailbreak / root", "Removing a device's restrictions; used only on a test device you own to inspect and instrument apps."],
  ["Bug bounty", "A program that authorises testing of specified (in-scope) systems for rewards."],
  ["Safe harbour", "A promise not to take legal action against good-faith, in-scope researchers."],
  ["CTF", "Capture the Flag: a legal security puzzle competition for practice."],
];

export default {
  id: "cyber",
  label: "Ethical Hacking & Cyber Security",
  shortLabel: "Cyber Security",
  title: "Zero to Ethical Hacker",
  storageKey: "zero-to-ethical-hacker-v1",
  lede: "A hands-on ethical-hacking path: you learn to break into systems, web apps, networks and mobile devices, the way an attacker does, so you understand security for real. From your first legal lab you move through networking and Linux, reconnaissance, web application hacking, system exploitation and privilege escalation, Windows and Active Directory, wireless hacking, and a full phase on mobile, Android and iOS app hacking plus the APIs behind them, then a complete capstone engagement and a career plan. Every attack is done in a legal lab and paired with its fix. The rule throughout: only ever test systems you own or have written permission to test.",
  banner: "This path is strictly ethical and legal. You only ever practise on systems, apps and devices you own (your own lab VMs, emulators and phones), on official training platforms (TryHackMe, Hack The Box, PortSwigger, OWASP MAS, VulnHub), or on in-scope bug-bounty targets. Accessing, scanning or attacking any other system, network, app or device without written permission is a crime, including under India's IT Act, 2000 and the US CFAA. This roadmap teaches hacking to build skilled, responsible security professionals; it will not help anyone attack systems they are not authorised to test.",
  pace: [
    ["Steady", "119 days", "about 1.5 hours a day, one lesson a day"],
    ["Deep", "~24 weeks", "add extra lab machines, CTFs and a hands-on certification alongside"],
  ],
  mapTitle: "The ethical-hacking journey",
  mapIntro: "You learn to attack like a professional, set up, recon, break in, go wireless and mobile, always inside an authorised scope and always paired with the fix, building toward a full capstone engagement and an offensive-security career.",
  Map: CyberMap,
  glossary: GLOSSARY,
  bankHint: 'Every interview question from every lesson, with model answers. Filter by phase or search a topic like "IDOR/BOLA", "Kerberoasting", "WPA3" or "MASVS".',
  doneMessage: "Keep practising legally: CTFs, retired boxes, your certification, and in-scope bug bounties. Stay in scope, always, for your whole career.",
  rules: [
    ["Authorisation first, always.", "Only ever test systems, apps and devices you own or have written permission to test. This is the whole job and the law."],
    ["Learn the fix, not just the flaw.", "For every attack, write the prevention. A hacker who can also explain the fix is worth far more."],
    ["Build and break your own lab.", "Your VMs, your AD domain, your emulators and spare phones are unlimited legal targets. Snapshot, break, restore, repeat."],
    ["Document everything.", "Reproducible notes become reports and prove you stayed in scope."],
    ["Practise hands-on, every day.", "Reading about an exploit is not the skill. Running it in a legal lab, and then closing it, is."],
    ["Stay in scope on real targets.", "On bug-bounty programs, test only in-scope assets under their rules. Out-of-scope is a crime."],
  ],
  PHASES,
  WEEKS,
  R,
  LIB,
  LESSONS: { ...p1, ...p2, ...p3, ...p4, ...p5, ...p6, ...p7, ...p8, ...p9 },
};
