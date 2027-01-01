// Bản tiếng Anh của ly-thuyet.js cùng thư mục, song song TỪNG DÒNG: dòng thứ n ở đây dịch dòng thứ n bên kia và phải cùng kiểu dòng.
// Dòng chỉ có dấu = là giống hệt bản tiếng Việt (công thức, chỗ đặt hình).
const LY_THUYET_EN = [
String.raw`
Both chapters are about one question: how can two machines that have never met share a secret key and be sure that the other side is who it claims to be? Kerberos answers this for the internal network of an organization. X.509 certificates and TLS answer it for the Internet.
## Five tools used in every protocol
| Tool | What it does | Picture it as |
| Symmetric encryption $E(K,M)$ | One key $K$ both encrypts and decrypts. Fast. Anyone with $K$ can read and create messages | A box with two identical keys |
| Public-key encryption | Two keys form a pair: the public key is known to everyone, the private key is kept secret. Slow | A mailbox: anyone can drop a letter in, only the owner can open it |
| Hash function $H(M)$ | Turns data of any length into a short fixed-length value. Changing one bit changes the value completely, and it cannot be reversed | A fingerprint of the data |
| MAC | A hash of the data together with a shared secret key. Shows that the data was not modified and came from someone with the key | A seal only two parties know how to make |
| Digital signature | Hash the data, then sign with the private key. Anyone can verify it with the public key | A handwritten signature, but tied to the content |
- **Notation** $‖$ means concatenation: $A‖B$ is $B$ written right after $A$. $E(K,[X‖Y])$ means concatenate $X$ and $Y$, then encrypt the whole block with key $K$.
- **Replay attack:** the attacker copies a valid message and sends it again later. It can do harm without decrypting the message, like photocopying a withdrawal slip.
- **Two defences against replay:** a timestamp $TS$ (messages that are too old are rejected, but the clocks must be synchronized) and a nonce (a random number used once that the other side must return).
## Why key distribution is hard
Symmetric encryption is fast and strong, but both sides must already share a key. If the key is sent over the network, an eavesdropper gets it too. Encrypting that key before sending it requires yet another key. So the strength of the whole system rests on the key distribution technique, not only on the encryption algorithm.
- **The key must be protected from third parties,** also while it is being delivered.
- **Keys should be changed frequently:** if one key is compromised, the attacker can read only the data encrypted with that key.
## Four options for giving A and B a key
| Option | How | Suits | Problem |
| 1. A delivers to B by hand | A selects a key and physically delivers it to B | Link encryption | Impractical for many distant pairs |
| 2. A third party delivers by hand | A third party selects the key and physically delivers it to A and B | Link encryption | Same as above |
| 3. Use an old key | Encrypt the new key with the old key and send it over the network | Both kinds | If one key is disclosed, all subsequent keys are disclosed |
| 4. A trusted center C | A and B each have an encrypted connection to C, and C sends a new key to both | End-to-end encryption | C must be trusted and always available |
=
- **Link encryption** protects each link between two directly connected devices. There are few links and they are fixed, so delivering keys by hand is still feasible.
- **End-to-end encryption** protects data all the way from sender to receiver. With $n$ hosts there are $n(n-1)/2$ pairs: 1000 hosts need 499,500 keys. Nobody can deliver that many keys by hand.
- **Why option 3 is dangerous:** the keys form a chain. If key 5 leaks, the message carrying key 6 can be opened, which reveals key 7, and so on.
- **Why option 4 wins:** each host needs only one permanent key shared with the center. 1000 hosts need 1000 keys instead of almost half a million. The center issues a new session key whenever two hosts want to talk. Kerberos is option 4 turned into a complete system.
? Why should symmetric keys be changed frequently?
> To limit the amount of data compromised if an attacker learns one key.
> The longer a key is used, the more ciphertext the attacker can analyse.
? Why are options 1 and 2 not used for end-to-end encryption?
> The number of pairs that need a key grows with the square of the number of hosts, and the hosts are far apart.
> Every key change would need a physical meeting, yet keys must be changed often.
> For link encryption it is reasonable, because each device exchanges keys only with the device at the other end of the link.
? How do options 3 and 4 differ when one key is disclosed?
> Option 3: the attacker can decrypt every key distributed afterwards.
> Option 4: a disclosed session key affects only that session, because the center creates each new session key and does not encrypt it with the previous one.
> In return, if the center is compromised everything is lost, so it must be protected very carefully.
`,
String.raw`
## The problem
A university has many workstations in its labs and many servers: print, mail, file storage. A student at any workstation must be able to use the services, and the servers must know for sure who is asking. The difficulty is that **a workstation cannot be trusted**: the person sitting at it has full control, so the claim "I am An" from a workstation means nothing.
- **Three threats:** using a workstation to impersonate another user; altering the network address of a workstation so that it looks like another one; eavesdropping and replaying messages.
- **The Kerberos solution:** a centralized authentication server vouches for both sides. It uses only symmetric encryption. Application servers do not have to store passwords or implement their own login protocol.
| Symbol | Meaning | Known by |
| $C$, $V$ | Client, application server | |
| $AS$, $TGS$ | Authentication server, ticket-granting server | |
| $K_c$ | Key derived from the user's password | The user and the AS |
| $K_{tgs}$ | Long-term key of the TGS | The AS and the TGS |
| $K_v$ | Long-term key of the application server | The TGS and V (in the simple dialogue, the AS and V) |
| $K_{c,tgs}$, $K_{c,v}$ | Session keys, new each time | The two parties in the subscript |
| $AD_c$ | Network address of the client | Everyone |
The easiest way to understand Kerberos is to start from the simplest version, see where it fails, and repair it step by step.
## Simple authentication dialogue: one server, one ticket
@ Three steps, with $Ticket=E(K_v,[ID_c‖AD_c‖ID_v])$
> $C→AS$: $ID_c‖P_c‖ID_v$. "I am An, this is my password, let me use the print server."
> $AS→C$: $Ticket$. If the password is correct, the AS issues a ticket. It is encrypted with $K_v$, so An can carry it but cannot read or change it.
> $C→V$: $ID_c‖Ticket$. The print server opens the ticket with $K_v$. If it opens and the contents match, the ticket must have come from the AS.
- **Why the ticket contains** $AD_c$: so that someone who captures the ticket cannot use it from another workstation.
- **Why the ticket contains** $ID_v$: so that the server can verify that the ticket is meant for it and was decrypted correctly.
- **Flaw 1:** the password is sent in plaintext, so an eavesdropper can capture it.
- **Flaw 2:** the password must be entered too many times. Even if tickets are reusable, each new service needs the password again.
## More secure authentication dialogue: add a ticket-granting server
Think of an amusement park. At the gate you show your papers once and get a wristband (the ticket-granting ticket, $Ticket_{tgs}$). For each ride you show the wristband at the ticket booth and get a ticket for that ride ($Ticket_v$), without showing your papers again.
@ Five steps
> $C→AS$: $ID_c‖ID_{tgs}$. No password is sent.
> $AS→C$: $E(K_c,Ticket_{tgs})$. Only someone who knows the password can compute $K_c$ and open this.
=
=
=
- **The password never travels over the network.** The AS does not ask "what is the password"; it sends a box locked with the password. Opening the box proves knowledge of the password.
- **The password is entered only once** per logon session, because the ticket-granting ticket is reusable.
- Tickets now contain $TS$ and $Lifetime$, which say when they were issued and how long they are valid.
- **Remaining flaw 1:** anyone who holds the ticket can use it by forging the address $AD_c$. With a short lifetime the user must keep entering the password; with a long lifetime an eavesdropper has more time to replay it.
- **Remaining flaw 2:** the server does not prove that it is genuine. A false server can accept the ticket without being able to open it, and then trick the user into giving away data.
## Kerberos v4: session key and authenticator
Repair of flaw 1: each ticket comes with a **session key**. To use the ticket you must prove that you know the session key, by encrypting your name and the current time into an **authenticator**. Repair of flaw 2: the server must also prove that it could open the ticket.
=
@ Exchange a, authentication service exchange: get the ticket-granting ticket, once per user logon session
> $C→AS$: $ID_c‖ID_{tgs}‖TS_1$. Requests a ticket for the TGS. $TS_1$ tells the AS that the request is timely.
> $AS→C$: $E(K_c,[K_{c,tgs}‖ID_{tgs}‖TS_2‖Lifetime_2‖Ticket_{tgs}])$. The AS creates the session key $K_{c,tgs}$ and gives it to two parties: one copy outside the ticket for C, one copy inside the ticket for the TGS.
@3 Exchange b, ticket-granting service exchange: get a service-granting ticket, once per type of service
> $C→TGS$: $ID_v‖Ticket_{tgs}‖Authenticator_c$. The TGS opens the ticket with $K_{tgs}$, takes out $K_{c,tgs}$, uses it to open the authenticator, then compares the name and address in both and checks that $TS_3$ is recent.
> $TGS→C$: $E(K_{c,tgs},[K_{c,v}‖ID_v‖TS_4‖Ticket_v])$. The same trick again: one copy of the session key $K_{c,v}$ for C, one copy inside the ticket for V.
@5 Exchange c, client/server authentication exchange: use the service, once per service session
> $C→V$: $Ticket_v‖Authenticator_c$. This is a new authenticator, encrypted with $K_{c,v}$ and containing $TS_5$.
> $V→C$: $E(K_{c,v},[TS_5+1])$. To answer this, the server needs $K_{c,v}$, which is inside the ticket encrypted with $K_v$. So only the genuine V can do it.
## Ticket versus authenticator
| | Ticket | Authenticator |
| Created by | The AS or the TGS | The client |
| Encrypted with | Long-term key of the receiver: $K_{tgs}$ or $K_v$ | Session key: $K_{c,tgs}$ or $K_{c,v}$ |
| How many uses | Many, until it expires | Once |
| Lifetime | Hours | Very short |
| What it says | "Whoever holds this session key is An" | "I hold that session key, right now" |
- **A captured ticket does no harm.** The thief does not know the session key and cannot create a new authenticator. Replaying an old one fails because its timestamp is out of date.
- **The session key must be inside the ticket** because the TGS and V store nothing about C beforehand. The ticket carries everything needed for the check.
- **Easy to confuse:** $Authenticator_c$ in step 3 and in step 5 are two different things, with different keys and different timestamps.
- **Remember the keys:** what C has to read is encrypted with C's key ($K_c$, then $K_{c,tgs}$). A ticket is encrypted with the long-term key of the one who reads it.
? What happens if the user enters a wrong password?
> The workstation computes a wrong $K_c$ and cannot decrypt message 2.
> Without $K_{c,tgs}$ and the ticket-granting ticket it cannot continue. The password still has not been sent over the network.
? Why can a client not modify its own ticket?
> The ticket is encrypted with $K_{tgs}$ or $K_v$, which the client does not know.
> After a random change the receiver decrypts to meaningless data, the comparison fails and the ticket is rejected.
? An attacker copies both the ticket and the authenticator of step 5 and resends them immediately. Does it work?
> The authenticator contains $TS_5$, is accepted only for a very short time and is used only once, so the server rejects the duplicate.
> It also contains $AD_c$, so sending it from another address does not match.
> Even if it got through, the attacker does not have $K_{c,v}$ to read the encrypted reply.
? What is step 6 for, and why $TS_5+1$?
> It lets the client know that the server is genuine (mutual authentication).
> Only a machine with $K_v$ can open the ticket, obtain $K_{c,v}$ and then read $TS_5$.
> Adding 1 makes the reply different from what the client sent. It shows that the other side really decrypted the message and did not just send the old packet back.
`,
String.raw`
## Kerberos realm
A realm consists of a Kerberos server (with both AS and TGS), clients and application servers under the same administration. Example: each university is one realm.
- The Kerberos server stores the user ID and hashed password of every user in the realm.
- The Kerberos server shares a separate secret key with each application server in the realm.
## Interrealm authentication
A student in realm A wants to use a server in realm B. Realm B does not know this student, but the two Kerberos servers share a secret key. So the TGS of A can write a ticket that the TGS of B can open, like a letter of introduction with a stamp the other side recognizes.
=
@ Seven steps
> The client asks the AS of realm A for a ticket for the local TGS.
> The AS of realm A returns the ticket for the local TGS.
> The client presents it to the local TGS and requests a ticket for the remote TGS of realm B.
> The local TGS issues a ticket for the remote TGS, encrypted with the key shared by the two realms.
> The client presents this ticket to the remote TGS and requests a ticket for the desired server.
> The remote TGS can open the ticket with the shared key, so it trusts realm A and issues a ticket for that server.
> The client presents the ticket to the server in realm B and uses the service.
- **Remember:** interrealm access adds exactly one more TGS exchange. Within a realm: AS, TGS, V. Across realms: AS, local TGS, remote TGS, V.
- **The remote TGS plays the role of an application server** of realm A. So the local TGS issues a ticket for it just as it would for a printer.
- **Drawback in v4:** each pair of realms needs its own key, so $N$ realms need $N(N-1)/2$ keys. 10 realms need 45 keys, 100 realms need 4950 keys.
## Why Kerberos v5 is needed
Version 5 (RFC 4120) fixes two groups of problems. **Environmental shortcomings** come from v4 being tied to the context in which it was created. **Technical deficiencies** are weak points in its cryptographic design.
| Environmental shortcoming of v4 | How v5 fixes it |
| Encryption system dependence: only DES | Ciphertext is tagged with an encryption type, any algorithm can be used |
| Internet protocol dependence: only IP addresses | Addresses are tagged with type and length |
| Message byte ordering chosen by the sender and indicated by a tag | One standard: ASN.1 and BER |
| Ticket lifetime: 8 bits in units of 5 minutes, at most about 21 hours | Explicit start time and end time, any length |
| No authentication forwarding | A server may access another server on behalf of the user |
| Interrealm authentication needs $N(N-1)/2$ keys | Hierarchical organization, through intermediate realms |

| Technical deficiency of v4 | Why it is a problem | How v5 fixes it |
| Double encryption | The ticket is already encrypted but is encrypted again with $K_c$, which is wasted work | The ticket is placed outside the encrypted part |
| PCBC encryption | Nonstandard; exchanging two ciphertext blocks may go undetected | Standard CBC mode with a separate integrity mechanism |
| One session key for many connections | Messages from an earlier connection can be replayed in a later one | A separate $Subkey$ for each connection |
| Offline password attacks | Anyone can request message 2 of another user and test passwords at home | Preauthentication: prove knowledge of the password before the AS replies |
- **When authentication forwarding is used:** you ask a print server to print a file stored on a file server. The print server must fetch the file on your behalf, so it has to carry your credentials.
- **Where 21 hours comes from:** 8 bits count about 256 units of 5 minutes: $256×5=1280$ minutes, about 21.3 hours. A job that runs longer than a day fails in the middle.
- **How an offline password attack works:** the attacker sends message 1 in the victim's name, receives message 2 encrypted with $K_c$, and tries each password in a dictionary until the decrypted result makes sense. The AS does not notice because the guessing happens on the attacker's computer. Preauthentication makes this harder but does not prevent it, so strong passwords are still needed.
## How v5 messages differ from v4
@ The six messages of v5
=
=
=
=
=
=
| New field | Purpose |
| $Options$, $Flags$ | The client requests features with $Options$ (forwardable, renewable). What is granted is recorded in $Flags$ inside the ticket |
| $Realm$ | States the realm |
| $Times$ | Replaces $Lifetime$: start time (from), expiration time (till), renew-till time (rtime) |
| $Nonce$ | A random value the client sends and must receive back in the encrypted part, to ensure the response is fresh |
| $Subkey$, $"Seq#"$ | A key for this connection only, and a starting sequence number to detect replays |
- **How to recognize v5 in an exam:** if the ticket is outside $E(…)$, or if you see $Realm$, $Times$, $Nonce$ or $Options$, it is v5.
? In v5 the ticket is outside the encrypted part. Does this reveal anything?
> No. The ticket itself is encrypted with $K_{tgs}$ or $K_v$, so outsiders cannot read it.
> The client's copy of the session key is still inside the part encrypted with $K_c$ or $K_{c,tgs}$.
> The extra encryption in v4 only cost computation and added no significant security.
? How do a nonce and a timestamp prevent replay differently?
> Timestamp: the receiver decides by itself whether a message is recent, but the clocks must be roughly synchronized.
> Nonce: one side sends a number never used before and waits for the same number. No clocks are needed, but a challenge/response exchange is.
? Why is a Subkey needed when there is already a session key?
> A ticket is reusable, so the same session key protects many connections to the same server.
> An attacker could insert messages from an earlier connection into a later one.
> If each connection negotiates its own Subkey, old messages no longer decrypt correctly.
`,
String.raw`
## What public keys solve and what is still missing
With public-key encryption, B simply gives the public key to everyone. It does not have to be kept secret. The problem changes from "keep it secret" to "whose is it": does this key really belong to B?
- **Public announcement** (on a personal web page, in a group message): anyone can forge it and publish their own key under B's name. People who believe it encrypt messages that the forger can read, and accept the forger's signatures as B's.
- **Public-key certificate:** a trusted third party, called a CA, confirms "this key belongs to B" and digitally signs that statement. It is like an identity card: you trust the card because you trust the authority that issued it, not because you trust the person showing it.
## Digital signature
=
@ Bob signs
> Hash message $M$ to get the value $h$.
> Encrypt $h$ with **Bob's private key** to get the signature $S$. Send $M$ together with $S$.
@ Alice verifies
> Hash the received $M$ to get $h$.
> Decrypt $S$ with **Bob's public key** to get $h'$.
> Compare: if $h=h'$ the signature is valid, otherwise it is not.
- **A valid signature tells you two things:** the message was not modified (integrity), and Bob signed it, because only Bob has the private key (authentication).
- **Why hash before signing:** public-key encryption is very slow, so signing a short value is much faster than signing a long file.
- **A signature does not keep the content secret.** Anyone can read $M$. Confidentiality needs encryption as well.
| Goal | Key used | Who can undo it |
| Send a secret to Bob | Bob's public key | Only Bob, with the private key |
| Bob signs | Bob's private key | Everyone, with Bob's public key |
- **Remember:** the private key does what only its owner may do: open letters addressed to the owner and sign the owner's name.
## How a CA creates a certificate
@ Four steps
> Prepare the unsigned certificate: user ID, the user's public key and some other information.
> Compute the hash of all of it.
> Encrypt the hash with the **CA's private key** to get the signature.
> Append the signature, which gives the signed certificate.
- **Verification** needs only the CA's public key. It is preinstalled in the browser or the operating system.
- **Easy to confuse:** a certificate contains the user's public key, never the private key. The signature on it is the CA's, not the user's.
## Distributing a secret key with public-key encryption
Public-key encryption is too slow for large amounts of data. It is used to agree on a symmetric key, and the data is then encrypted with that symmetric key.
- **With a certificate:** A takes B's public key from the certificate, creates a random one-time session key, encrypts it with B's public key and sends it. Only B can open it.
- **Diffie-Hellman:** the two sides exchange public values and each computes the same shared key. The shared key is never sent over the network.
@ Diffie-Hellman with small numbers, $q=23$ and $α=5$
> A chooses the private value 6 and sends $5^6$ mod 23 = 8.
> B chooses the private value 15 and sends $5^{15}$ mod 23 = 19.
> A computes $19^6$ mod 23 = 2. B computes $8^{15}$ mod 23 = 2. The shared key is 2.
> An eavesdropper sees 23, 5, 8 and 19 but would have to find the exponent. With real numbers thousands of bits long this is infeasible.
- **Plain Diffie-Hellman does not know who is on the other side.** A man in the middle can run a separate exchange with each side: A thinks it talks to B, B thinks it talks to A, and the attacker reads everything. So the exchanged values must be signed, and the signatures must be verified with certificates.
? Why is publishing a public key not sufficient?
> A public key does not say whose it is.
> If an attacker publishes a key under A's name, the attacker can read messages meant for A and sign as A.
> A trusted third party must bind the identity to the key with a digital signature. That is a certificate.
? How do a digital signature and a MAC differ?
> A MAC uses a shared secret key, so both sides can create it. A third party cannot decide who did.
> A signature uses a private key: only one person can create it, and anyone can verify it.
> A MAC is much faster, so TLS uses signatures during the handshake and MACs for the data.
? What if an attacker changes the public key inside a certificate?
> The hash of the content changes and no longer matches the hash in the CA's signature.
> Signing it again requires the CA's private key, which the attacker does not have.
`,
String.raw`
## What is X.509
X.509 is the standard that defines the fields of a public-key certificate. It is part of the ITU-T X.500 directory service and is used in S/MIME, IPsec and SSL/TLS. It was issued in 1988 (v1) and revised in 1993 (v2). Version 3 was issued in 1995 and revised in 2000.
## What is in a certificate
| Field | Meaning | Since |
| Version | Whether the certificate is version 1, 2 or 3 | v1 |
| Serial number | A number unique within the CA. Used for revocation | v1 |
| Signature algorithm identifier | The algorithm the CA used to sign | v1 |
| Issuer name | The CA that issued the certificate | v1 |
| Period of validity | First and last date of validity | v1 |
| Subject name | The owner of the certificate | v1 |
| Subject's public key info | The owner's public key and its algorithm | v1 |
| Issuer, subject unique identifier | Distinguishes names that have been reused for different entities | v2 |
| Extensions | Optional extension fields | v3 |
| Signature | The CA's signature over all the fields above | All versions |
- **Remember:** the seven v1 fields answer seven questions: which version, which number, signed how, issued by whom, valid until when, issued to whom, which key. v2 adds two unique identifiers, v3 adds extensions.
- **Notation:** CA<<A>> is the certificate of A issued by the CA. In full: $CA\{V,SN,AI,CA,UCA,A,UA,A_p,T^A\}$, where $A_p$ is the public key of A, $T^A$ is the period of validity, and $UCA$ and $UA$ are the optional unique identifiers. $Y\{I\}$ means $I$ together with the signature of Y.
- **How to read it:** X<<W>> reads "X certifies W". With the public key of X you can verify it and obtain the public key of W.
- **Certificates need no secrecy:** they cannot be modified without detection, so they can be placed in a public directory or sent directly.
## Several CAs and the certification path
The whole world cannot use one CA. A has a certificate from CA X, B has one from CA Z. A knows only the public key of X, so A cannot verify B's certificate directly. Solution: start from the CA you trust, let it introduce the next one, and continue until you reach B.
=
- **CAs form a hierarchy.** The directory entry of each CA holds two kinds of certificates.
- **Forward certificate:** the CA's own certificate generated by another CA. In the entry of X: W<<X>>.
- **Reverse certificate:** a certificate generated by this CA for another CA. In the entry of X: X<<W>>.
@ A verifies the certificate of B: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>
> A trusts X. Use the public key of X to verify X<<W>> and obtain the key of W.
> Use the key of W to verify W<<V>> and obtain the key of V.
> Use the key of V to verify V<<Y>> and obtain the key of Y.
> Use the key of Y to verify Y<<Z>> and obtain the key of Z.
> Use the key of Z to verify Z<<B>> and obtain a trusted copy of B's public key.
- **How to write the path quickly:** go up from the CA of A to the nearest common ancestor, then down to the CA of B. The second letter of one link must be the first letter of the next.
- **The other direction,** B verifies A: Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>>.
- **Shortcut:** if X has issued a cross-certificate for Z, the path is just X<<Z>> Z<<B>>.
## Revocation of certificates
- **Three reasons to revoke before expiry:** the user's private key is assumed to be compromised; the user is no longer certified by this CA; the CA's own certificate is assumed to be compromised.
- **CRL** (certificate revocation list) is the list of certificates that are revoked but not expired, signed by the CA. Each entry has only a serial number and a revocation date.
- **A CRL contains** the signature algorithm, issuer name, this update date, next update date, the revoked certificates and the signature.
- **Why the serial number is sufficient:** serial numbers are unique within a CA, so the CA name plus the serial number identifies exactly one certificate.
- **Why expired certificates are not listed:** they are rejected anyway because they are out of date, and listing them would only make the list longer.
## What v2 lacks and what v3 adds
- **Five limitations of v2:** the subject field is too short to convey the identity; it does not suit applications that identify entities by e-mail address or URL; no security policy information; no way to limit the scope of use; no way to distinguish different keys of the same owner.
- **v3 does not add fixed fields** but a flexible place for extensions. Each extension has an identifier, a criticality indicator and a value. If a critical extension is not recognized, the certificate must be treated as invalid; a noncritical one may be ignored.
| Category of extensions | Question it answers | Examples |
| Key and policy information | Which key, and for what use? | Key usage, Subject key identifier, Certificate policies, Policy mappings |
| Subject and issuer attributes | Any other names? | Subject alternative name: domain name, e-mail, IP address |
| Certification path constraints | Who may be certified next? | Basic constraints, Name constraints, Policy constraints |
- **Basic constraints** is the most important for security. It says whether the subject may act as a CA. Without it, anyone who buys a certificate for their own web site could sign certificates for other web sites.
- **Name constraints:** the CA of a university may issue certificates only for names that belong to that university.
? Why can A trust B's public key without ever having heard of B's CA?
> A already trusts the public key of the CA that issued A's own certificate.
> Each link is a certificate that can be verified with the key obtained from the previous link.
> At the end of the path A has B's public key. If a single link has a wrong signature, is expired or is revoked, the whole path is useless.
? What must be checked when verifying a certificate?
> Whether the CA's signature is correct.
> Whether it is within its period of validity and not in the CRL.
> Whether the name in the certificate is the party you want to talk to.
> The v3 constraints: may the key be used for this purpose, may the issuer act as a CA.
? Which is worse, a compromised user private key or a compromised CA private key?
> User key: only that user can be impersonated. Revoking one certificate solves it.
> CA key: the attacker can sign false certificates for anyone, so every certificate issued by that CA becomes worthless.
`,
String.raw`
## Where the web is threatened
There are three places to attack: the web server, the browser, and the traffic between them. This chapter deals only with the **traffic**. TLS cannot save a server with vulnerabilities or a computer infected with malware.
- **Passive attacks:** only eavesdropping, no modification. Hard to detect, so they must be prevented by encryption.
- **Active attacks:** impersonation, modification, replay. They can be detected with authentication and MACs.
## At which layer should protection be placed
| Layer | Example | Advantage | Drawback |
| Network | IPsec, below TCP | Transparent: all applications are protected without changes | Must be installed in the operating system or network devices |
| Transport | SSL/TLS, just above TCP | General purpose, built into browsers | Applications must call TLS |
| Application | S/MIME, Kerberos | Tailored to the needs of the application | Every application must implement it |
- **Two ways to implement TLS:** as part of the underlying protocol suite, transparent to applications; or embedded in specific software such as a browser.
## The two-layer architecture of TLS
The course presents TLS 1.2 (RFC 5246), which evolved from SSL and runs on top of TCP. TCP takes care of complete, in-order delivery; TLS takes care of confidentiality and integrity.
=
- **Lower layer, the Record Protocol:** fragments, compresses, adds a MAC and encrypts everything that passes through.
- **Upper layer, on top of the Record Protocol:** Handshake (authentication and key agreement), Change Cipher Spec (switch to the new keys), Alert (report errors), Heartbeat (check that the peer is still alive) and application data such as HTTP.
- **Picture it:** the Record Protocol is an armoured truck. The Handshake is the meeting where the locks are chosen. Change Cipher Spec says "from this trip on, use the new lock". Alert is the alarm.
## Session and connection
| | Session | Connection |
| What it is | A security association between a client and a server | One specific transport link |
| Created by | The Handshake Protocol | Opened within an existing session |
| Lifetime | Longer, reusable | Transient |
| Relationship | One session has many connections | Each connection belongs to exactly one session |
A handshake is expensive because of the public-key computation. A browser usually needs several connections to load a page, so parameters are negotiated once per session and each connection generates its own keys from the shared secret.
| Session state: 6 parameters | Meaning |
| Session identifier | A session ID chosen by the server |
| Peer certificate | The X.509v3 certificate of the peer, may be null |
| Compression method | How data is compressed |
| Cipher spec | The encryption algorithm and the MAC algorithm |
| Master secret | The secret shared by both sides |
| Is resumable | Whether new connections may be opened from this session |

| Connection state: 7 parameters | Meaning |
| Server and client random | Two random values, new for each connection |
| Server write MAC secret | The MAC key for data sent by the server |
| Client write MAC secret | The MAC key for data sent by the client |
| Server write key | The encryption key for data sent by the server |
| Client write key | The encryption key for data sent by the client |
| Initialization vectors | The starting values for CBC mode |
| Sequence numbers | Count the records in each direction, starting from 0 |
- **How to classify:** what is agreed once and used for long (algorithms, certificate, master secret) belongs to the session. What must be new each time (random values, keys, IVs, sequence numbers) belongs to the connection.
- **The word "write"** refers to the sender: the client write key is the key the client uses to encrypt, and the server uses the same key to decrypt. The two directions use different keys.
- **Pending and current state:** during the handshake the new keys are prepared in the pending state. They become the current state when the handshake finishes.
? Why are sessions separated from connections?
> A handshake needs public-key computation and several round trips, so it is slow.
> If many connections share one session, negotiation happens only once.
> Each connection still has its own random values and keys, so a disclosed key of one connection does not reveal the others.
? Why does each direction have its own keys?
> With shared keys, an attacker could reflect a record sent by the client back to the client and the MAC would still be correct.
> Separate keys also limit the damage if one key is disclosed.
? How do IPsec and TLS differ from the application's point of view?
> IPsec is at the network layer and protects every packet of every application. Applications need no changes.
> TLS is above TCP and protects individual connections of applications that use it. It is available in every browser.
`,
String.raw`
## The Record Protocol provides two services
- **Confidentiality:** symmetric encryption of the data.
- **Message integrity:** a MAC. Both use keys agreed by the Handshake Protocol.
@ Five steps at the sender
> **Fragmentation:** divide the data into blocks of limited size.
> **Compression:** optional, usually not used by default.
> **Add the MAC:** computed over the compressed block and appended.
> **Encryption:** encrypt the compressed block together with the MAC.
> **Append the header:** add a header in the clear and pass the record to TCP.
=
- **The receiver does the reverse:** read the header, decrypt, verify the MAC, decompress, reassemble.
- **Why compress before encrypting:** ciphertext looks random, so it cannot be compressed any more.
- **Why the header is not encrypted:** the receiver must know the type and length before it can process the record.
- **Remember the five steps:** cut, compress, seal, lock, label.
## What the MAC is computed over
=
- **The sequence number** $"seq_num"$ is not transmitted; each side counts by itself. If an attacker deletes, replays or reorders records, the counters no longer agree and the MAC is wrong.
- **type and length** are included so that nobody can change the header without detection, even though it is in the clear.
| Part of the record | Encrypted? | Content |
| Content type | No | Change Cipher Spec, Alert, Handshake, application data, Heartbeat |
| Major, minor version | No | Version number |
| Compressed length | No | Length of the block |
| Data | Yes | Possibly compressed |
| MAC | Yes | 0, 16 (MD5) or 20 bytes (SHA-1) |
## Change Cipher Spec
The smallest protocol: one message of exactly 1 byte with the value 1. It means "from the next record on, I use the keys we have just agreed". When it is sent or received, the pending state is copied into the current state.
- **Why a separate signal is needed:** the receiver must know exactly from which record the keys change, otherwise decryption fails.
## Alert
A message of 2 bytes: the first is the level, the second is the code. Alerts are compressed and encrypted like other data.
| Level | Consequence | Codes |
| fatal | The connection is terminated immediately and the session allows no new connections | unexpected_message, bad_record_mac, decompression_failure, handshake_failure, illegal_parameter |
| warning | For information, the receiver decides | close_notify, no_certificate, bad_certificate, unsupported_certificate, certificate_revoked, certificate_expired, certificate_unknown |
- **Remember:** the codes about certificates and close_notify are warnings. The codes that report a broken protocol or modified data are fatal.
- **bad_record_mac is fatal** because a wrong MAC means that the data was modified or the keys do not match, so continuing is not safe.
- **close_notify** closes the connection properly. Without it the receiver cannot distinguish "everything has been sent" from "an attacker cut the connection".
? What happens if an attacker replays an old TLS record in the same connection?
> The receiver has already increased its sequence number, so it computes the MAC with a different number.
> The MAC does not match; the receiver sends a fatal bad_record_mac and closes the connection.
? Why does a fatal alert also forbid new connections on that session?
> A serious error suggests that the secrets or parameters of the session may be compromised.
> A new connection would use the same master secret and could not be trusted either. A full handshake is needed again.
? The record header is in the clear. What does an eavesdropper learn?
> The type, version and length of the record, but not the content.
> If the header is changed the MAC is wrong, because type and length are part of the MAC calculation.
`,
String.raw`
## What the handshake is for
Before sending data, the two sides must do three things: **authenticate each other**, **negotiate algorithms** for encryption and MAC, and **agree on keys**. Every handshake message has a type (1 byte), a length (3 bytes) and content (0 or more bytes).
=
@ Phase 1: establish security capabilities
> client_hello: "This is the highest version I support, my random value, a session ID, and the cipher suites and compression methods I know, in order of preference."
> server_hello: "We use this version. This is my random value, the session ID, and the one cipher suite and one compression method I chose from your list."
@ Phase 2: server authentication and key exchange
> certificate: the X.509 certificate of the server. Always sent except with anonymous Diffie-Hellman.
> server_key_exchange: sent only if the certificate is not sufficient to agree on a key.
> certificate_request: sent only if the client should also present a certificate.
> server_hello_done: "I have finished." Always required.
@ Phase 3: client authentication and key exchange
> certificate: sent only if requested.
> client_key_exchange: required; the content depends on the key exchange method.
> certificate_verify: a signature proving possession of the private key that matches the certificate just sent.
@ Phase 4: finish
> The client sends change_cipher_spec, then finished.
> The server sends change_cipher_spec, then finished.
- **The random value** has 32 bytes: a 4-byte timestamp and 28 random bytes. The two values make every handshake produce different keys, so replaying an old handshake is useless.
- **Session ID:** zero means the client wants a new session. A nonzero value means it wants to resume an old session and save the heavy computation.
- **The version** chosen is the lower of the two, because both sides must understand it.
- **The cipher suite** consists of the key exchange method and the CipherSpec: cipher algorithm, MAC algorithm, stream or block, hash size, IV size, whether it is exportable, key material.
## Four key exchange methods
| Method | Where the public value is | How secure |
| RSA | The client creates the secret and encrypts it with the public key in the server's certificate | Good, but if the server's private key leaks, old sessions can be read |
| Fixed DH | Fixed DH parameters inside the certificate | The same two peers always get the same secret |
| Ephemeral DH | DH parameters created each time and signed by the server | The best of the three DH options: temporary, authenticated keys |
| Anonymous DH | Sent directly, no signature, no certificate | Vulnerable to a man-in-the-middle attack |

| Message | RSA | Fixed DH | Ephemeral DH | Anonymous DH |
| certificate (server) | Yes | Yes, with DH parameters | Yes | No |
| server_key_exchange | No (*) | No | Yes, signed | Yes, unsigned |
| client_key_exchange | The encrypted secret | Null | DH value | DH value |
- (*) RSA needs server_key_exchange when the key in the certificate may only be used for signatures, not for encryption. The server then sends a temporary RSA key with a signature.
- **How to derive this table instead of learning it by heart:** ask "after reading the certificate, does the client have enough data to compute the shared secret?". If so, server_key_exchange is not needed.
- **The server's signature** covers the hash of the two random values and the parameters. With the random values included, an old signature cannot be reused in another handshake.
- **In the course material:** DSS signatures use the SHA-1 hash; RSA signatures concatenate an MD5 hash and a SHA-1 hash.
## Two messages that are often asked about
- **certificate_verify:** a certificate is public and anyone can copy and send it. Only by signing all the previous messages together with the master secret can the client prove that it is the owner.
- **finished:** the first message under the new keys. It contains a hash of all handshake messages, the master secret and the sender's identity. If someone in the middle changed the list of algorithms to force a weak one, the two hashes differ and the handshake fails.
## From the first secret to the six keys
=
@ Three steps
> Both sides share the pre_master_secret: the client creates and sends it (RSA), or both compute it (Diffie-Hellman).
> Each side computes the master_secret from the pre_master_secret and the two random values. It is not sent over the network.
> From the master_secret and the two random values, repeated hashing with 'A', 'BB', 'CCC'… gives a key_block of sufficient length, which is divided into six parts.
- **Order of division:** client write MAC secret, server write MAC secret, client write key, server write key, client write IV, server write IV.
- **Remember:** MAC, key, IV. In each, client first, then server.
- **Why add** 'A', 'BB', 'CCC': so that each round of hashing gives a different piece, and the pieces can be joined to any length.
## Beyond the course: practice today
In the exam, answer according to the course material. This part is here so that other sources do not confuse you.
- The key_block formula with 'A', 'BB' and the combination of MD5 with SHA-1 come from SSL 3.0. Real TLS 1.2 uses a pseudorandom function based on HMAC with SHA-256. The idea is the same: expand the shared secret and two random values into several keys.
- RC4, DES, MD5 and SHA-1 are considered weak today. Compression in TLS has also been removed because it leaks information.
- TLS 1.3 (RFC 8446, 2018) shortens the handshake, drops RSA key exchange and fixed DH, and keeps only the ephemeral kind.
? How can a man in the middle break Anonymous DH?
> Intercept the DH values of both sides and replace them with its own.
> It shares one key with the client and another with the server, decrypts and re-encrypts, and so reads everything.
> Neither side notices, because there is no certificate or signature to check.
? In the RSA method, why does the server send only a certificate and sign nothing?
> The client encrypts the pre_master_secret with the public key in the certificate.
> Only the server has the private key to decrypt it, and only then can it compute the correct master_secret.
> A correct finished message shows that the server could decrypt it, so it is the real owner of the certificate.
? Why are both random values used when computing the keys?
> So that each connection has different keys, even with the same master_secret.
> Each side contributes its own randomness, so replaying old messages of one side cannot reproduce the old keys.
`
];
