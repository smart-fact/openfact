# Using OpenFACT securely

Treat the reader, the station computer and the factory service as separate trust boundaries.

* An RFID UID or barcode identifies a job. It does not authenticate a person, confirm physical presence or authorise work. Keep reader bridges on a trusted, dedicated host. Restrict access to its USB ports, local account and browser profile.
* Use only disposable identifiers with standalone examples. D1 broadcasts and Q1/R1 lookups have no authentication or confidentiality. Keep them on an isolated test network. Never forward them to the internet. A signed event from a station is that station's report.
* Use a separate station identity per installation. Compare the approval fingerprint at the device with the one in your own service. Use HTTPS and protect the local key, offline queue, sign-in data and logs. Use a dedicated browser origin without third-party scripts. Revoke missing or copied devices and enrol replacements with a new identity.
* A green LED or an e-paper picture cannot provide a safety interlock. Paper retains the last frame during power loss. Confirm current instructions and holds before starting. Agree procedures for loss of contact, sign-out and device replacement.
* Keep real settings, keys, production labels, screenshots and flash backups outside source control. Check the built download as well as the source. Editing a credential out of Git does not revoke it.

## Reporting a concern

Contact the maintainers privately through the repository's private reporting option if available, or your existing support channel. Give the project, version, expected behaviour and observed result using synthetic data. Keep keys, operator details, live job references and sensitive steps out of public issues. If a station identity may have been exposed, revoke it promptly and preserve the audit record.
