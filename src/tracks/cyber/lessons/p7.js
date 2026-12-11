/* Cyber Phase 7: Wireless Hacking (Week 13)
   Hands-on Wi-Fi attacks and defences, on your OWN network only.
   Capturing, deauthenticating or cracking any Wi-Fi you don't own is a crime. */
export default {

/* ---------- Week 13: Wireless hacking (your own network only) ---------- */
"w13-1": {
 m: "Wi-Fi is a door into the network that travels through walls. Understanding it (and testing only your own) matters.",
 e: "Wireless networks extend the LAN into the air, so attacks don't need physical access to a cable. Modern Wi-Fi security (WPA2/WPA3) protects traffic with strong encryption, but weak passphrases, legacy protocols (WEP/WPA), and misconfigured guest or enterprise setups create real risk. Today you learn how Wi-Fi security works and where it breaks, on your own network, and anchor every weakness to its defence: WPA3/WPA2 with a strong passphrase, network segmentation, and disabling legacy protocols.",
 k: ["Wi-Fi security evolved: WEP (broken) -> WPA/WPA2 -> WPA3 (current best)", "WPA2/WPA3 encrypt traffic; weak passphrases and old protocols undermine them", "Enterprise Wi-Fi (802.1X) authenticates per-user, stronger than a shared key", "Risks: weak passphrases, WEP/WPA, rogue access points, open guest networks", "Defences: WPA3/WPA2 + strong passphrase, segmentation, disable legacy protocols"],
 t: ["Explain the evolution from WEP to WPA3 and why WEP is broken", "Describe how a weak passphrase undermines strong encryption", "Explain the difference between personal (PSK) and enterprise (802.1X) Wi-Fi", "List Wi-Fi defences for a home and an office", "Write down why you only ever test your own wireless network"],
 note: "Test wireless security only on networks you own. Capturing, deauthenticating or cracking Wi-Fi you don't own is unlawful interception and unauthorised access.",
 q: [["Why is WEP considered broken?", "Its design has fundamental cryptographic weaknesses (weak IVs and key handling) that let the key be recovered quickly from captured traffic, so it provides no real protection and must never be used."],
     ["What's the difference between WPA2/WPA3 Personal and Enterprise?", "Personal uses a single shared passphrase (PSK) for everyone; Enterprise (802.1X) authenticates each user individually against a server, giving per-user credentials, revocation and stronger access control."]],
 x: ["Testing Wi-Fi networks you don't own", "Relying on a weak passphrase with strong encryption"],
 d: "You can explain Wi-Fi security, its common weaknesses and the defences, on your own network only.",
 min: 50
},
"w13-2": {
 m: "Before any attack comes recon: on your own airspace, you learn what a wireless adapter can actually see.",
 e: "Wireless recon means putting a compatible adapter into monitor mode and observing the beacons and management frames that access points broadcast: SSIDs, BSSIDs, channels, encryption types and connected clients. On your own network this shows you exactly what an attacker learns passively, before touching anything. The defensive lesson is that a lot is visible by design, so security must come from strong encryption and authentication, not from hiding the network (a hidden SSID is trivially discovered).",
 k: ["Monitor mode lets an adapter observe 802.11 frames, not just join a network", "Beacons broadcast SSID, BSSID, channel and encryption (airodump-ng shows this)", "Connected clients are visible even on encrypted networks", "A 'hidden' SSID is easily revealed, it is not a security control", "Defence: assume the network is visible; rely on WPA3/strong auth, not obscurity"],
 t: ["On your OWN setup, put a supported adapter into monitor mode", "Scan your own airspace and read the APs and their encryption types", "Identify your own AP's BSSID, channel and connected clients", "Explain why hiding the SSID does not make a network secure", "Note what a passive observer learns without ever authenticating"],
 c: `# ONLY on your own equipment and airspace
# (conceptual recon workflow with the aircrack-ng suite)
airmon-ng start wlan0            # enable monitor mode on your adapter
airodump-ng wlan0mon            # observe APs/clients in your own airspace
# lesson: SSID/BSSID/clients are visible by design -> security must come from encryption`,
 note: "Only enable monitor mode and observe airspace you own. Passively capturing other networks' frames is still unlawful interception in most jurisdictions.",
 q: [["What is monitor mode and why does it matter?", "A wireless adapter mode that captures all 802.11 frames in range rather than only traffic for a joined network; it is how an attacker (or tester) passively enumerates access points, clients and encryption before any active step."],
     ["Does hiding your SSID secure your network?", "No. The SSID is still revealed by probe and association frames and is trivially discovered, so a hidden SSID is obscurity, not security; strong WPA3/WPA2 encryption and a strong passphrase are what protect it."]],
 x: ["Capturing airspace you don't own", "Believing a hidden SSID is a real defence"],
 d: "You can perform passive wireless recon on your own airspace and explain what it reveals.",
 min: 55
},
"w13-3": {
 m: "Attacking Wi-Fi hands-on teaches you how weak keys fall, do it only on the network in your own home.",
 e: "On your own Wi-Fi you can see why strong passphrases matter: capturing the WPA handshake and attempting to crack it offline (with Aircrack-ng or hashcat and a wordlist) shows that a weak passphrase falls quickly while a long, random one resists. The lesson is defensive: the length and unpredictability of the passphrase decide everything, and WPA3 strengthens this further. You run this only against your own access point, understanding both the technique and exactly why a strong passphrase defeats it.",
 k: ["The WPA handshake can be captured and cracked offline with a wordlist", "A weak/common passphrase falls fast; a long random one is infeasible to crack", "WPA3 adds protection against offline cracking of the handshake", "Aircrack-ng/hashcat are the standard tools (use only on your own network)", "Defence: long, random passphrases; WPA3; per-user enterprise auth where possible"],
 t: ["On your OWN Wi-Fi, capture the WPA handshake with the appropriate tools", "Attempt to crack it with a wordlist and observe the result", "Explain why a long, random passphrase defeats this attack", "Note how WPA3 improves resistance to offline cracking", "Write the passphrase/config guidance you'd give a home or small office"],
 c: `# ONLY against your OWN access point, with your own consent
# (conceptual workflow with the aircrack-ng suite)
# 1. capture the WPA handshake on your network
# 2. attempt an offline crack with a wordlist:
aircrack-ng -w wordlist.txt -b <YOUR_AP_BSSID> capture.cap
# lesson: a long random passphrase makes this computationally infeasible`,
 note: "Only ever capture or crack the Wi-Fi handshake of a network you own. Doing this to any other network is a crime.",
 q: [["How does offline WPA cracking work, and what defeats it?", "An attacker captures the WPA handshake and tries passphrase guesses offline against it; a long, random passphrase makes the search space infeasible, and WPA3 further hardens the handshake against offline guessing."],
     ["Why is Wi-Fi testing strictly limited to your own network?", "Capturing or attacking the Wi-Fi of networks you don't own is unauthorised interception and access, a criminal offence regardless of intent."]],
 x: ["Testing any Wi-Fi other than your own", "Concluding weak passphrases are fine because 'it took a while'"],
 d: "You can explain and (on your own network) demonstrate WPA cracking, and why a strong passphrase defeats it.",
 min: 55
},
"w13-4": {
 m: "The scariest Wi-Fi attack isn't cracking the key, it's a fake access point your devices trust.",
 e: "An evil twin is a rogue access point that copies a legitimate network's name so nearby clients connect to it, letting the attacker see or tamper with traffic and run captive-portal phishing for the Wi-Fi password. You study how this works conceptually, and why it's effective: devices auto-reconnect to remembered names. The defence is the focus, verify networks, prefer WPA3/enterprise (which authenticates the AP too), use a VPN on untrusted Wi-Fi, and disable auto-join for open networks. You do not run this against real people or networks.",
 k: ["Evil twin: a rogue AP impersonating a trusted SSID so clients connect", "Clients auto-reconnect to remembered network names, which the attack abuses", "Captive-portal phishing can harvest the real Wi-Fi password", "WPA3/enterprise (802.1X) authenticate the AP, defeating simple evil twins", "Defences: verify networks, VPN on untrusted Wi-Fi, disable open-network auto-join"],
 t: ["Explain how an evil-twin attack tricks a client into connecting", "Describe why auto-reconnect to remembered SSIDs is the enabling weakness", "Explain how enterprise (802.1X) / WPA3 authentication defeats it", "List the defences a traveller and an office should apply", "Note why this is studied conceptually, never run against others"],
 note: "Never stand up a rogue or evil-twin access point that real devices might join. Study this to defend; any live test must be fully isolated and on equipment you own.",
 q: [["What is an evil-twin attack and why does it work?", "A rogue access point broadcasting a trusted network's name; it works because clients automatically reconnect to remembered SSIDs and users can't easily tell a fake AP from the real one, letting the attacker intercept traffic or phish credentials."],
     ["How do you defend against rogue access points?", "Prefer WPA3/enterprise auth (which authenticates the AP), use a VPN on untrusted networks, disable auto-join for open networks, verify the exact network before connecting, and, for organisations, use wireless intrusion detection to spot rogue APs."]],
 x: ["Deploying a rogue AP where real devices could connect", "Assuming any open Wi-Fi with the 'right' name is genuine"],
 d: "You can explain evil-twin/rogue-AP attacks and the defences, without running them against anyone.",
 min: 50
},
"w13-5": {
 m: "WPS and PMKID are shortcuts that quietly weaken otherwise-strong Wi-Fi. Know them to close them.",
 e: "Even with a strong passphrase, features can undo it: WPS (the push-button/PIN pairing) has a PIN design flaw that can expose the network, and the PMKID weakness lets some routers leak a crackable hash without a connected client. On your own router you check whether these are enabled and understand the risk. The defensive payoff is concrete: disable WPS, keep firmware updated, and move to WPA3 where SAE removes the offline-cracking shortcut entirely.",
 k: ["WPS PIN has a design flaw that can be brute-forced on vulnerable routers", "PMKID: some APs leak a crackable hash without any connected client", "These bypass the benefit of a strong passphrase if left enabled", "WPA3 (SAE) removes the offline-handshake-cracking shortcut", "Defences: disable WPS, update firmware, prefer WPA3, strong passphrase"],
 t: ["Check your OWN router's admin page for WPS and disable it", "Explain the WPS PIN weakness in one or two sentences", "Explain what the PMKID weakness lets an attacker do", "Note how WPA3's SAE handshake defeats offline cracking", "Write a short hardening checklist for a home router"],
 note: "Check and change these settings only on routers you own or administer with permission.",
 q: [["Why should WPS usually be disabled?", "Its PIN-based pairing has a design weakness that can be brute-forced on many routers, letting an attacker recover access even when the Wi-Fi passphrase is strong, so the feature undermines the network's security."],
     ["How does WPA3 improve on WPA2's handshake?", "WPA3 uses SAE (Simultaneous Authentication of Equals), which is resistant to offline dictionary attacks, so even a captured handshake can't be cracked offline the way a WPA2 handshake can, plus it adds forward secrecy."]],
 x: ["Leaving WPS enabled 'for convenience'", "Assuming a strong passphrase alone covers every wireless weakness"],
 d: "You can identify WPS/PMKID risks on your own router and apply the hardening that closes them.",
 min: 50
},
"w13-6": {
 m: "Deauthentication and client-side tricks show that attacking the network sometimes means attacking the devices on it.",
 e: "Management frames in older Wi-Fi are unauthenticated, so deauth frames can knock clients off a network, which attackers use to force a reconnect (to capture a handshake or push clients to an evil twin). You study this conceptually on your own setup and focus on defences: 802.11w (protected management frames), WPA3, and network segmentation so that even a compromised wireless client can't reach sensitive systems. This closes the wireless week by tying the air layer back to the rest of your network defences.",
 k: ["Legacy Wi-Fi management frames are unauthenticated (deauth is possible)", "Deauth forces reconnects, enabling handshake capture or evil-twin redirection", "802.11w (Protected Management Frames) and WPA3 mitigate deauth", "Segment Wi-Fi from sensitive internal systems (guest VLANs)", "A compromised wireless client should not mean a compromised network"],
 t: ["Explain why a deauth attack is possible on legacy Wi-Fi", "Describe how it chains into handshake capture or an evil twin", "Explain how 802.11w / WPA3 mitigate it", "Describe guest-network/VLAN segmentation as a containment defence", "Summarise your full home/office Wi-Fi hardening checklist"],
 note: "Only send deauth or management frames on a network you own, in an isolated test. Disrupting others' networks is unlawful.",
 q: [["Why are deauthentication attacks possible?", "In legacy Wi-Fi, management frames (including deauth) are unauthenticated, so anyone can forge them to disconnect clients; 802.11w (Protected Management Frames) and WPA3 authenticate these frames and largely stop the attack."],
     ["How does segmentation limit wireless risk?", "By isolating Wi-Fi (especially guest networks) on separate VLANs with restricted access, a compromised or malicious wireless client can't reach sensitive internal systems, containing the blast radius of any wireless compromise."]],
 x: ["Running deauth against networks or clients you don't own", "Putting Wi-Fi on the same flat network as critical systems"],
 d: "You can explain deauth and client attacks and the segmentation/802.11w defences that contain them.",
 min: 50
},
"w13-p": {
 m: "Prove it on your own network: break what's weak, then harden it so the same attack fails.",
 e: "Your project is a before/after on your OWN home Wi-Fi (or an isolated lab AP you own): assess it (encryption, passphrase strength, WPS, firmware, segmentation), demonstrate one weakness safely (e.g. that a deliberately weak passphrase you set falls to an offline crack), then harden it (WPA3 or strong WPA2 passphrase, WPS off, firmware updated, guest VLAN) and show the attack no longer works. Write it up with the findings and the fixes, the same attack-and-defence structure you'll use professionally.",
 k: ["A before/after assessment of your OWN wireless network", "Demonstrate one weakness safely, on your own AP", "Harden: WPA3/strong passphrase, WPS off, firmware, segmentation", "Show the attack fails after hardening", "Write-up pairs each finding with its fix"],
 t: ["Assess your own Wi-Fi: encryption, passphrase, WPS, firmware, segmentation", "Set a deliberately weak passphrase and show it cracks offline (your AP only)", "Harden the network per your checklist", "Re-test and confirm the weakness is closed", "Write a short report: findings, evidence, fixes"],
 note: "This project runs only on a wireless network you own. Restore your normal strong configuration when finished.",
 q: [["What does a wireless hardening checklist include?", "WPA3 (or WPA2 with a long random passphrase), WPS disabled, router firmware updated, default admin credentials changed, a segmented guest network, and Protected Management Frames (802.11w) enabled where supported."],
     ["Why structure the project as attack-then-defence?", "Because demonstrating a weakness and then proving the fix closes it is exactly how a professional assessment delivers value, it turns a finding into verified, actionable remediation."]],
 x: ["Running any part of this against a network you don't own", "Leaving your network on the deliberately weak settings afterwards"],
 d: "You've assessed, broken (safely, on your own AP) and hardened your own Wi-Fi, with a written before/after.",
 min: 110
}
};
