/* Cyber Phase 8: Mobile Hacking - Android & iOS (Weeks 14-15)
   Hands-on mobile app security on apps and devices you own or are authorised to test,
   grounded in OWASP MASVS/MASTG. Every attack is paired with its defence.
   Only ever test apps and devices you own or have written permission to test. */
export default {

/* ---------- Week 14: Android app hacking ---------- */
"w14-1": {
 m: "Your phone is a computer full of secrets. Mobile app security is where a lot of that data leaks.",
 e: "Mobile apps handle sensitive data and run on devices people carry everywhere, so their security matters. OWASP's Mobile Application Security project gives you the map: MASVS (the verification standard, what 'secure' means) and MASTG (the testing guide, how to check). The key risk areas are insecure data storage, weak transport security, poor authentication and session handling, and platform misuse. Today you learn the landscape and the standard you'll test against, so every later day has a reference point and a defence.",
 k: ["OWASP MASVS = what a secure mobile app must do; MASTG = how to test it", "Core risks: insecure storage, weak transport, poor auth, platform misuse", "Mobile adds device loss, untrusted networks and a shared OS to the threat model", "The backend API is usually the bigger attack surface, treat both", "Defences map directly to MASVS controls"],
 t: ["Skim the OWASP MASVS control groups and MASTG structure", "List the main mobile risk categories in your own words", "Explain why a lost/stolen device changes the threat model", "Note which risks live in the app vs the backend API", "Write the one-line definition of MASVS and MASTG you'll reuse"],
 note: "Test mobile apps only if you own them or are authorised, on devices or emulators you control.",
 q: [["What are the main mobile application security risks?", "Insecure data storage (unprotected secrets/PII on the device), insecure transport (missing or weak TLS), weak authentication and session handling, and platform misuse (excess permissions, insecure IPC, exposed components), as catalogued by OWASP MASVS."],
     ["What's the difference between MASVS and MASTG?", "MASVS is the Mobile Application Security Verification Standard, the requirements that define a secure app; MASTG is the Mobile Application Security Testing Guide, the detailed techniques and test cases for verifying those requirements."]],
 x: ["Assuming mobile apps are safe because they run in a sandbox", "Testing apps you don't own"],
 d: "You can describe the mobile risk landscape and what MASVS/MASTG are for.",
 min: 50
},
"w14-2": {
 m: "Set up a legal Android lab, and learn an app's anatomy, before you test anything.",
 e: "You test on your own ground: an Android emulator (Android Studio AVD or Genymotion) or a spare device you own, plus deliberately vulnerable apps built for learning (DIVA, InsecureBankv2, and the OWASP MAS crackmes). Then you learn APK anatomy: the manifest (which declares components and permissions), activities, services, broadcast receivers and content providers, and the idea of exported components. Knowing the structure is what makes every finding later make sense, and the first defence (least-privilege permissions, don't export what you don't need) falls straight out of it.",
 k: ["Lab: Android emulator (AVD/Genymotion) or a spare device you own", "Practice targets: DIVA, InsecureBankv2, OWASP MAS crackmes (built to be hacked)", "APK contains the manifest, DEX code, resources and native libs", "Components: activities, services, receivers, content providers; some exported", "Defence first principle: least-privilege permissions, export nothing needless"],
 t: ["Install Android Studio and create an emulator (or use a spare device you own)", "Install a deliberately vulnerable app (e.g. DIVA or InsecureBankv2)", "Unzip an APK you own and read its AndroidManifest components/permissions", "List which components are exported and why that matters", "Explain the least-privilege permission principle"],
 note: "Install vulnerable practice apps only on an emulator or a device you own and keep isolated. Never test an app you are not authorised to test.",
 q: [["What are the four Android component types, and why do exported ones matter?", "Activities, services, broadcast receivers and content providers; an exported component can be invoked by other apps, so an exported component that performs sensitive actions without checks is a common vulnerability (improper platform usage)."],
     ["Why build your mobile lab on an emulator or a device you own?", "So all testing stays legal and contained: you fully control the app and device, can reset state freely, and never touch systems or data you aren't authorised to test."]],
 x: ["Testing on a device with your real personal data and accounts", "Requesting or granting every permission 'to be safe'"],
 d: "You have a working, legal Android lab and can read an APK's structure and permissions.",
 min: 70
},
"w14-3": {
 m: "Static analysis reads the app without running it, and apps leak more in their code than developers expect.",
 e: "Static analysis means examining the APK's decompiled code and resources for problems: hardcoded secrets (API keys, passwords), debug flags left on, insecure configuration, and sensitive logic you can read. Tools like jadx (decompile to readable Java), apktool (rebuild resources/manifest) and MobSF (an automated scanner) make this fast. On a vulnerable practice app you own, you find the planted secrets and misconfigurations, then write the defence: keep secrets off the client, strip debug code, and don't rely on client-side checks.",
 k: ["Static analysis = inspect the app's code/resources without executing it", "jadx decompiles DEX to readable Java; apktool unpacks resources/manifest", "MobSF automates a static scan and flags common issues", "Common finds: hardcoded secrets, debug flags, insecure config, dead endpoints", "Defence: no secrets on the client; strip debug; never trust client-side checks"],
 t: ["Decompile a vulnerable practice app you own with jadx", "Search the code for hardcoded secrets, keys or credentials", "Run MobSF's static scan on the same APK and read the report", "Check the manifest for debuggable/backup flags and exported components", "For each finding, write the defence (where the secret/check belongs instead)"],
 note: "Decompile and analyse only apps you own or are authorised to test.",
 q: [["Why are hardcoded secrets in a mobile app a serious issue?", "Anyone can decompile the app and read them, so keys, passwords or tokens shipped in the client are effectively public; secrets must live on the server, with the app obtaining short-lived, scoped tokens at runtime."],
     ["Why can't client-side security checks be trusted?", "Because the attacker controls the device and can decompile, patch or instrument the app to bypass any client-side check; security decisions must be enforced server-side, the client check is only a convenience."]],
 x: ["Treating a client-side check or obfuscation as real protection", "Analysing an app you have no authorisation to test"],
 d: "You can statically analyse an APK you own and turn findings into concrete defences.",
 min: 70
},
"w14-4": {
 m: "The most common mobile bug is boring and dangerous: sensitive data sitting unprotected on the device.",
 e: "Apps often save data locally, in SharedPreferences, SQLite databases, files, or external storage, and too often that includes secrets or personal data in plain text. On a lost or stolen device, or one with malware, that data is readable. Today, on a practice app you own, you inspect its storage, find what it leaves exposed, and learn the defences: store as little as possible, use the Android Keystore for keys, encrypt sensitive data, and never put secrets on world-readable external storage. This single class of bug (MASVS-STORAGE) causes a large share of real mobile breaches.",
 k: ["Local storage: SharedPreferences, SQLite, internal files, external storage", "Sensitive data in plaintext is readable on a lost/stolen or malware-hit device", "External storage is world-readable, never put secrets there", "Android Keystore stores keys in hardware-backed, non-exportable form", "Defence: minimise stored data, encrypt it, use Keystore, avoid external storage"],
 t: ["On a practice app you own, trigger it to save data, then inspect its files", "Read its SharedPreferences and SQLite DB for plaintext secrets/PII", "Note anything written to external (shared) storage", "Explain how the Android Keystore protects keys", "Write the storage-hardening recommendations for each finding"],
 note: "Inspect app storage only on apps and devices you own or are authorised to test.",
 q: [["Why is insecure local storage especially risky on mobile?", "Phones are easily lost, stolen or examined; if sensitive data or secrets are stored unencrypted, anyone with the device (or malware on it) can read them, so sensitive data must be minimised and encrypted, with keys in the Keystore."],
     ["What is the Android Keystore and why use it?", "A system service that stores cryptographic keys in a hardware-backed, non-exportable way so the app can use a key without ever reading its raw bytes, protecting keys even if the device's storage is dumped."]],
 x: ["Storing secrets or PII in plaintext SharedPreferences or on external storage", "Rolling your own crypto instead of using the Keystore and platform APIs"],
 d: "You can find insecure data storage in an app you own and specify the storage defences.",
 min: 65
},
"w14-5": {
 m: "Most of a mobile app's real logic is on the server. To see it, you intercept the app's traffic.",
 e: "Setting up an intercepting proxy (Burp Suite) between a device/emulator you own and the network lets you read and modify the API calls the app makes, the same requests you learned to test in the web phase. You install your proxy's CA on your own test device to see HTTPS traffic. You'll meet certificate pinning, which an app uses to refuse unexpected certificates; on a lab app you own you learn how testers handle pinning and, crucially, why pinning plus proper TLS is the correct defence that makes a real attacker's job much harder.",
 k: ["An intercepting proxy (Burp) reveals and lets you modify the app's API calls", "Install your proxy CA on your OWN test device to inspect HTTPS", "The backend API is often the biggest attack surface, test it like a web app", "Certificate pinning makes the app reject unexpected certs (a good defence)", "Defence: enforce TLS, pin certificates, and validate everything server-side"],
 t: ["Configure Burp as a proxy for your emulator/own device", "Install the Burp CA on your own test device and capture HTTPS traffic", "Map the app's API endpoints and the data they send", "Identify whether the app uses certificate pinning", "Note which web-phase tests (auth, IDOR/BOLA) apply to these APIs"],
 note: "Proxy and inspect traffic only from apps and devices you own or are authorised to test. Installing a CA is done only on your own test device.",
 q: [["Why is the backend API the biggest part of mobile security testing?", "Because the app is mostly a client to server-side logic; authentication, authorisation and data handling happen in the API, so API flaws (like broken object-level authorisation / IDOR) are where the serious, exploitable issues usually are."],
     ["What is certificate pinning and is it a vulnerability?", "Pinning makes an app accept only specific, expected TLS certificates, so it resists interception by a rogue CA; it is a defence, not a flaw, testers bypass it in their own lab to inspect traffic, but for production it should be kept and paired with proper TLS."]],
 x: ["Treating pinning as the only defence and skipping server-side checks", "Intercepting traffic from apps or users you aren't authorised to test"],
 d: "You can intercept and read an owned app's API traffic and explain pinning as a defence.",
 min: 70
},
"w14-6": {
 m: "Dynamic instrumentation lets you watch and change an app as it runs, the most powerful mobile testing skill.",
 e: "Dynamic analysis runs the app and observes or alters its behaviour live. Frida and objection let you, on a lab app you own, hook functions, inspect arguments, and, for testing, bypass client-side protections like root detection or certificate pinning to reach the logic underneath. The point is understanding: these client-side defences slow an attacker but can't be trusted alone, which is exactly why real security must be enforced server-side. You pair every bypass with its correct defensive conclusion.",
 k: ["Dynamic analysis observes/alters the running app (Frida, objection)", "Hooking lets you inspect and change function calls at runtime", "Testers bypass root detection / pinning in a lab to reach the logic", "This proves client-side defences are speed bumps, not real security", "Defence: enforce security server-side; use pinning/root-checks as defence-in-depth"],
 t: ["On a lab app you own, attach Frida/objection to the running process", "Inspect a function's arguments or return value with a hook", "Demonstrate (on your lab app) bypassing a client-side check", "Explain why this proves security must be server-side", "List the client-side protections worth keeping as defence-in-depth"],
 note: "Instrument only apps and devices you own or are authorised to test, in your isolated lab.",
 q: [["What is Frida and why is it central to mobile testing?", "A dynamic instrumentation toolkit that injects into a running app to hook, inspect and modify function calls at runtime; it lets testers understand real behaviour and bypass client-side checks in a lab, demonstrating what an attacker with the device can do."],
     ["If client-side checks (root detection, pinning) can be bypassed, why have them?", "As defence-in-depth: they raise the cost and slow down casual attackers and automated abuse, but because a determined attacker controls the device, the real security decisions must still be enforced on the server."]],
 x: ["Concluding a bypassable client check makes an app secure", "Instrumenting apps you don't own or aren't authorised to test"],
 d: "You can use runtime instrumentation on an owned lab app and draw the server-side-security conclusion.",
 min: 75
},
"w14-p": {
 m: "Do a full Android assessment of a vulnerable app you own, start to finish, with a report.",
 e: "Your project is a complete assessment of a deliberately vulnerable Android app (DIVA, InsecureBankv2, or an OWASP MAS crackme) on your own emulator/device: static analysis (secrets, config, manifest), storage inspection, API traffic interception, and one dynamic-analysis finding, each mapped to the relevant MASVS control and paired with its fix. You deliver a short professional report, the same attack-and-defence write-up you'll produce on real, authorised engagements.",
 k: ["A full assessment of a vulnerable app you own, across MASVS areas", "Static + storage + traffic + one dynamic finding", "Each finding mapped to a MASVS control and a concrete defence", "A short professional report, your portfolio piece", "Everything on an emulator/device you own"],
 t: ["Pick a vulnerable practice app and define your (self-authorised) scope", "Find and document issues: static, storage, API, dynamic", "Map each finding to a MASVS control and rate its severity", "Write the defence for each finding", "Deliver a short report with evidence and remediation"],
 note: "Run the assessment only on a deliberately vulnerable app on a device/emulator you own.",
 q: [["Walk me through how you'd assess an Android app.", "Set scope on an app I'm authorised to test; statically analyse the APK for secrets/config/exported components; inspect local storage for plaintext data; proxy the API traffic and test it like a web app (auth, object-level authorisation); use dynamic instrumentation to verify client-side checks; then map each finding to MASVS and report it with fixes."],
     ["What does a mobile assessment report include?", "Scope and method, findings each with severity, impact, reproduction and remediation (mapped to MASVS/MASTG), and an evidence appendix, written for both developers and decision-makers."]],
 x: ["A findings list with no defences or MASVS mapping", "Testing anything beyond your own lab app"],
 d: "You've completed and reported a full Android assessment on an app you own, mapped to MASVS.",
 min: 150
},

/* ---------- Week 15: iOS, mobile APIs & reverse engineering ---------- */
"w15-1": {
 m: "iOS is a different world: a tighter sandbox and strong platform defences, with its own testing approach.",
 e: "Apple's platform leans hard on security: a strict app sandbox, mandatory code signing, the Keychain for secrets, Data Protection (file encryption tied to the passcode), and the Secure Enclave for keys. That raises the floor, but apps still get storage, transport, auth and logic wrong. Today you learn the iOS security model and how MASVS/MASTG apply to it, so you can test iOS apps you own with the right mental model, and recognise when an app undoes the platform's protections.",
 k: ["iOS defences: app sandbox, mandatory code signing, Keychain, Data Protection", "Secure Enclave stores keys in hardware, isolated from the OS", "App Transport Security (ATS) pushes apps toward TLS by default", "Apps still err on storage, transport, auth and business logic", "MASVS/MASTG apply to iOS with iOS-specific techniques"],
 t: ["Summarise the iOS security model (sandbox, signing, Keychain, Data Protection)", "Explain what the Secure Enclave protects and how", "Describe App Transport Security and what it enforces", "List where iOS apps still commonly go wrong", "Note how MASVS maps onto iOS testing"],
 note: "Study and test iOS apps only on apps and devices you own or are authorised to test.",
 q: [["How does iOS's security model differ from Android's?", "iOS enforces a stricter, more uniform model: a tight sandbox, mandatory code signing, system Keychain and Data Protection, and ATS for transport, so the platform baseline is higher, though app-level storage, transport, auth and logic flaws still occur."],
     ["What is the iOS Keychain and the Secure Enclave?", "The Keychain is the system store for secrets (passwords, tokens, keys) with access controls; the Secure Enclave is a hardware coprocessor that generates and uses keys in isolation so their raw material never leaves it, protecting them even if iOS is compromised."]],
 x: ["Assuming a strong platform means apps can't be insecure", "Testing iOS apps you don't own"],
 d: "You can describe the iOS security model and how mobile testing applies to it.",
 min: 55
},
"w15-2": {
 m: "Build a legal iOS test setup, which takes more care than Android, so your testing stays contained.",
 e: "iOS testing is possible on the Simulator (for some checks), on a device you own, and most fully on a jailbroken test device you own (which removes some of Apple's restrictions so you can inspect the filesystem and instrument apps). You learn the trade-offs and the strict rule: only your own device, only your own or authorised apps. You also meet the iOS tooling, class-dump, Frida/objection, and proxying with your CA installed on your own device, so later days have an environment to work in.",
 k: ["iOS test options: Simulator, an owned device, or an owned jailbroken test device", "A jailbroken test device you own exposes the filesystem for inspection", "Tooling: Frida/objection, class-dump, Burp with your CA on your own device", "Sideloading/jailbreaking only ever on a device you own and isolate", "The rule is unchanged: your own device, your own or authorised apps"],
 t: ["Decide your iOS lab setup (Simulator / owned device / owned jailbroken device)", "Note the trade-offs and limits of each option", "Explain why a jailbroken test device must be one you own and isolate", "List the iOS testing tools you'll use", "Write down the legal boundaries for your iOS testing"],
 note: "Jailbreak, sideload or instrument only a device you own and keep isolated, with apps you own or are authorised to test.",
 q: [["Why might a tester use a jailbroken device, and what's the constraint?", "Jailbreaking removes some iOS restrictions so the tester can read the app's filesystem and instrument it; the absolute constraint is that it must be a device the tester owns and isolates, used only with apps they're authorised to test."],
     ["What can you test on the iOS Simulator vs a real device?", "The Simulator is useful for some static and behavioural checks but doesn't reproduce hardware-backed features (Secure Enclave, real Keychain/Data Protection) or jailbreak-level filesystem access, so device-level storage and instrumentation testing needs an owned physical device."]],
 x: ["Jailbreaking or testing on a device that isn't yours", "Using your personal daily-driver phone with real accounts as the lab"],
 d: "You have a planned, legal iOS test setup and know each option's limits.",
 min: 60
},
"w15-3": {
 m: "On iOS too, the first thing to check is what the app leaves lying around on the device.",
 e: "iOS apps store data in their sandbox (plists, files, Core Data/SQLite) and secrets in the Keychain. The common failures are the same as Android: sensitive data stored in plaintext, secrets kept outside the Keychain, or data not protected at rest. On a jailbroken test device you own, you inspect an owned app's sandbox and Keychain usage, find what's exposed, and write the defences: use the Keychain with appropriate accessibility, apply Data Protection classes, and store the minimum necessary.",
 k: ["iOS app data: plists, files, Core Data/SQLite in the app sandbox", "Secrets belong in the Keychain, not plists or plain files", "Data Protection classes tie file encryption to the device passcode", "Common flaw: sensitive data at rest without protection", "Defence: Keychain with correct accessibility, Data Protection, minimise data"],
 t: ["On an owned app and owned device, locate the app's sandbox data", "Check plists/files/DB for plaintext sensitive data", "Inspect how the app uses (or misuses) the Keychain", "Explain Data Protection classes and when each applies", "Write the storage defences for each finding"],
 note: "Inspect app data only for apps and devices you own or are authorised to test.",
 q: [["Where should an iOS app store secrets, and why?", "In the Keychain, with an appropriate accessibility attribute, because it's the system-protected, access-controlled store (backed by the Secure Enclave for keys); plists and plain files are not protected and are readable on a compromised or examined device."],
     ["What is iOS Data Protection?", "A system that encrypts files at rest with keys tied to the device passcode, using protection classes that control when files are accessible (e.g. only while unlocked); choosing the right class keeps sensitive files encrypted when the device is locked."]],
 x: ["Storing tokens or PII in plists or unprotected files", "Assuming the sandbox alone protects data on a lost device"],
 d: "You can assess iOS data storage and Keychain usage on an owned app and specify fixes.",
 min: 60
},
"w15-4": {
 m: "Android or iOS, the backend API is where the serious bugs live, so test it like the web app it is.",
 e: "A mobile app is mostly a front-end to an API, so the highest-impact findings are usually server-side: broken object-level authorisation (BOLA/IDOR), weak authentication and session handling, mass assignment, and missing rate limits, the OWASP API Security Top 10. Using your intercepting proxy on an owned app, you apply the web-phase skills to the mobile backend: change an id to reach another user's data, test auth boundaries, and probe the endpoints the app calls. Every finding's defence is server-side authorisation and validation, never trusting the client.",
 k: ["The mobile backend is an API, test it with web/API methodology", "OWASP API Top 10: BOLA/IDOR, broken auth, mass assignment, no rate limit", "BOLA/IDOR: changing an id reaches data you shouldn't, the top API bug", "The app can't protect the API, the server must authorise every request", "Defence: server-side object-level authorisation, strong auth, validation, limits"],
 t: ["Enumerate an owned app's API endpoints via the proxy", "Test an endpoint for broken object-level authorisation (change an id)", "Check authentication and session handling on the API", "Look for mass assignment and missing rate limiting", "Write the server-side defence for each finding"],
 note: "Test APIs only for apps/accounts you own or are authorised to test, strictly in scope.",
 q: [["What is BOLA/IDOR and why is it the top mobile/API risk?", "Broken Object-Level Authorisation: the server returns or modifies an object based on an id without checking the caller owns it, so changing the id exposes other users' data; it's top-ranked because it's common, easy to exploit and high-impact. The fix is a server-side ownership check on every object access."],
     ["Why can't a mobile app secure its own API?", "Because the client runs on an attacker-controllable device and can be decompiled, instrumented and replayed; only the server can trust and enforce authentication and authorisation, so every request must be validated and authorised server-side."]],
 x: ["Focusing only on the app binary and ignoring the API", "Relying on the client to enforce authorisation"],
 d: "You can test a mobile app's backend API for BOLA/auth flaws and specify server-side defences.",
 min: 70
},
"w15-5": {
 m: "Reverse engineering reveals how an app really works, and why obfuscation only buys time.",
 e: "Reverse engineering a mobile binary, Android (smali/Java via jadx) or iOS (disassembly in Ghidra/Hopper, class-dump for Objective-C/Swift metadata), lets you understand logic, find hidden endpoints, and see anti-tampering and obfuscation. On apps you own you practise reading the decompiled logic and recognise that obfuscation and root/jailbreak detection raise the bar but don't stop a determined analyst. The defensive conclusion is concrete: obfuscation and anti-tampering are worthwhile defence-in-depth, but secrets and trust must never depend on them.",
 k: ["RE tools: jadx/apktool (Android), Ghidra/Hopper + class-dump (iOS)", "RE reveals logic, hidden endpoints, keys and anti-tampering", "Obfuscation and root/jailbreak detection slow analysis, don't stop it", "Anti-tampering (integrity checks) is defence-in-depth, not a guarantee", "Defence: keep secrets/trust server-side; use obfuscation as a speed bump"],
 t: ["Decompile/disassemble an owned app and read a piece of its logic", "Identify any obfuscation or anti-tampering present", "Explain what RE reveals that static scanning alone might miss", "Explain why obfuscation isn't a substitute for real security", "List the anti-tampering measures worth keeping as defence-in-depth"],
 note: "Reverse engineer only apps you own or are authorised to analyse.",
 q: [["Is code obfuscation a real security control?", "No, it's defence-in-depth: it raises the effort to understand or tamper with an app, but a determined analyst can still reverse it, so it must never be relied on to protect secrets or enforce trust, those belong server-side."],
     ["What can reverse engineering reveal in a mobile app?", "Business logic, hidden or undocumented API endpoints, hardcoded keys, feature flags, and the presence and nature of anti-tampering/obfuscation, often more than an automated scan, which is why keeping secrets off the client matters."]],
 x: ["Shipping secrets in the client and relying on obfuscation to hide them", "Reverse engineering apps you have no authorisation to analyse"],
 d: "You can reverse engineer an owned app's logic and correctly judge obfuscation/anti-tampering.",
 min: 65
},
"w15-6": {
 m: "Finish mobile with the device threat picture: malware, risky permissions, and how users and apps defend.",
 e: "Beyond app bugs, mobile faces malware (trojanised apps, overlay attacks, SMS/accessibility abuse), over-broad permissions, and sideloading risk. You study these conceptually and the layered defences: install only from trusted stores, review permissions, keep the OS updated, and, for app developers, request least privilege, protect sensitive actions, and detect obvious tampering. This closes the phase by connecting app-level findings to the real-world device threats they enable, and the practical hardening that reduces them, for both users and the apps they run.",
 k: ["Mobile malware: trojanised apps, overlays, SMS/accessibility-service abuse", "Over-broad permissions and sideloading expand the attack surface", "Accessibility and overlay permissions are especially powerful, treat with care", "User defences: trusted stores, permission review, OS updates", "App defences: least privilege, protect sensitive actions, detect tampering"],
 t: ["List common mobile malware techniques and what each abuses", "Explain why accessibility/overlay permissions are high-risk", "Describe the user-side defences against malicious apps", "Describe the app-developer defences (permissions, sensitive-action protection)", "Summarise the full mobile hardening picture, user and app"],
 note: "Study mobile malware only conceptually or in a fully isolated lab with samples you are authorised to handle.",
 q: [["Why are accessibility and overlay permissions dangerous?", "They let an app read screen content, draw over other apps and even act on the user's behalf, so malware abusing them can capture input, fake prompts and perform actions; users should grant them rarely and apps should avoid requiring them."],
     ["What are the core user-side defences against mobile malware?", "Install only from trusted app stores, scrutinise requested permissions, avoid sideloading unknown apps, keep the OS and apps updated, and use device security features (lock, encryption, Play Protect / Lockdown Mode)."]],
 x: ["Granting powerful permissions without thought", "Ignoring device/OS updates that patch known malware vectors"],
 d: "You can explain the mobile device threat picture and the layered defences for users and apps.",
 min: 50
},
"w15-p": {
 m: "Deliver a mobile pentest report: assess an owned app end to end and pair every finding with its fix.",
 e: "Your project is a complete mobile assessment of an app you own or are authorised to test (ideally covering both the binary and its API): storage, transport, auth, platform usage and the backend, each finding mapped to MASVS (and the API Top 10 where relevant) and paired with a concrete defence. You deliver a professional report with an executive summary, reproducible findings and remediation, the deliverable a mobile security role actually produces.",
 k: ["A full mobile assessment of an owned/authorised app and its API", "Cover storage, transport, auth, platform usage, backend", "Map findings to MASVS and the API Top 10; pair each with a defence", "Professional report: exec summary, findings, remediation, evidence", "Everything legal: owned app and device, or authorised scope"],
 t: ["Define scope for an app you own or are authorised to test", "Assess the app (storage, transport, platform) and its API (auth, BOLA)", "Map each finding to MASVS / API Top 10 and rate severity", "Write remediation for every finding", "Deliver a professional report with an executive summary and evidence"],
 note: "Assess only an app and device you own, or an app you have written authorisation to test, strictly in scope.",
 q: [["What makes a strong mobile pentest report?", "Clear scope and method, findings covering both app and API each with severity, impact, reproduction and remediation (mapped to MASVS/API Top 10), an executive summary for decision-makers, and an evidence appendix, so developers can fix and leaders can prioritise."],
     ["Summarise the mobile attack surface you tested.", "The app binary (storage, logging, platform usage, client-side checks), the transport (TLS/pinning), on-device secrets (Keychain/Keystore), and, most importantly, the backend API (authentication and object-level authorisation), each with its server-side or platform defence."]],
 x: ["A report covering the app but ignoring the API", "Testing anything outside your own device or authorised scope"],
 d: "You've completed and reported a full mobile (app + API) assessment, mapped to MASVS and paired with fixes.",
 min: 160
}
};
