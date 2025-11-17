browser.customColumns.add("senderAddressColumn", "Sender (@)", "sender");
browser.customColumns.add("senderDomainColumn", "Sender Domain (@)", "sender_domain");
browser.customColumns.add("senderReverseDomainColumn", "Sender Reverse Domain (@)", "sender_reverse_domain");
// Combined: reversed domain + local-part (e.g., "com.example@john")
browser.customColumns.add(  "senderReverseAddrColumn", "Sender Reverse Addr (@)", "sender_reverse_addr");

browser.customColumns.add("recipientsAddressesColumn", "Recipients (@)", "recipients");
browser.customColumns.add("recipientsDomainsColumn", "Recipients Domains (@)", "recipients_domains");
browser.customColumns.add("recipientsReverseDomainsColumn", "Recipients Reverse Domains (@)", "recipients_reverse_domains");
// Combined: reversed domain + local-part for each recipient
browser.customColumns.add("recipientsReverseAddrColumn", "Recipients Reverse Addr (@)", "recipients_reverse_addr");
