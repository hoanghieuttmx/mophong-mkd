// Bản tiếng Anh của the-nho.js cùng thư mục, cùng thứ tự dòng: mặt trước | mặt sau
const THUAT_NGU_EN = `
Symmetric encryption | One key both encrypts and decrypts. Fast, but both sides must already share the key.
Hash function | Turns any data into a short fixed-length value. Changing one bit changes it completely. Cannot be reversed.
MAC | Message authentication code: a hash of the data with a shared secret key, to check that the data was not modified.
Replay attack | Copy a valid message and send it again later. No decryption needed.
Nonce | A random number used once. The other side must return it, which shows that the response is fresh.
Link encryption and end-to-end encryption | Link: protects each link. End-to-end: protects all the way from sender to receiver.
Four options for symmetric key distribution | A physically delivers to B; a third party physically delivers; encrypt the new key with the old key; a third party C delivers over encrypted links.
Why not use the old key to send the new key? | If one key is disclosed, all subsequent keys are disclosed.
Kerberos | A centralized authentication service from MIT. Uses only symmetric encryption and does not trust workstations.
Three threats Kerberos deals with | Impersonating another user, altering the network address of a workstation, eavesdropping and replay.
AS | Authentication server. Knows the users' passwords and issues the ticket-granting ticket once per user logon session.
TGS | Ticket-granting server. Takes the ticket-granting ticket and issues a service-granting ticket once per type of service.
K_c | Key derived from the user's password. Used to open message 2.
Ticket | Encrypted with the long-term key of the receiver. Contains the session key, name, address and lifetime. Reusable.
Authenticator | Name, address and current time, encrypted with the session key. Created by the client, used only once.
How many copies of a session key, and where? | Two: one for the client in the reply, one inside the ticket for the receiver.
Step 6 of Kerberos v4 | V sends TS_5 + 1 encrypted with K_(c,v) to prove that it is the genuine server.
Flaws of the simple authentication dialogue | The password is sent in plaintext and must be entered many times.
Flaws of the more secure authentication dialogue | Anyone holding the ticket can use it, and the server does not prove that it is genuine.
Kerberos realm | A Kerberos server, clients and application servers under the same administration.
Prerequisite for interrealm authentication | The two Kerberos servers share a secret key.
What does interrealm access add? | One more TGS exchange: the local TGS issues a ticket for the remote TGS, which issues a ticket for the server.
Six environmental shortcomings of Kerberos v4 | Encryption system dependence, Internet protocol dependence, message byte ordering, ticket lifetime, no authentication forwarding, too many interrealm keys.
Four technical deficiencies of Kerberos v4 | Double encryption, PCBC encryption, reused session keys, password attacks.
Preauthentication | The user must prove knowledge of the password before the AS replies, which makes offline password attacks harder.
Subkey | A subsession key for one connection only, so messages of an earlier connection cannot be reused.
Options and Flags | Options: features the client requests. Flags: features that were granted, recorded in the ticket.
Times in v5 | Start time (from), expiration time (till), renew-till time (rtime). Replaces Lifetime.
How to recognize v5 messages | The ticket is outside the encrypted part; there are Realm, Times, Nonce, Options.
Digital signature | The hash of the message encrypted with the signer's private key. Verified with the public key.
CA | Certificate authority: a trusted third party that signs a statement about who owns a public key.
Public-key certificate | The owner's identifier and public key, with the CA's signature. Does not contain the private key.
Diffie-Hellman | Both sides exchange public values and compute the same shared key. The shared key is never sent.
Man-in-the-middle attack | The attacker sits between the two sides, replaces their values with its own, and can read and modify everything.
Which key do you use to send a secret to Bob? | Bob's public key. Only Bob can open it, with the private key.
Digital signature versus MAC | Only one person can create a signature and anyone can verify it. Both holders of the shared key can create a MAC.
Why hash before signing? | Public-key encryption is very slow; signing a short value is much faster.
X.509 | The standard format for public-key certificates, part of X.500. Used in S/MIME, IPsec and SSL/TLS.
Seven fields of X.509 v1 | Version, serial number, signature algorithm, issuer, period of validity, subject, subject's public key.
What do X.509 v2 and v3 add? | v2: issuer and subject unique identifiers. v3: extensions.
X<<W>> | The certificate of W issued by X. With the key of X you obtain the key of W.
Forward and reverse certificates | Forward: issued by another CA for this CA. Reverse: issued by this CA for another CA.
CRL | Certificate revocation list: certificates revoked but not expired, signed by the CA. Each entry has a serial number and a revocation date.
Three reasons to revoke a certificate | User's private key compromised, user no longer certified by this CA, CA's certificate compromised.
Critical indicator | If the extension is not recognized, the certificate must be rejected.
Basic constraints | Says whether the subject may act as a CA and the maximum length of the path that follows.
Subject alternative name | Other names of the subject: domain name, e-mail, IP address.
TLS | Transport Layer Security. Evolved from SSL, runs on top of TCP. The course presents version 1.2, RFC 5246.
Three approaches to web traffic security | Network layer: IPsec. Transport layer: SSL/TLS. Application layer: S/MIME, Kerberos.
TLS session | A security association created by the Handshake Protocol and shared by multiple connections.
TLS connection | A transient link that belongs to exactly one session and has its own keys.
Six parameters of a TLS session | Session identifier, peer certificate, compression method, cipher spec, master secret, is resumable.
Seven parameters of a TLS connection | Server and client random, two MAC secrets, two write keys, IVs, sequence numbers.
Client write key | The key the client uses to encrypt and the server uses to decrypt.
Pending state and current state | Pending: new keys are ready but not in use. Current: in use now.
Five steps of the Record Protocol | Fragmentation, compression, add MAC, encryption, append header.
Sequence number in the MAC | Counted by each side, not transmitted. Detects records that are replayed, deleted or reordered.
Change Cipher Spec | A 1-byte message with the value 1. Copies the pending state into the current state.
Alert | A 2-byte message: level (warning, fatal) and code.
Fatal | The connection is terminated immediately and no new connections are allowed on that session.
bad_record_mac | The MAC does not match: the data was modified or decrypted incorrectly. Fatal.
close_notify | The sender will not send any more messages. Warning.
MAC size in a record | 0, 16 bytes (MD5) or 20 bytes (SHA-1).
Four phases of the TLS handshake | Establish security capabilities; server authentication and key exchange; client authentication and key exchange; finish.
Four messages always sent before the finish phase | client_hello, server_hello, server_hello_done, client_key_exchange.
Cipher suite | Key exchange method plus CipherSpec (cipher algorithm, MAC algorithm and sizes).
When is server_key_exchange needed? | Anonymous DH, Ephemeral DH, and RSA when the key in the certificate is for signatures only.
Ephemeral DH | Parameters created each time and signed with RSA or DSS. The most secure of the three DH options.
Fixed DH | Parameters inside the certificate; the same two peers always get the same secret.
Anonymous DH | No certificate, no signature. Vulnerable to a man-in-the-middle attack.
certificate_verify | The client's signature, proving possession of the private key that matches its certificate.
finished | The first message under the new keys; contains a hash of all handshake messages.
Three inputs of the master_secret | pre_master_secret, ClientHello.random, ServerHello.random.
Order of dividing the key_block | Client MAC, server MAC, client key, server key, client IV, server IV.
`.trim().split('\n').map(d => d.split(' | '));
