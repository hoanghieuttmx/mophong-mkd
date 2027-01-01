// Bản tiếng Anh của cau-hoi.js và goi-y.js cùng thư mục. Mỗi câu là một khối: dòng đầu là mã câu, rồi các dòng
//   q câu hỏi    o các đáp án (đáp án ĐÚNG đứng đầu)    e giải thích    y các ý chấm điểm    g gợi ý (câu tự luận: một gợi ý mỗi ý)
// Các phần trong một dòng cách nhau bằng " | ", số lượng và thứ tự phải khớp bản tiếng Việt. Bối cảnh: "bc1", t là tên, m là từng dòng tình huống.
// *chữ* là từ khoá: trong q là từ cho biết câu hỏi về cái gì, trong e và y là từ nên có trong câu trả lời. Từ nào cũng phải có nghĩa trong tu-khoa.js.
const CAU_EN = Object.fromEntries(String.raw`
1tn1
q A and B already share an *old key*. They use it to encrypt a *new key* and send it over the network. What is the main weakness of this method?
o If one key is disclosed, all later keys are disclosed too | It needs a third party that is always online | It cannot be used for link encryption | The new key has to be shorter than the old key
e Whoever has the old key can open the message that carries the new key, and so on like a chain. An attacker who gets one key gets all *subsequent keys*. The method works for both link and end-to-end encryption.
g Key 6 is sent in a message encrypted with key 5, and key 7 in a message encrypted with key 6. What happens if the attacker has key 5?
1tn2
q Which *key distribution* option is best for *end-to-end encryption* in a large network?
o A third party C delivers the key over encrypted links to A and B | A selects a key and physically delivers it to B | A third party physically delivers the key to A and B | All machines share one preinstalled key
e Each machine needs only one *permanent key* shared with C, the *trusted third party*. C issues a key for each pair when needed. *Physical delivery* is not practical when there are very many pairs.
g End-to-end encryption has very many pairs, far apart. Which option lets each machine hold only one long-term key?
1tn3
q A network has 200 hosts and *each pair* of hosts uses its own *secret key*. How many keys are needed in total?
o 19,900 | 200 | 39,800 | 40,000
e *n(n − 1)/2* = 200 × 199/2 = 19,900. The answer 39,800 forgets to divide by 2 and counts each pair twice.
g The number of pairs among n hosts is n(n − 1)/2.
1tn4
q Why should *symmetric keys* be *changed frequently*?
o To limit the amount of data compromised if an attacker learns a key | To make the encryption algorithm run faster | To make the ciphertext shorter than the plaintext | So that the key no longer has to be kept secret
e Each key protects only part of the data, so *frequent key changes* limit the data that is *compromised* when one key is disclosed.
g Think about how much data one key protects, and what happens if that key is found.
1tn5
q Where does *link encryption* protect data?
o On each link between two directly connected devices | All the way from sender to receiver, unreadable to devices in between | Only on the hard disk of the receiver | Only at the application layer of the sender
e Each device on the path decrypts the data and encrypts it again for the next link. The second option describes *end-to-end encryption*.
g Distinguish "link" (between two neighbouring devices) from "end-to-end" (between the two hosts that communicate).
1tn6
q An attacker *copies a valid message* and *sends it again*, unchanged, the next day. What kind of attack is this?
o Replay attack | Offline dictionary attack | Man-in-the-middle attack | Traffic analysis
e A *replay attack* does not require decrypting the message. Countermeasures: *timestamp*, *nonce* or *sequence number*.
g The name of the attack says exactly what is done: record, then send once more.
1tn7
q What does the *notation* E(K, [X ‖ Y]) mean?
o Concatenate X and Y, then encrypt the whole block with K | Encrypt X with K, then append Y in the clear | Add X and Y, then encrypt the sum with K | Encrypt X with key K and encrypt Y with key X
e The symbol ‖ means *concatenation*. Everything inside the square brackets is inside the encrypted block.
g The symbol ‖ is concatenation. Look at what the square brackets enclose.
1tn8
q What does a *MAC* lack compared with a *digital signature*?
o It cannot prove to a third party who created it | It cannot detect modified data | It cannot be used for long messages | It cannot be computed as fast
e Both sides hold the same *shared secret key*, so either side could have created the MAC. A MAC still detects modification and is much faster than a signature.
g A MAC uses one key shared by both sides. Can a third party tell which side created it?
2tn1
q In Kerberos, why can a *workstation* not be *trusted* to identify its users?
o A user may have full control of the workstation | The workstation is too slow to encrypt data | The workstation has no fixed IP address | The workstation cannot store passwords
e The person at the workstation can change its software and make it claim any name, so *impersonation* is easy.
g Who sits at the workstation and can change the software on it?
2tn2
q What kind of cryptography does *Kerberos v4* use?
o Symmetric encryption only | Public-key encryption only | Public-key for login, symmetric for data | Hash functions only, no encryption
e Every key in Kerberos (K_c, K_tgs, K_v and the session keys) is a symmetric key. Kerberos relies exclusively on *symmetric encryption*.
g List the keys in Kerberos: K_c, K_tgs, K_v, session keys. Is there any public/private key pair?
2tn3
q Which key is used to encrypt the *ticket-granting ticket*, Ticket_tgs?
o K_tgs | K_c | K_v | K_(c,tgs)
e A ticket is encrypted with the *long-term key* of the server that has to read it. This ticket is read by the *TGS*.
g Who opens this ticket and reads it? A ticket is encrypted with the long-term key of its reader.
2tn4
q In Kerberos v4, where does the client obtain the *session key* K_(c,v)?
o From the TGS reply, decrypted with K_(c,tgs) | By decrypting Ticket_v with K_v | From the user's password | From the message V sends in step 6
e Message 4 is E(K_(c,tgs), [K_(c,v) ‖ …]). The client does not know K_v, so it cannot open the *service-granting ticket*.
g The client does not have K_v. So the session key must arrive in a message the client can open. Which one?
2tn5
q How does an *authenticator* differ from a *ticket*?
o Created by the client, used once, very short lifetime | Created by the TGS, reusable until it expires | Created by the AS and encrypted with K_c | Created by server V to prove that it is genuine
e The client encrypts its name, address and current time with the *session key* to prove that it is the owner of the ticket. An authenticator is *used only once*.
g Recall the comparison table: who creates it, which key, how many times it is used.
2tn6
q In step 6 of Kerberos v4, why does V send *TS_5 + 1* encrypted with K_(c,v)?
o To prove that V is the genuine server | To extend the lifetime of Ticket_v | To synchronize its clock with the client | To give the client a new session key
e This is *mutual authentication*. Only the holder of K_v can open the ticket, get K_(c,v) and then read TS_5.
g To compute TS_5 + 1 you must first read TS_5. Which keys are needed for that?
2tn7
q In the *more secure authentication dialogue*, the AS replies with E(K_c, Ticket_tgs). Which problem of the *simple authentication dialogue* does this solve?
o The password no longer travels over the network | The application server is authenticated | Tickets can no longer be replayed | The TGS is no longer needed
e The user proves knowledge of the *password* by decrypting the reply locally, so there is no *plaintext transmission* of the password. Ticket replay and false servers are still problems.
g Compare message 1 of the two dialogues: is P_c still sent? Where is K_c computed?
2tn8
q A user logs on once in the morning, then uses the print server 5 times and the mail server 3 times. The tickets have not expired. How many times must the client *contact the TGS*?
o 2 times | 8 times | once | 5 times
e The TGS is contacted *once per type of service*: print and mail. Later requests reuse Ticket_v.
g The TGS exchange happens once per type of service. How many types of service are there?
3tn1
q What must two *realms* have in advance so that a client in realm A can use a server in realm B?
o A secret key shared by the two Kerberos servers | A list of each other's user passwords | The same authentication server (AS) | An X.509 certificate for every user
e The TGS of realm A uses this *shared secret key* to create a ticket that the TGS of realm B can open. This is *interrealm authentication*. Passwords never leave the realm.
g The TGS of realm A must write a ticket that the TGS of realm B can open. What do they need in common?
3tn2
q Kerberos v4 is used by 12 *realms*, and every pair must trust each other. How many *interrealm keys* are needed?
o 66 | 132 | 12 | 144
e *N(N − 1)/2* = 12 × 11/2 = 66. The answer 132 counts each pair twice.
g One key per pair of realms: N(N − 1)/2.
3tn3
q Why is the maximum *ticket lifetime* in Kerberos v4 about 21 hours?
o The lifetime field has 8 bits in units of 5 minutes | Clocks drift apart after 21 hours | DES is secure for only 21 hours | Passwords must be changed every day
e 2^8 × 5 = 1280 minutes, about 21.3 hours. Version 5 uses an explicit *start time* and *end time*.
g How many bits does this field have, and how many minutes is one unit?
3tn4
q Where is the *ticket* in message 2 of *Kerberos v5*?
o Outside the part encrypted with K_c | Inside the part encrypted with K_c | Inside Nonce_1 | It is not sent until step 4
e The ticket is already encrypted with K_tgs, so encrypting it again with K_c is a waste. This is the *double encryption* deficiency of v4.
g The "double encryption" deficiency of v4 is fixed by moving the ticket.
3tn5
q What is the purpose of the *nonce* field in Kerberos v5?
o It shows the client that the reply is fresh and matches the request | It tells the server which realm the user belongs to | It is a separate session key for each connection | It records the ticket features that were granted
e The client sends a random value and expects the same value back in the encrypted part, so a *replay* is detected. The other options describe Realm, *Subkey* and Flags.
g A nonce is a random number used once, sent and then returned. What can the sender check?
3tn6
q An attacker requests message 2 in a victim's name, then *guesses the password* offline. How does v5 make this harder?
o Preauthentication | Moving the ticket outside the encrypted part | Using ASN.1 and BER | Adding the Realm field
e With *preauthentication*, the AS answers only after the requester proves knowledge of the password, so nobody can freely collect ciphertext made with someone else's key.
g The requester must prove knowledge of the password before the AS replies.
3tn7
q A print server has to access a file on a file server *on behalf of* the user. Which v5 feature allows this?
o Authentication forwarding | Interrealm authentication | Subsession key | Preauthentication
e Version 4 does not allow a server to carry the user's *credentials* to another server. *Authentication forwarding* in v5 does.
g The print server must carry the user's rights to another server. Version 4 cannot do this.
3tn8
q Which shortcoming of Kerberos v4 is a *technical deficiency*, not an *environmental shortcoming*?
o Use of PCBC encryption mode | Use of IP addresses only | Byte order chosen by the sender | Limited ticket lifetime
e The technical deficiencies are *double encryption*, *PCBC encryption*, *session keys* and *password attacks*.
g Environmental shortcomings tie v4 to its original context (DES, IP, byte order, lifetime). Technical deficiencies concern how cryptography is used.
4tn1
q What is the danger of a *public announcement* of public keys, for example on a personal web page?
o Anyone can publish their own key under your name | Revealing the public key reveals the private key | A public key can be used only once | Others can use it to sign for you
e A public key does not have to be secret, but its *ownership* must be certain. Anyone can *forge* such an announcement, so a *public-key certificate* is needed.
g A public key need not be secret. The problem is knowing whose key it is.
4tn2
q Bob creates a *digital signature* on a message. Which key does he use, and on what?
o Bob's private key, on the hash of the message | Bob's public key, on the hash of the message | Alice's public key, on the whole message | A shared session key, on the hash of the message
e Only Bob has his *private key*, so only Bob can sign. He signs the *hash value* because public-key encryption is slow.
g Something only Bob can do needs a key only Bob has. And public-key encryption is slow, so the whole message is not signed.
4tn3
q Alice receives M and Bob's *signature* S. Which key does she need to *verify* it?
o Bob's public key | Bob's private key | Alice's private key | Alice's public key
e Alice decrypts S with Bob's *public key* and compares the result with the *hash value* she computes herself.
g A signature made with one key of a pair is verified with the other key of the same pair.
4tn4
q Whose signature is on the *certificate* of a web site?
o The CA that issued the certificate | The owner of the web site | The user's browser | The Internet service provider
e The *certificate authority* signs with its own *private key* and vouches that the public key inside belongs to the web site.
g Who guarantees that "this key really belongs to this web site"?
4tn5
q *Diffie-Hellman* with q = 11 and α = 2. A chooses the private value 3, B chooses the private value 4. What is the *shared key*?
o 4 | 8 | 5 | 7
e A sends 2^3 = 8. B sends 2^4 mod 11 = 5. Shared key: 5^3 mod 11 = 4 and 8^4 mod 11 = 4. The values 8 and 5 are the two *public values*.
g Compute 2^3 and 2^4 modulo 11: these are the two values sent. Then raise the other side's value to your own private value.
4tn6
q Why is basic *Diffie-Hellman* vulnerable to a *man-in-the-middle attack*?
o Neither side can check who sent the value it received | The shared key is sent over the network in the clear | The prime q must be secret but is transmitted | The two sides compute two different keys
e There is *no authentication*. The attacker replaces both public values with its own. The fix is *digital signatures* and certificates. q and α are public anyway.
g Does basic Diffie-Hellman include any signature or certificate?
4tn7
q A message has a *valid digital signature*. What is still *not guaranteed*?
o The content is confidential | The content was not modified | The signer has the matching private key | The hash of the content matches
e A signature gives *authentication* and *integrity* but not *confidentiality*. Encryption is needed for that.
g When Bob signs, is M hidden, or still sent in the clear together with S?
4tn8
q Why is public-key encryption usually used to distribute a *secret key* rather than to encrypt the data itself?
o Public-key encryption is much slower | Public-key encryption works only on digits | Data encrypted with a public key cannot be decrypted | Symmetric keys do not have to be secret
e Use the slow *public-key encryption* once on a short key, then the fast *symmetric encryption* on the long data.
g Compare the speed of the two kinds of encryption.
5tn1
q Which series of recommendations does *X.509* belong to?
o X.500, directory service | RFC 5246, TLS | RFC 4120, Kerberos | IEEE 802.11, WiFi
e The ITU-T X.500 series defines a *directory service*. X.509 defines authentication services and the *certificate format*.
g X.509 is part of the ITU-T directory service.
5tn2
q What does the *notation* X<<W>> mean?
o The certificate of W issued by X | The certificate of X issued by W | X and W have certified each other | X has revoked the certificate of W
e The *issuer* is written outside, the *subject* inside the brackets.
g Convention: the issuer is outside, the owner of the certificate inside the brackets.
5tn3
q *CA hierarchy*: V is the parent of W and Y, W is the parent of X, Y is the parent of Z. X certifies A, Z certifies B. Which *certification path* lets B verify A?
o Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>> | X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>> | Y<<Z>> V<<Y>> W<<V>> X<<W>> A<<X>> | Z<<X>> X<<A>>
e B trusts Z, so the *chain of certificates* starts at Z. The second option is the path for A to verify B. The last one works only if Z has a cross-certificate for X.
g Which CA does B already trust? The path starts there, goes up to the common ancestor, then down to the CA of A.
5tn4
q Which field exists only from *X.509 version 3*?
o Extensions | Serial number | Issuer unique identifier | Period of validity
e The two *unique identifiers* were added in v2. Serial number and validity exist since v1. Version 3 added *extensions*.
g v1 has seven basic fields, v2 adds two unique identifiers. v3 adds a flexible mechanism.
5tn5
q What does each *revoked certificate* entry in a *CRL* contain?
o Serial number and revocation date | Subject name and public key | The whole revoked certificate | The compromised private key
e *Serial numbers* are unique within a CA, so the number is sufficient to identify the certificate. The entry also holds the *revocation date*.
g You need the shortest information that identifies one certificate of that CA, plus a time.
5tn6
q An extension is marked *critical* but the software does not *recognize* it. What must the software do?
o Reject the certificate | Ignore the extension and continue | Ask the CA for a v1 certificate | Treat it as noncritical
e Critical means it must not be ignored: the certificate is treated as *invalid*. Only a *noncritical* extension may be ignored.
g Critical means too important to ignore.
5tn7
q Which *extension* prevents the owner of a web site from *issuing certificates* for other web sites?
o Basic constraints | Subject alternative name | Private-key usage period | Subject directory attributes
e *Basic constraints* states whether the subject may act as a CA and how long the following path may be.
g You need a field that says whether the subject is a CA.
5tn8
q Why can certificates be placed in a *public directory* without special protection?
o Any change makes the CA signature invalid | The directory has encrypted all certificates | A certificate contains no information | Only the CA can read certificates
e A certificate is *unforgeable*, so anyone may keep it. It also contains only public information.
g If someone modifies the content of a certificate, what no longer matches?
6tn1
q Where is *TLS* located in the *protocol stack*?
o Above TCP, below HTTP | Below IP, above Ethernet | Between IP and TCP | Inside HTTP, replacing TCP
e TLS relies on TCP for *reliable* end-to-end delivery, then protects the data of the *application layer*.
g TLS needs a lower layer that delivers data completely and in order, and it serves the web protocols above.
6tn2
q Which approach protects all applications on a host *without modifying* any of them?
o IPsec | S/MIME | TLS embedded in the browser | Kerberos
e *IPsec* works at the *network layer*, so it is *transparent* to everything above it.
g The lower the layer, the more applications are protected without noticing.
6tn3
q What is the relationship between a *TLS session* and a *TLS connection*?
o One session is shared by many connections | One connection contains many sessions | Each connection must create a new session | They are two names for the same thing
e One *handshake* creates the session. Many connections can then be opened without negotiating again.
g A browser opens several connections to the same server but wants only one handshake.
6tn4
q Which parameter belongs to the *session state*?
o Master secret | Client write key | Sequence number | Initialization vector
e The *master secret* is shared by the whole session. Keys, IVs and sequence numbers belong to the *connection state*.
g Things agreed once and used for long belong to the session. Things that must be new each time belong to the connection.
6tn5
q Which key does the server use to *decrypt* data sent by the client?
o Client write key | Server write key | Server write MAC secret | Master secret
e "Write" refers to the sender. The client encrypts with the *client write key* and the server decrypts with the same key.
g "Write" is seen from the sender. Who is sending here?
6tn6
q Which protocol does *not run on top of* the *TLS Record Protocol*?
o TCP | Handshake | Alert | Change Cipher Spec
e TCP is just below the Record Protocol. The other three, plus Heartbeat and HTTP, are above it.
g Three TLS subprotocols are above the Record Protocol. Which one is below?
6tn7
q Which threat is a *passive attack*?
o Eavesdropping on traffic | Changing the amount in a transaction | Impersonating a bank server | Resending an old request
e A passive attack only listens (*eavesdropping*), so it is hard to detect. The other three are *active attacks*.
g Passive means the data is not touched.
6tn8
q During the *handshake*, where are the new keys kept before they are used?
o Pending state | Current state | Record header | Server certificate
e *Change Cipher Spec* copies the *pending state* into the *current state*. Only then do the new keys take effect.
g Change Cipher Spec copies which state into which?
7tn1
q What is the *order of operations* of the *TLS Record Protocol* at the sender?
o Fragment, compress, add MAC, encrypt, append header | Compress, fragment, encrypt, add MAC, append header | Fragment, encrypt, compress, add MAC, append header | Append header, fragment, compress, add MAC, encrypt
e *Fragmentation*, *compression*, *MAC*, *encryption*, *header*. The MAC is computed before encryption, so the MAC is encrypted too.
g Memory aid: cut, compress, seal, lock, label.
7tn2
q Why is the *sequence number* included in the *MAC* calculation?
o To detect records that are replayed, deleted or reordered | To make the record shorter | To tell the receiver which cipher is used | To hide the length of the record
e Each side counts by itself. A record in the wrong place has a different sequence number, so the MAC does not match. This stops *replay* and *reordering*.
g Each side counts the records. What happens to the count when a record arrives in the wrong place?
7tn3
q What is the format of the *Change Cipher Spec* message?
o 1 byte with the value 1 | 2 bytes: level and code | 4 bytes: type and length | 32 random bytes
e It is a *single byte* with the value 1. Two bytes is an Alert, four bytes is the handshake header, 32 bytes is the random value in client_hello.
g This is the smallest message in TLS.
7tn4
q What happens when a *fatal* *alert* is received?
o The connection is closed at once and the session allows no new connections | The warning is logged and transmission continues | The faulty record is sent again | The sides switch to unencrypted transmission
e TLS *immediately terminates* the connection. Other connections of the session may continue, but *no new connections* may be established on it.
g Fatal is a serious error. Should the secrets of this session still be trusted?
7tn5
q Which alert has the level *warning*?
o close_notify | bad_record_mac | handshake_failure | unexpected_message
e *close_notify* says the sender will not send any more messages. The other three are *fatal*.
g Three of the four report a broken protocol or modified data. The other is only a goodbye.
7tn6
q Which part of a *TLS record* is *not encrypted*?
o Content type and length | MAC | Compressed data | Uncompressed data
e The *header* stays *in the clear* so that the receiver knows how to process the record. The MAC is encrypted together with the data.
g What must the receiver know before it can decrypt?
7tn7
q A record has a *20-byte MAC*. Which *hash algorithm* is used?
o SHA-1 | MD5 | DES | RC4
e *MD5* gives 16 bytes, *SHA-1* gives 20 bytes. DES and RC4 are encryption algorithms.
g Two hash functions in the course: one gives 16 bytes, the other 20 bytes.
7tn8
q Why must *compression* be done before *encryption* and not after it?
o Ciphertext looks random, so it cannot be compressed | Compressing afterwards reveals the key | Encryption works only on compressed data | Compression damages the MAC
e Compression uses *repeated patterns* in the data, and good encryption removes all patterns from the *ciphertext*.
g A compression algorithm looks for repetition. Does ciphertext contain repetition?
8tn1
q Which message starts the *TLS handshake*?
o client_hello | server_hello | certificate | finished
e In *client_hello* the client gives its version, random value, session ID, list of *cipher suites* and compression methods.
g Who opens the connection, the client or the server?
8tn2
q With which *key exchange method* does the server *not send a certificate*?
o Anonymous Diffie-Hellman | RSA | Fixed Diffie-Hellman | Ephemeral Diffie-Hellman
e Anonymous means *no authentication*, so *Anonymous Diffie-Hellman* is vulnerable to a *man-in-the-middle attack*.
g Which method provides no authentication at all?
8tn3
q With *Ephemeral Diffie-Hellman*, which message carries the server's *DH parameters*?
o server_key_exchange | certificate | server_hello | certificate_request
e The parameters are created for this handshake (*one-time* keys), so they cannot be in the certificate. *server_key_exchange* also carries the server's signature.
g Parameters that were just created cannot already be in the certificate. A separate message is needed.
8tn4
q In the *RSA* method, what does *client_key_exchange* contain?
o pre_master_secret encrypted with the server's public key | master_secret encrypted with the client's private key | The client's Diffie-Hellman value | Nothing
e Only the server has the *private key* to open it. The *pre_master_secret* is sent, the master_secret never is.
g The client creates a secret that only the server may read. Which key must it use?
8tn5
q What does *certificate_verify* prove?
o The client owns the private key that matches its certificate | The server certificate has not expired | Both sides chose the same cipher suite | The CA that issued the certificate is trusted
e A certificate is public and anyone can send it. Only the owner of the *private key* can create this *signature*.
g Anyone can copy a certificate. What must you do to prove you are its owner?
8tn6
q The client supports up to TLS 1.2, the server only up to TLS 1.1. Which *version* does *server_hello* contain?
o TLS 1.1 | TLS 1.2 | SSL 3.0 | Both, so that the client can choose
e The *lower* of the two versions is chosen, because both sides must understand it.
g Both sides must understand the chosen version.
8tn7
q What does a *session ID* of zero in client_hello mean?
o The client wants to create a new session | The client wants to resume an old session | The client does not support encryption | The handshake has failed
e Zero means a *new session*. A nonzero value means the client wants to *resume* an existing session.
g A nonzero session ID means reusing an existing session.
8tn8
q In which order is the *key_block* divided?
o MAC secrets, write keys, then IVs; client first in each | Write keys, IVs, then MAC secrets; client first in each | All three client parts, then all three server parts | IVs, write keys, then MAC secrets; server first in each
e Client *write MAC secret*, server write MAC secret, client *write key*, server write key, client *write IV*, server write IV.
g Memory aid: MAC, key, IV. Within each, which side comes first?
1ds1
q The strength of a *cryptographic system* depends only on the encryption algorithm, not on the *key distribution* technique.
e If the key is disclosed during delivery, even a strong algorithm does not help. The strength rests on the *key distribution technique*.
g If the algorithm is good but the key leaks in transit, is the data still safe?
1ds2
q *Physical delivery* of keys is reasonable for *link encryption*.
e Each device needs a key only with the device at the other end of the link, so the number of pairs is small and fixed.
g Link encryption needs keys only between neighbouring devices. Is the number of pairs large or small?
1ds3
q To *replay* a message, the attacker must first *decrypt* it.
e Copying and resending it unchanged is enough. Encryption alone is not sufficient, a *timestamp* or *nonce* is needed.
g Do you need to understand a cash voucher to photocopy it?
2ds1
q In Kerberos v4, the client can read the contents of *Ticket_tgs* because the ticket is sent to it.
e The ticket is *encrypted with K_tgs*, known only to the AS and the TGS. The client gets the session key from the part outside the ticket.
g Which key encrypts the ticket, and does the client have that key?
2ds2
q One *Ticket_v* can be used for many service sessions until it *expires*.
e A ticket is *reusable*. An authenticator must be created anew each time.
g Ticket or authenticator: which one is used many times?
2ds3
q The *more secure authentication dialogue* already *authenticates the server* V to the user.
e V only receives the ticket and sends nothing back to prove that it could open it. Step 6 of v4 solves this with *mutual authentication*.
g In this dialogue, does V send anything back to prove its identity?
3ds1
q *Kerberos v5* requires *DES*, just like v4.
e In v5 the ciphertext is tagged with an *encryption type identifier*, so any algorithm can be used.
g "Encryption system dependence" is a shortcoming of which version, and how is it fixed?
3ds2
q In *interrealm* access, the TGS of realm A treats the *remote TGS* of realm B as an ordinary application server.
e So the *local TGS* issues a ticket for it in exactly the same way as for any other server.
g How does the TGS of realm A issue a ticket for the TGS of realm B? Is it different from a ticket for a printer?
3ds3
q *Preauthentication* in v5 completely removes the risk of *password guessing*.
e It only stops free requests for ciphertext. An eavesdropper can still test passwords on captured messages, so a *weak password* is still dangerous. It makes *password attacks* harder but does not prevent them.
g Which messages encrypted with a password-based key can an eavesdropper still capture?
4ds1
q A *public-key certificate* contains the owner's *private key*, encrypted by the CA.
e A certificate contains only the *public key*. The private key never leaves its owner.
g Is a private key ever sent to anyone else?
4ds2
q In *Diffie-Hellman*, the *shared secret key* is never sent over the network.
e The two sides exchange only *public values* and compute the shared key themselves.
g Recall what the two sides really send to each other in Diffie-Hellman.
4ds3
q To *verify* a signature you need the signer's *private key*.
e Only the *public key* is needed. Anyone with the private key could forge signatures.
g If every verifier had the signer's private key, would the signature mean anything?
5ds1
q A certificate that has *not expired* is always *valid*.
e It may have been *revoked* before its expiry date, so the *CRL* must be checked too.
g Besides expiry, how else can a certificate lose its validity?
5ds2
q A *CRL* must also list certificates that have already *expired*.
e It lists only certificates that are *revoked but not expired*. Expired ones are rejected anyway.
g Is a list needed to reject a certificate that is already out of date?
5ds3
q In the directory entry of CA X, W<<X>> is a *forward certificate*.
e A forward certificate is a certificate of X generated by another CA. X<<W>> is a *reverse certificate*.
g Is a forward certificate issued by others for you, or by you for others?
6ds1
q *TLS* also protects a web server against *vulnerabilities* in its own code.
e TLS protects only the *traffic* between the browser and the server.
g Which of the three does TLS protect: server, browser, or the traffic between them?
6ds2
q The two directions of a *TLS connection* use *different keys*.
e There is a separate *client write key* and *server write key*, and separate MAC secrets.
g Recall the key names in the connection state: client write key, server write key.
6ds3
q The *sequence number* is a *session* parameter shared by all connections.
e It belongs to the *connection state*. Each direction counts separately, starting from 0.
g Sequence numbers count the records of what, a session or a connection?
7ds1
q *Alert* messages are always sent *in the clear* so that the other side can read them.
e Alerts are *compressed and encrypted* like other data, as specified by the *current state*.
g Do alerts pass through the Record Protocol like other protocols?
7ds2
q In a TLS record, the *MAC* is computed *before encryption*.
e The MAC is computed over the *compressed data*, then the data and the MAC are encrypted together.
g Look again at the order of the five steps.
7ds3
q *certificate_expired* is a *fatal* alert.
e In the course material, the alerts about certificates belong to the *warning* level.
g Which group contains the alerts about certificates?
8ds1
q The client encrypts the *master_secret* and sends it to the server.
e With RSA, what is sent is the *pre_master_secret*. Each side *computes* the master_secret itself.
g Distinguish pre_master_secret from master_secret. Which one is sent?
8ds2
q *finished* is the first message protected with the new keys.
e It is sent immediately after *change_cipher_spec*.
g Which message is sent just before finished, and what does it do?
8ds3
q *Fixed Diffie-Hellman* produces a *different secret* in every handshake.
e The parameters are fixed in the certificate, so the same two peers always get the same *fixed secret key*. Only *Ephemeral Diffie-Hellman* gives a new one each time.
g "Fixed" means it does not change. Where are the parameters stored?
1tl1
q List the four options for *distributing a symmetric key* to two parties A and B. Which kind of encryption (*link* or *end-to-end*) does each option suit?
y A selects a key and *physically delivers* it to B. Suitable for *link encryption*. | A *third party* selects the key and physically delivers it to A and B. Also suitable for link encryption, but not for end-to-end encryption because there are too many pairs. | A and B use an *old key* to encrypt the *new key*. Usable for both, but if one key is disclosed, all *subsequent keys* are disclosed. | A third party C has an *encrypted connection* to both A and B and delivers the key on those links. Best for *end-to-end encryption*.
g The simplest way: the two people meet. | Still delivered by hand, but who selects the key? | The two sides already have a key. What can they use it for? | There is a centre to which both have an encrypted link.
1tl2
q Why does a *key distribution center* greatly reduce the number of keys to manage? Use an example with 100 hosts. What must be accepted in return?
y Without a center, *each pair* of hosts needs its own key: 100 × 99/2 = 4950 keys. | With a *key distribution center*, each host needs only one *permanent key* shared with the center: 100 keys. | Keys for each pair are *session keys*, created by the center on demand and discarded after use. | In return, everyone must *trust* the center: if it is *compromised*, everything is lost, and if it stops, nobody can get a key (*single point of failure*).
g Use n(n − 1)/2 with n = 100. | Each host needs to talk securely to only one place. | Where does the key for two hosts come from? | What is the risk of putting all trust in one place?
1tl3
q What is a *replay attack*? Give two *countermeasures* and the condition each one needs to work.
y The attacker *captures* a valid message and *retransmits* it later, without having to decrypt it. | *Timestamp*: the receiver rejects messages that are too old, but the two clocks must be *synchronized*. | *Nonce*: one side sends a random number used once and expects it back, so a *challenge/response* exchange is needed. | The timestamp or nonce must be *encrypted* or protected by a *MAC*, otherwise the attacker can change it.
g Does the attacker need to read the message? | Put the time in the message. What do the two sides need in order to compare times? | Use a random number once. How many messages must be exchanged? | What if the attacker can change the time or the nonce?
1tl4
q Compare a *MAC* and a *digital signature*: keys used, who can create it, who can verify it, and speed.
y A MAC uses one *shared secret key*. A signature uses a *private key* and a *public key*. | Both sides can create a MAC. Only the holder of the *private key* can create a signature. | Only holders of the shared key can verify a MAC. Anyone can *verify* a signature, so a signature convinces a *third party* (*nonrepudiation*). | A MAC is much *faster*, so it protects the data. Signatures are used when the connection is established.
g One shared key or a pair of keys? | Who has the key needed to create it? | Can an outsider verify it? | Which is faster, and when is each used?
2tl1
q What are the weaknesses of the *simple authentication dialogue* (AS only)? How does the *more secure authentication dialogue* fix them?
y The *password* is sent in *plaintext*, so it can be captured by *eavesdropping*. | The user must enter the password *many times*, at least once for each new service. | The AS returns a ticket encrypted with K_c, which is *derived from the password*, so the password is never sent over the network. | A *ticket-granting server* and a *reusable* *ticket-granting ticket* are added, so the password is entered only once per logon session.
g Look at message 1: what is in the clear? | What must the user do for each new service? | What is K_c derived from, and what does it encrypt? | Which server is added, and which ticket is reusable?
2tl2
q Describe the six messages of *Kerberos v4* in three exchanges. Give the *purpose* and *frequency* of each exchange.
y *Authentication service exchange* (steps 1, 2): the client asks the AS for the *ticket-granting ticket* and the session key K_(c,tgs), *once per user logon session*. | *Ticket-granting service exchange* (steps 3, 4): the client sends the ticket-granting ticket and an authenticator to the TGS and gets the *service-granting ticket* and the session key K_(c,v), *once per type of service*. | *Client/server authentication exchange* (step 5): the client sends the service-granting ticket and a new *authenticator* to V, *once per service session*. | Step 6: V returns TS_5 + 1 encrypted with K_(c,v) to prove that it is the genuine server (*mutual authentication*).
g Who is contacted in steps 1 and 2, what is obtained, how often? | What is sent along in steps 3 and 4, and what is obtained? | Who receives step 5, and is the old authenticator reused? | Who sends step 6, and why?
2tl3
q An attacker *captures* *Ticket_v*. Explain why the attacker can use it in the *more secure authentication dialogue* but not in *Kerberos v4*.
y In the more secure dialogue V checks only the name and *network address* in the ticket, and the address can be *forged*, so whoever holds the ticket can use it until it expires. | In v4 the ticket must come with an *authenticator* encrypted with the *session key* K_(c,v). | The session key is inside the ticket encrypted with K_v and inside the message encrypted with K_(c,tgs), so an *eavesdropper* cannot obtain it. | Replaying an old authenticator fails, because it contains a *timestamp*, has a very *short lifetime* and is used only once.
g What does V check in the ticket, and which item can be forged? | What must accompany the ticket in v4? | Where is the session key stored, and how is each copy encrypted? | What about replaying the old authenticator unchanged?
2tl4
q Why must the *session key* K_(c,tgs) be both *inside the ticket* and *outside the ticket*? Who is each copy for, and which key protects it?
y The session key must reach both sides: the client and the *TGS*. | The copy outside the ticket is for the client, protected by *K_c*, derived from the *password*. | The copy inside the ticket is for the TGS, protected by *K_tgs*, which the client does not know. | So the AS does not have to contact the TGS separately, and the TGS does not have to store anything about the client.
g Which two sides will use this session key? | Which key protects the copy the client can read? | Who can open the copy inside the ticket? | Does the AS have to call the TGS? Does the TGS have to remember anything?
3tl1
q Describe the steps for a client in *realm* A to use a server in *realm* B. What is the *prerequisite*?
y Prerequisite: the Kerberos servers of the two realms *share a secret key*. | The client contacts the AS and then the *local TGS* of realm A and requests a ticket for the *remote TGS* of realm B. This ticket is encrypted with the key shared by the two realms. | The client presents the ticket to the *remote TGS*, which can open it and issues a ticket for the desired server. | The client presents that ticket to the server in realm B and *requests service*.
g What must the two Kerberos servers have in common? | Inside realm A, who does the client ask, and for which ticket? | In realm B, who receives the ticket first? | What is the last step?
3tl2
q List four *environmental shortcomings* of Kerberos v4 and how v5 solves them.
y *Encryption system dependence* (DES only): v5 tags ciphertext with an encryption type identifier, so any algorithm can be used. | *Internet protocol dependence* (IP addresses only) and *message byte ordering* chosen by the sender: v5 tags addresses with type and length and uses *ASN.1* and *BER*. | *Ticket lifetime* of 8 bits, at most about 21 hours: v5 uses an explicit *start time* and *end time*. | No *authentication forwarding*, and *interrealm authentication* needs N(N − 1)/2 keys: v5 allows forwarding and needs fewer relationships.
g The encryption algorithm. | The network address and the byte order. | How many bits is the ticket lifetime? | The last two: acting for a user, and many realms.
3tl3
q List four *technical deficiencies* of Kerberos v4 and how v5 solves them.
y *Double encryption*: v5 places the ticket outside the encrypted part. | Nonstandard *PCBC encryption*, in which swapped blocks may go undetected: v5 uses the standard *CBC mode* with a separate *integrity* mechanism. | One *session key* is used for many connections, so messages can be replayed: v5 adds a *subsession key* for each connection. | Message 2 allows offline *password attacks*: v5 adds *preauthentication*.
g Where is the ticket in messages 2 and 4 of v4? | What is the block cipher mode of v4 called? | How many times is one session key used? | What does message 2 help the attacker do?
3tl4
q Explain the fields *Options*, *Flags*, *Times*, *Nonce* and *Subkey* in the v5 messages.
y *Options* is the client's request for certain ticket features. *Flags* is inside the ticket and records what was *granted*. | *Times* contains the *start time* (from), *expiration time* (till) and renew-till time (rtime). It replaces Lifetime of v4. | *Nonce* is a random value sent by the client and returned in the reply, to ensure the response is *fresh*. | *Subkey* is a key for one connection only, so messages of an earlier connection cannot be *replayed* later.
g One field is a request, the other is the result. | It replaces Lifetime of v4. | A number used once. | An extra key for each connection.
4tl1
q Describe how Bob *signs* a message and how Alice *verifies* it. What does a *valid signature* tell her?
y Bob computes the *hash value* h of message M, then encrypts h with his *private key* to get the signature S. | Alice computes h from the received M and decrypts S with Bob's *public key* to get h′. | She *compares* h with h′. If they are equal, the signature is valid. | Valid means *integrity* (M was not modified) and *authentication* (the signer has Bob's private key), but the content is not *confidential*.
g Two things Bob does, in order. | Two things Alice does to get two hash values. | How are they compared? | What does validity tell you, and what does it not?
4tl2
q Why is the *public announcement* of public keys not sufficient? How does a *CA* solve the problem?
y Anyone can *forge* such an announcement and publish a key under someone else's name. | The forger can read messages intended for the victim and use the forged key for *authentication* in the victim's name. | The *certificate authority* checks the identity, creates a certificate with the *identifier* and the *public key*, hashes it and signs it with the *private key of the CA*. | Anyone who has the *public key of the CA* can verify the certificate. If the content is changed, the signature no longer matches.
g Does anyone check the person who publishes a key? | What does the forger gain when others trust the false key? | What does the CA put in the certificate, and which key signs it? | What does a user need in order to verify the certificate?
4tl3
q Describe the *Diffie-Hellman key exchange* and the *man-in-the-middle attack* on it. How can it be fixed?
y Both sides agree on the public values q and α. Each side chooses a *private value* X and sends α^X mod q. | Each side raises the received value to its own private value and gets the same *shared secret key*, without sending the key. | The man in the middle *replaces* the values of both sides with its own. It has a separate key with each side, so it can *read and modify* everything. | Fix: *digitally sign* the exchanged values and verify the signatures with *certificates*.
g Which numbers are public, which are private, and what is sent? | What does each side use to compute the shared key? | Which values does the attacker replace, and how many keys does it have? | Authentication is missing. What should be added?
4tl4
q How can *public-key encryption* and *symmetric encryption* be combined to send a large file to Bob? Why combine them?
y Get Bob's *public key* from his *certificate* and verify the certificate. | Create a random *one-time session key* and encrypt the file with it. | Encrypt the session key with *Bob's public key* and attach it. Bob opens it with his *private key*, then decrypts the file. | Public-key encryption is *slow*. Symmetric encryption is *fast* but needs a *shared key*. The combination gives both advantages.
g First, which key of Bob do you need and trust? | Which kind of encryption suits a large file? | How do you send the key used for the file to Bob? | Strengths and weaknesses of each kind.
5tl1
q List the *fields* of an *X.509* v1 certificate and what *v2* and *v3* add.
y v1 contains the *version*, *serial number*, *signature algorithm identifier* and *issuer name*. | v1 also contains the *period of validity*, *subject name* and *subject's public-key information*. | v2 adds the issuer and subject *unique identifiers*, in case a name is *reused*. | v3 adds *extensions*. Every version ends with the *signature* of the CA over all the other fields.
g The first four fields describe the certificate itself and its issuer. | The other three are about time and the owner. | v2 adds two identifiers. What could happen to a name? | What mechanism does v3 add? What is the last field in every version?
5tl2
q *CA hierarchy*: V has two children W and Y, W has the child X, Y has the child Z. X certifies A, Z certifies B. Write the *certification path* for A to verify B and explain each step.
y *Certification path*: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>. | A *trusts* X. A uses the public key of X to verify X<<W>> and obtains the public key of W, then that of V in the same way. | From V go down: obtain the public key of Y, then the *public key* of Z. | Use the public key of Z to verify Z<<B>> and obtain a *trusted copy* of B's public key.
g Start from the CA of A, go up to V, then down to the CA of B. | Whom does A already trust? Whose keys do the first two links give? | Through which CAs do the next two links go down? | Whose key does the last link give?
5tl3
q When must a certificate be *revoked* before it *expires*? What does a *CRL* contain and how is it used?
y Three cases: the user's *private key* is assumed to be *compromised*, the user is *no longer certified* by this CA, the *CA's certificate* is assumed to be compromised. | A CRL contains the signature algorithm, *issuer name*, *this update date*, *next update date*, the list of *revoked certificates* and the CA's signature. | Each entry has the *serial number* and the *revocation date*. Only certificates that have not expired are listed. | When a user receives a certificate, the user checks whether its serial number is in the CRL. If so, the certificate is *rejected*.
g Whose key leaks, or what does the CA change its mind about? | Who signs the list, and how many dates does it have? | How many items does each entry have? | Which item of the certificate does the user look up?
5tl4
q What is missing in *X.509 v2*, and how does the *extension mechanism* of v3 solve it?
y In v2 the *subject* field does not convey the identity adequately and does not suit applications that use *e-mail addresses* or *URLs*. | v2 has no *security policy* information, cannot limit the *scope of use* and cannot distinguish *different keys* of the same owner. | v3 allows optional *extensions*. Each has an extension identifier, a *criticality indicator* and a value. An unrecognized critical extension means the certificate must be rejected. | Three categories: *key and policy information*, *subject and issuer attributes*, *certification path constraints*.
g Is the subject name sufficient for e-mail and domain names? | Three more gaps: policy, scope of use, several keys. | Which three parts does each extension have? | Three groups: about keys, about names, about the path.
6tl1
q Compare three approaches to *web traffic security*: at the *network layer*, the *transport layer* and the *application layer*.
y Network layer: *IPsec*, below TCP. It is *transparent* to applications and protects all of them. | Transport layer: *SSL/TLS*, just above TCP. It is *general purpose* for many application protocols and is built into browsers. | Application layer: *S/MIME*, *Kerberos*. The service is *tailored* to the specific needs of an application. | The higher the layer, the better it fits the needs, but each application must implement it. The lower the layer, the more *transparent* it is, but it must be installed in the system.
g Which protocol is just above IP? Do applications have to change? | Which protocol is just above TCP? | Give an example that protects e-mail. | Compare gains and losses from low to high.
6tl2
q Draw or describe the *TLS architecture* and state the task of each *protocol*.
y TLS runs on top of *TCP* and has two layers. The lower layer is the *Record Protocol*: fragmentation, compression, MAC, encryption. | *Handshake Protocol*: authenticates both sides and *negotiates* algorithms and keys. | *Change Cipher Spec Protocol*: signals the switch to the new keys. *Alert Protocol*: reports errors and warnings. | *Heartbeat Protocol*: checks that the connection is still alive. *Application data* such as HTTP also passes through the Record Protocol.
g What are the two layers, and what does the lower one do? | Which protocol runs first to negotiate? | Two protocols with messages of 1 byte and 2 bytes. | The protocol that checks the connection, and application data.
6tl3
q Distinguish a *TLS session* from a *TLS connection*. Why is TLS designed this way?
y A session is an *association* between a client and a server, created by the *Handshake Protocol*. | A connection is a specific, *transient* *peer-to-peer* relationship and belongs to exactly *one session*. | One session is shared by *multiple connections*, which avoids the expensive *negotiation* of new security parameters for each connection. | Each connection still has its own *random values*, keys, *IV* and *sequence numbers*.
g Which one is created by the handshake? | Which one is temporary, and how many sessions does it belong to? | Which part of the handshake is expensive? | What does each connection keep for itself?
6tl4
q List the parameters of the *session state* and the *connection state*.
y Session: *session identifier*, *peer certificate*, *compression method*. | Session also: *cipher spec*, *master secret*, *is resumable* flag. | Connection: *server and client random*, *write MAC secret* for each side, *write key* for each side. | Connection also: *initialization vectors* and *sequence numbers*.
g The first three: to recognize the session, to recognize the peer, to make data smaller. | The other three: algorithms, secret, flag. | Random values and four keys. | The last two: one for CBC, one for counting.
7tl1
q Describe the five steps of the *TLS Record Protocol* at the *sender*, and the order at the *receiver*.
y *Fragmentation* of the data into blocks, then optional *compression*. | Compute the *MAC* over the compressed block and append it. | *Encrypt* the block and the MAC with symmetric encryption, then add the *header* in the clear. | The receiver does the reverse: read the header, *decrypt*, *verify* the MAC, *decompress*, *reassemble*.
g The first two operate on the original data. | What is the seal, and what is it computed over? | Which parts are encrypted, and what is added in front? | Go back through each step.
7tl2
q What is the *MAC* of a TLS record *computed over*? Which attack does each component prevent?
y It is computed with *HMAC* and the *write MAC secret* of the sender over the sequence number, type, length and *compressed fragment*. | Content: detects *modification* of the data. | *Sequence number*: detects records that are *replayed*, *deleted* or *reordered*. | *Type* and *length*: detect changes to the *header*, although the header is not encrypted.
g Which function, which key, and which four components? | The most obvious component. | The component that is not sent, each side counts it. | The components that are in the clear header.
7tl3
q Describe the *Alert Protocol*: *format*, two *levels*, and examples of each level.
y An alert has *2 bytes*: the first is the *level*, the second is the *code*. It is compressed and encrypted like other data. | *Fatal*: the connection is *terminated immediately* and no new connections may be established on this session. | Fatal examples: *unexpected_message*, *bad_record_mac*, *handshake_failure*, *illegal_parameter*, *decompression_failure*. | Warning examples: *close_notify*, *no_certificate*, *bad_certificate*, *certificate_revoked*, *certificate_expired*.
g How many bytes, and what is each byte? | What is the consequence of the severe level? | Recall the codes for a broken protocol or a wrong MAC. | Recall the codes about certificates and the closing code.
7tl4
q What does the *Change Cipher Spec Protocol* do? Why not simply remove it?
y It has a single message of *one byte* with the value 1. | It copies the *pending state* into the *current state*. | The sender changes its *write state* right after sending it. The receiver changes its *read state* when it receives it. | It is needed so that both sides know exactly from which record the new keys are used, otherwise *decryption* would fail.
g How long is the message? | Which state is copied into which? | Does the sender change its write state or its read state? And the receiver? | What if one side changes keys earlier than the other?
8tl1
q Describe the four *phases* of the *TLS handshake* and the messages in each phase.
y Phase 1, *establish security capabilities*: *client_hello* and *server_hello* agree on version, *cipher suite* and compression method, and exchange random values. | Phase 2, *server authentication and key exchange*: certificate, *server_key_exchange*, certificate_request (if needed) and *server_hello_done* (always). | Phase 3, *client authentication and key exchange*: certificate (if requested), *client_key_exchange* (always), *certificate_verify* (if needed). | Phase 4, *finish*: each side sends *change_cipher_spec* and then *finished*.
g Two hello messages, and what is agreed. | The server sends up to four messages. Which one is always sent? | The client sends up to three messages. Which one is always sent? | Each side sends two final messages.
8tl2
q Compare the four *key exchange methods*: *RSA*, *Fixed DH*, *Ephemeral DH* and *Anonymous DH*.
y *RSA*: the client creates the *pre_master_secret* and encrypts it with the *public key* from the server's certificate. | *Fixed DH*: the DH parameters are fixed in the *certificate*, so the same two peers always get the same secret. | *Ephemeral DH*: the parameters are *temporary*, created each time and *signed* with RSA or DSS. The most secure of the three DH options. | *Anonymous DH*: no certificate and no signature, so it is vulnerable to a *man-in-the-middle attack*.
g Who creates the secret, and which key encrypts it? | "Fixed" where? | "Ephemeral" means temporary. What is added for authentication? | What is missing in "Anonymous"?
8tl3
q How do the two sides get from the *pre_master_secret* to the keys that protect the data?
y Both sides have the same *pre_master_secret*, thanks to *RSA* or *Diffie-Hellman*. | Each side computes the *master_secret* from the pre_master_secret, *ClientHello.random* and *ServerHello.random*. | From the master_secret and the two random values, *repeated hashing* with A, BB, CCC gives a *key_block* of sufficient length. | It is divided in order: client *write MAC secret*, server write MAC secret, client *write key*, server write key, client *write IV*, server write IV.
g Two ways to get the initial secret. | Three inputs of the master_secret. | Which strings are used in the repeated hashing, and why? | The order: MAC, key, IV.
8tl4
q What does the *finished* message contain, and which attack does it detect?
y It contains a *hash* of all previous *handshake messages*, the *master_secret* and the sender's identity. | It is the *first message* protected with the *new algorithms and keys*. | If someone changes a message in transit, for example removes the strong *cipher suites* from client_hello (*downgrade attack*), the two hashes differ and the handshake fails. | If it is correct, the other side has computed the same master_secret, so *key exchange* and *authentication* were successful.
g What is hashed, and whose name is included? | Right after which message is it sent? | The hello messages are in the clear. What could the man in the middle change? | If the check succeeds, what else do you know about the other side?
1de1
q A. List the four options for *symmetric key distribution*.\nB. Why is a *third party* with *encrypted connections* the best option for *end-to-end encryption*?
y A. A *physically delivers* the key to B; or a *third party* physically delivers it to both. | A. Use an *old key* to encrypt the *new key*; or a third party C delivers the key over *encrypted links* to A and B. | B. End-to-end encryption has very many pairs, *n(n − 1)/2*, so physical delivery is impossible. With C, each host needs only one *permanent key*. | B. C creates a new *session key* each time, so one disclosed key does not reveal later keys, unlike the old-key option.
g Two ways of delivering by hand. | Two ways of sending over the network. | Count the pairs in end-to-end encryption. | Compare with using the old key: what if one key is disclosed?
1de2
q A. Write the six messages of *Kerberos v4*.\nB. Explain the role of the *session key* and the *authenticator*.
y A. C → *AS*: ID_c ‖ ID_tgs ‖ TS_1; AS → C: E(K_c, [K_(c,tgs) ‖ ID_tgs ‖ TS_2 ‖ Lifetime_2 ‖ Ticket_tgs]). | A. C → *TGS*: ID_v ‖ Ticket_tgs ‖ Authenticator; TGS → C: E(K_(c,tgs), [K_(c,v) ‖ ID_v ‖ TS_4 ‖ Ticket_v]); C → V: Ticket_v ‖ Authenticator; V → C: E(K_(c,v), [TS_5 + 1]). | B. Only the client and the server that receives the ticket know the *session key*. It proves that the person presenting the ticket is its *owner*. | B. The *authenticator* contains the name, *network address* and *timestamp*, encrypted with the session key. It is *used only once*, so it prevents *replay*.
g Two messages with the AS. | Two messages with the TGS and two with V. | Who knows the session key, and what does it prove? | What does the authenticator contain, and how often is it used?
1de3
q A. Describe how a *CA* creates a *certificate* and how a user *verifies* it.\nB. X certifies A, Z certifies B, W is the parent of X, Y is the parent of Z, V is the parent of W and Y. Write the *certification path* for A to verify B and for B to verify A.
y A. The CA *hashes* the unsigned certificate, encrypts the hash with the *private key of the CA* and appends the *signature*. | A. The user hashes the content, decrypts the signature with the *public key of the CA* and compares; the user also checks the *period of validity* and the *CRL*. | B. A verifies B: X<<W>> W<<V>> V<<Y>> Y<<Z>> Z<<B>>. | B. B verifies A: Z<<Y>> Y<<V>> V<<W>> W<<X>> X<<A>>.
g What does the CA do, and with which key? | The user compares two hash values, and what else is checked? | Start from X. | Start from Z.
1de4
q A. Describe the processing steps of the *TLS Record Protocol*.\nB. Why does the *MAC* cover the *sequence number*, *type* and *length*?
y A. *Fragmentation*, *compression*, adding the *MAC*. | A. *Encrypt* the data and the MAC, then add the *header* in the clear. The receiver does the *reverse*. | B. The *sequence number* detects records that are *replayed*, *deleted* or *reordered*. | B. Type and length are in the *unencrypted header*. Including them in the MAC means nobody can change them without *detection*.
g The first three of the five steps. | The last two steps. | The component each side counts. | The components in the header.
1de5
q A. With *Ephemeral DH*, which messages does the server send in phase 2, and what do they contain?\nB. How does *client_key_exchange* differ from the *RSA* method? Why is Ephemeral DH more secure than *Anonymous DH*?
y A. *certificate* contains the RSA or DSS *public key* used to verify the signature; certificate_request may follow; the last message is *server_hello_done*. | A. *server_key_exchange* contains q, α, the server's *DH public value* and a *signature* over the hash of the two random values and the parameters. | B. RSA sends the encrypted *pre_master_secret*; Ephemeral DH sends the client's *DH public value*. | B. Ephemeral DH has a *signature* and a *certificate*, so the value is known to come from the genuine server; Anonymous DH has none, so it is open to a *man-in-the-middle attack*.
g The message with the certificate and the message that ends the turn. | Which message carries the DH parameters, and what prevents forgery? | Compare what is sent: an encrypted secret or a public value? | Which one knows for certain who sent the value?
2de1
q A. Name three *threats* that Kerberos must deal with.\nB. What is still wrong with the *simple authentication dialogue* and the *more secure authentication dialogue*?
y A. Gaining access to a *workstation* and *impersonating* another user; altering the *network address* of a workstation. | A. *Eavesdropping* on exchanges and using a *replay attack*. | B. Simple dialogue: the *password* is sent in *plaintext*, and it must be entered many times. | B. More secure dialogue: it cannot prove that the person using the ticket is its *owner*, so the ticket can be *replayed*, and the server is *not authenticated* to the user.
g Two ways to abuse a workstation. | One way to abuse the network. | Simple dialogue: look at the first message and the number of password entries. | More secure dialogue: is the ticket holder its owner? Does the server prove anything?
2de2
q A. List four *technical deficiencies* of Kerberos v4 and how v5 fixes them.\nB. An organization has 8 *realms* that must all trust each other. Compute the number of *interrealm keys* in v4 and explain how v5 reduces it.
y A. *Double encryption*: v5 places the ticket outside the encrypted part. *PCBC*: v5 uses a standard mode with a separate *integrity* check. | A. Reused *session keys*: v5 adds a *subsession key*. Offline *password attacks*: v5 adds *preauthentication*. | B. 8 × 7/2 = 28 *interrealm keys*. | B. v5 organizes realms in a *hierarchy* and passes through *intermediate realms*, so not every pair needs a key.
g The position of the ticket and the block cipher mode. | The session key and the password. | N(N − 1)/2 with N = 8. | Is a key for every pair needed if you can go through other realms?
2de3
q A. Carry out *Diffie-Hellman* with q = 23, α = 5, where A chooses 4 and B chooses 3.\nB. How does a *man-in-the-middle attack* work, and how do *certificates* help?
y A. A sends 5^4 mod 23 = 4; B sends 5^3 mod 23 = 10. These are the *public values*. | A. *Shared key*: 10^4 mod 23 = 18 and 4^3 mod 23 = 18. | B. The attacker *replaces* the value of each side with its own. It has one key with A and another with B, so it can read everything. | B. Each side *signs* its value. The other side verifies the signature with the *public key* in a *certificate* signed by a CA, so a false value is *detected*.
g The value sent is α to the power of the private value, modulo q. | Raise the received value to your own private value. | What does the attacker replace, and how many keys does it have? | What is signed, and where does the verification key come from?
2de4
q A. Distinguish a *TLS session* from a *TLS connection* and give three parameters of each.\nB. How does *Change Cipher Spec* affect the *pending state* and the *current state*?
y A. A session is an *association* used by *multiple connections*. It has a *session identifier*, *cipher spec*, *master secret* and peer certificate. | A. A connection is *transient* and belongs to one session. It has *random values*, a *write key* for each side, *IVs* and *sequence numbers*. | B. During the handshake the new parameters are in the *pending state* and not yet used. | B. Sending Change Cipher Spec copies the pending *write state* into the current one; receiving it copies the pending *read state* into the current one.
g Which one lasts longer? Name things agreed once. | Which one is temporary? Name things that are new each time. | During the handshake, are the new parameters in use? | Which state changes when sending, which when receiving?
2de5
q A. What are *certificate_verify* and *finished* used for?\nB. How are the six keys *generated* from the *pre_master_secret*?
y A. *certificate_verify* is a *signature* over the hash of the previous messages and the master_secret. It proves that the client has the *private key* matching its certificate. | A. *finished* contains a *hash* of all handshake messages and is the first message under the new keys. It detects *modification* of the handshake. | B. Compute the *master_secret* from the pre_master_secret and the two *random values*, then hash repeatedly with A, BB, CCC to get the *key_block*. | B. Divide it in order: *write MAC secret*, *write key*, *write IV*; client first, server second in each.
g Which message is the client's signature? | Which message contains a hash of the whole process? | How many steps from the first secret to the key block? | The order of the six parts.
bc1
t A university that uses Kerberos
m University A uses Kerberos v4 for 3000 students, 200 workstations in the computer labs and 15 application servers.
m • The ticket-granting ticket is valid for 8 hours and the service-granting ticket for 8 hours. An authenticator is accepted for only 5 minutes.
m • This morning Lan logged on at 8:00 in the lab. Lan printed 4 times, opened e-mail 6 times and fetched files from the file server 2 times, all before 11:00.
m • Nam sits at the next workstation and can copy every packet on the lab network.
m • University A has just connected with University B, which also uses Kerberos. Four more universities will join soon.
1bc1
q During the morning, how many times must Lan's workstation *contact the AS* and the *TGS*?
o AS once, TGS 3 times | AS once, TGS 12 times | AS 3 times, TGS 3 times | AS 12 times, TGS once
e The AS is contacted *once per user logon session*, the TGS *once per type of service*: print, mail, file. The tickets are still valid, so no new ones are needed.
g AS once per logon session, TGS once per type of service.
1bc2
q How many *authenticators* must Lan's workstation create?
o 15 | 12 | 3 | 4
e 3 for the TGS and 12 for the application servers (4 + 6 + 2). An authenticator is *used only once*. The answer 12 forgets those sent to the TGS.
g Each request to the TGS and each use of a service needs a new authenticator. Add both.
1bc3
q Nam copies Lan's step 5 message at 9:00 and *resends it* at 10:00 from another workstation, using Lan's network address. What happens?
o Rejected, because the timestamp in the authenticator is too old | Accepted, because the ticket is valid until 16:00 | Rejected, because the ticket has already been used once | Accepted, but Nam can only read, not print
e The ticket is still valid, but the *authenticator* has a *short lifetime* of 5 minutes. Nam does not have the *session key*, so Nam cannot create a new one.
g Separate the lifetime of the ticket from that of the authenticator. How old is the packet?
1bc4
q All 6 universities are connected and every pair trusts each other, as in v4. How many *interrealm keys* are needed?
o 15 | 30 | 6 | 36
e *N(N − 1)/2* = 6 × 5/2 = 15.
g N(N − 1)/2, where N is the total number of universities.
1bc5
q Nam has copied *message 2* sent to Lan. What can Nam do with it, and what should the university do?
y Message 2 is encrypted with K_c, which is *derived from the password* of Lan. | Nam tries each password in a *dictionary*, computes K_c and decrypts, until the result makes sense (*password guessing*). | The guessing is *offline*, on Nam's own computer, so the AS cannot detect it. | The university should require *strong passwords* and move to v5 with *preauthentication*, so that nobody can freely request message 2.
g Which key encrypts message 2? | How can passwords be tested once you have the ciphertext? | Where does the guessing take place? | Two measures: about passwords and about the Kerberos version.
1bc6
q Why does the university not simply install the students' *passwords* on all 15 servers?
y Every server that stores passwords is a place where they can leak. One *compromised* server reveals the passwords of 3000 people. | A password change would have to be updated in 15 places. | Students would have to *enter the password* again for each service. | Kerberos keeps passwords in one place, a *centralized authentication server*. Each server needs only its own *secret key* to open tickets.
g What is lost if one server is compromised? | What happens when a student changes the password? | Look at it from the student's side. | Where does Kerberos keep passwords, and what does a server hold?
1bc7
q Lan wants to use the digital library at University B. Describe the steps and the key that protects each *ticket*.
y The two universities must have a *shared secret key* between their Kerberos servers. | Lan uses the *ticket-granting ticket* of University A and asks its TGS for a ticket for the *remote TGS* of University B. This ticket is encrypted with the key shared by the two universities. | The TGS of University B opens it and issues a ticket for the digital library, encrypted with the library server's own *secret key*. | Lan presents the ticket to the library server. Lan's *password* is never sent to University B.
g The condition between the two universities. | Which TGS is asked, for which ticket, encrypted with which key? | What does the other TGS do next? | The last step, and does the password leave University A?
1bc8
q A research group must run a program for 3 days without a break, and the program must read files *on behalf of* the user. What is the problem with v4, and how does v5 help?
y v4 limits the *ticket lifetime* to about 21 hours, so the ticket expires in the middle. | v5 uses *Times* with an arbitrary *start time* and *end time*, and tickets can be *renewable*. | v4 does not allow a server to access another server *on behalf of* the user. | v5 has *authentication forwarding*: requested with *Options* and, if granted, recorded in *Flags*.
g Compare 3 days with the maximum lifetime in v4. | Which v5 field replaces Lifetime? | Whom must the program act for? | The v5 feature and the two related fields.
bc2
t A bank web site that uses TLS
m Bank M opens its transaction site over HTTPS, using TLS as described in the course material.
m • Current cipher suite: Ephemeral Diffie-Hellman key exchange signed with RSA, MAC with SHA-1.
m • The site's certificate was issued by CA Z. Z is certified by Y, and Y by the root V. Customers' browsers have the public key of V preinstalled.
m • The browser opens 6 parallel connections to load a page, all in the same session.
m • Business customers must log in with their own certificate.
m • Hung controls the WiFi access point in a coffee shop and can read and modify every packet of the customers there.
2bc1
q Which *certification path* does the browser use to *verify* the certificate of site M?
o V<<Y>> Y<<Z>> Z<<M>> | M<<Z>> Z<<Y>> Y<<V>> | Z<<M>> Y<<Z>> V<<Y>> | V<<M>>
e It starts at V because the browser *trusts* V, then obtains the *public keys* of Y, Z and M in turn.
g Which CA does the browser already trust? The path starts there.
2bc2
q One page is loaded with 6 *connections* of the same *session*. How many times is the *master_secret* established, and how many sets of connection keys are there?
o Once, and 6 sets | 6 times, and 6 sets | Once, and 1 set | 6 times, and 1 set
e The *master secret* belongs to the session and is shared. Each connection has its own *random values* and therefore its own set of keys.
g Does the master_secret belong to the session or the connection? And the key set?
2bc3
q Hung *changes one byte* in an *encrypted record*. What happens?
o The receiver sends bad_record_mac and closes the connection | The receiver repairs the byte using the MAC | The receiver notices nothing and the data is wrong | The receiver sends close_notify and continues
e After decryption the recomputed *MAC* does not match. A MAC only *detects* errors, it does not correct them, and *bad_record_mac* is *fatal*.
g Does the recomputed MAC match? What level is the corresponding alert?
2bc4
q A business customer logs in with a *client certificate*. Which *additional messages* appear in the handshake compared with an ordinary customer?
o certificate_request, the client's certificate, certificate_verify | server_key_exchange, server_hello_done | The server's certificate, client_key_exchange | Only certificate_verify
e The server asks with *certificate_request*. The client sends its certificate and then *signs* to prove it has the *private key*. The other messages are always present.
g The server must ask first. Then what does the client send, and how does it prove ownership?
2bc5
q Hung sets up a *fake web site* and redirects customers to it. Why does the browser *detect* this?
y The fake site has no *certificate* in the bank's name signed by a *trusted CA*, so the path does not lead back to V. | If Hung sends the bank's real certificate, the path is still correct, because a certificate is public. | But Hung does not have the bank's *private key*, so Hung cannot sign *server_key_exchange*. | The browser *verifies* the signature with the *public key* in the certificate, finds it wrong and stops the *handshake*.
g Can Hung get a certificate in the bank's name? | What if Hung copies the real certificate? | Which message needs the private key for a signature? | What does the browser use to check the signature?
2bc6
q Hung modifies *client_hello* and removes the strong *cipher suites* to force a weak one. Which step detects this, and why?
y *client_hello* is sent *in the clear*, so Hung can change it without immediate detection. | The *finished* message contains a *hash* of all *handshake messages* and the master_secret. | The client hashes the original and the server hashes the modified version, so the two hashes *differ*. | The check of finished fails and the handshake is *aborted*. Hung cannot fix finished because Hung does not know the *master_secret*.
g Is client_hello protected? | Which message summarizes everything that was exchanged? | Do both sides hash the same data? | Why can Hung not change that message too?
2bc7
q The bank considers switching to *Anonymous DH* because it is faster and needs no certificate. Explain why this is a bad idea.
y Anonymous DH sends *no certificate* and does not *sign* the parameters. | The customer cannot know whether the DH value comes from the bank or from someone else: there is *no authentication*. | Hung can *replace* the values of both sides, share a key with each and *read and modify* the transactions (*man-in-the-middle attack*). | *Ephemeral DH* also creates a new key each time and is *signed*, so the current method should be kept.
g Compare what is sent in the two methods. | What does the customer know for certain about the value received? | What can Hung do from the middle? | Does the current method have any disadvantage regarding the key?
2bc8
q The bank's *private key* is assumed to be *compromised*. What must the bank, the CA and the browser do?
y The bank informs CA Z, creates a new *key pair* and requests a new certificate. | The CA puts the *serial number* of the old certificate and the *revocation date* in the *CRL* and signs the CRL. | The browser checks the CRL, finds the serial number and *rejects* the certificate, although it has not expired. | Old sessions with *Ephemeral DH* cannot be read, because the private key was used only to *sign* and the DH secrets were created *each time* (*forward secrecy*).
g The first thing the owner does. | What does the CA record, and where? | What does the browser look up? | In Ephemeral DH, is the private key used to encrypt or to sign?
`.trim().split(/\n(?=\d?[a-z]{2}\d+\n)/).map(k => {
  const [ma, ...ds] = k.split('\n'), c = {};
  for (const d of ds) { const t = d.slice(2).replaceAll('\\n', '\n'); if (d[0] === 'm') c.m = c.m ? c.m + '\n' + t : t; else c[d[0]] = 'oyg'.includes(d[0]) ? t.split(' | ') : t; }
  return [ma, c];
}));
