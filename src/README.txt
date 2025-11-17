Full address column
===================

This add-on adds four new columns called "Sender (@)", "Sender Domain (@)",
"Sender Reverse Domain (@)", "Recipients (@)", "Recipients Domains (@)" and
"Recipients Reverse Domains (@)" in message list containing full, raw addresses
of sender and recipient as well as their domains and reserved domains instead
of just names like in the default columns.
"Sender Reverse Addr (@)" column displays a combined value of sender’s reversed
domain and local-part in the format "com.example@john".
"Recipients Reverse Addr (@)" column displays a combined value of each
recipient’s reversed domain and local-part in the same format
("com.example@john", "net.bar@foo", ...).
It also adds two additional columns, "Sender Reverse Addr (@)" and
"Recipients Reverse Addr (@)", which combine reversed domain and local-part
(e.g. "com.example@john", "net.bar@foo", ...).

This add-on is reimplementation of "Show address only" which stopped working
in Thunderbird 78. This add-on source was originally based on "SFreq" by
Jorg K. Version working with Supernova update is based on examples provided by
John Bieling.