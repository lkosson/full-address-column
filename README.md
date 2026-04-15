Full address column
===================

This add-on adds four new columns called "Sender (@)", "Sender Domain (@)",
"Sender Reverse Domain (@)", "Recipients (@)", "Recipients Domains (@)",
"Recipients Reverse Domains (@)", and "For (@)" in message list containing full, raw addresses
of sender and recipient as well as their domains and reserved domains instead
of just names like in the default columns.

This add-on is reimplementation of "Show address only" which stopped working
in Thunderbird 78. This add-on source was originally based on "SFreq" by
Jorg K. Version working with Supernova update is based on examples provided by
John Bieling.

#### For column:

Added "For" column in 2026 for 140.9.1esr by codywohlers.  It extracts the "for" addresses
in the raw "Received" header lines.  Useful for multi-inboxes, bcc mail, or messages with spoofed "To:" fields.  **Must add** `mailnews.customDBHeaders` = `Received` (space separated) in `about:config`
(Settings -> General -> Config Editor)
