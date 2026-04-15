var ThreadPaneColumns;
try
{
  ({ ThreadPaneColumns } = ChromeUtils.importESModule("chrome://messenger/content/thread-pane-columns.mjs"));
}
catch (err)
{
  ({ ThreadPaneColumns } = ChromeUtils.importESModule("chrome://messenger/content/ThreadPaneColumns.mjs"));
}

const ids = [];

const fn__deduplicate = arr => [...new Set(arr)]

const fn__string_to_addresses = mail_string => mail_string.replaceAll(/".*?"/g, '').split(',')
const fn__normalize_address = mail => mail.replace(/^.*?</, '').replace(/>.*$/, '').trim()

const fn__address_to_domain = x => x.replace(/^.*@/, '')
const fn__reverse_domain = x => x.split('.').reverse().join('.')

const extract_unique_normalized_addresses = addresses_string => fn__deduplicate(fn__string_to_addresses(addresses_string).map(x => fn__normalize_address(x)))
const extract_unique_domains = addresses_string => fn__deduplicate(extract_unique_normalized_addresses(addresses_string).map(x => fn__address_to_domain(x)))


/**
 * Extracts ALL "for" email addresses from the raw Received header string.
 * Returns them in the order they appear in the headers (usually from oldest to newest hop).
 *
 * @param {string} receivedRaw - Value from message.getStringProperty("received")
 * @returns {string[]} Array of all unique "for" email addresses found
 */
const extract_all_for_addresses = (receivedRaw) => {
  if (!receivedRaw || typeof receivedRaw !== "string") {
    return [];
  }
  const forAddresses = [];
  // Split into individual Received lines
  const lines = receivedRaw.trim().split(" from ");  // misses the first ^from but gets subsequent ones.
  for (const line of lines) {
    // Match " for <email@example.com>" or " for email@example.com"
    const match = line.match(/\bfor\s+<?([^\s>;,]+)>?/i);
    if (match && match[1]) {
      const email = match[1].trim().toLowerCase();   // normalize to lowercase
      if (email && !forAddresses.includes(email)) {
        forAddresses.push(email);
      }
    }
  }
  return forAddresses;
};


var customColumns = class extends ExtensionCommon.ExtensionAPI {
  getAPI(context) {
    context.callOnClose(this);
    return {
      customColumns: {
        async add(id, name, field) {
          ids.push(id);

          const initiallyHidden = field.search(/domain/i) !== -1;

          const callbacks = {
            sender: function (message) {
              return extract_unique_normalized_addresses(message.author)[0];
            },

            sender_domain: function (message) {
              return fn__address_to_domain(extract_unique_normalized_addresses(message.author)[0]);
            },

            sender_reverse_domain: function (message) {
              return fn__reverse_domain(fn__address_to_domain(extract_unique_normalized_addresses(message.author)[0]));
            },

            recipients: function (message) {
              return extract_unique_normalized_addresses(message.recipients).join(', ');
            },

            recipients_domains: function (message) {
              return extract_unique_domains(message.recipients).join(', ');
            },

            recipients_reverse_domains: function (message) {
              return extract_unique_domains(message.recipients).map(x => fn__reverse_domain(x)).join(', ');
            },
			
			for: function (message) {
              return extract_all_for_addresses(message.getStringProperty("received"))[0];
            },
          }

          ThreadPaneColumns.addCustomColumn(id, {
            name: name,
            hidden: initiallyHidden,
            icon: false,
            resizable: true,
            sortable: true,
            textCallback: callbacks[field],
          });
        },

        async remove(id) {
          ThreadPaneColumns.removeCustomColumn(id);
          ids.remove(id);
        }
      },
    };
  }

  close() {
    for (const id of ids) {
      ThreadPaneColumns.removeCustomColumn(id);
    }
  }
};
