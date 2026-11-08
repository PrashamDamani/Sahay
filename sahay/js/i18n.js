/* =========================================================
   Sahay — i18n
   Single translation-key system (per roadmap 4.5): every UI string
   is a key; each language is a flat dictionary. Adding a language
   is a data addition, not a rebuild.
   ========================================================= */
(function (global) {
  const DICTS = {
    en: {
      _name: 'English', _dir: 'ltr',
      tagline: 'Public-service workflows, made steadier.',
      nav_queue: 'Waiting room', nav_file: 'Demo form', nav_grievance: 'Grievance demo',
      nav_dashboard: 'Activity dashboard', nav_orgs: 'Organizations', nav_notify: 'Notifications',
      hero_kicker: 'A small prototype for a big public-service problem',
      hero_title: 'Important services should stay usable on the busiest day.',
      hero_body: 'Sahay explores calmer queues, safer drafts and clearer follow-ups — with a lightweight interface that keeps working offline.',
      lite_on: 'Lite mode: on', lite_off: 'Lite mode: off',
      scope_local: 'India', scope_global: 'NRI / Global',
      join_queue: 'Join the queue', simulate_rush: 'Simulate a rush', reset_demo: 'Reset queue',
      youre_through: 'You\u2019re through', position: 'Position', ahead_of_you: 'citizens ahead of you',
      est_wait: 'est. wait', server_health: 'Demo capacity', healthy: 'Healthy',
      under_pressure: 'Under pressure', at_capacity: 'At capacity \u2014 queuing hard',
      full_name: 'Full name', pan: 'PAN', assessment_year: 'Assessment year',
      gross_income: 'Gross annual income (\u20b9)', deductions: 'Deductions claimed \u2014 80C (\u20b9)',
      submit_return: 'Save demo record', saving: 'saving\u2026', saved: '\u2713 draft saved',
      filed_success: 'Saved in this demo', ack_received: 'Local record created',
      ref_keep: 'Demo reference ID. This is not a government acknowledgement.', file_another: 'Create another demo record',
      raise_grievance: 'Raise a grievance', what_wrong: 'What went wrong', describe: 'Describe it briefly',
      submit_grievance: 'Add demo grievance', routes_to: 'Suggested demo route', no_grievances: 'No demo grievances yet.',
      read_aloud: 'Read this aloud', speak_to_fill: 'Speak your name',
      listening: 'Listening\u2026', voice_not_supported: 'Voice input isn\u2019t supported in this browser.',
      total_joined: 'Total queue entries', currently_queued: 'Currently waiting',
      returns_filed: 'Demo records saved', grievances_resolved: 'Sample grievances resolved',
      queue_depth: 'Queue depth over time (live)', enable_notifications: 'Enable notifications',
      notifications_on: 'Notifications on', no_notifications: 'No notifications yet.',
      org_signin: 'Open an organization workspace', org_name: 'Organization name', org_type: 'Organization type',
      org_dashboard: 'Organization dashboard', citizens_assisted: 'Citizens assisted',
      bulk_file: 'Save a demo record for a citizen', sla_breach: 'Demo timer elapsed — sample escalation',
      stage_submitted: 'Received', stage_routed: 'Suggested route', stage_progress: 'Review (demo)', stage_resolved: 'Resolved (demo)',
      dark: 'Dark', light: 'Light', theme: 'Theme', language: 'Language',
      footer_note: 'Sahay is an independent portfolio prototype. It is not affiliated with any government body and does not submit real applications.',
    },
    hi: {
      _name: '\u0939\u093f\u0928\u094d\u0926\u0940', _dir: 'ltr',
      tagline: '\u0938\u0939\u093e\u092f \u2014 \u0910\u0938\u0940 \u092e\u0926\u0926 \u091c\u094b \u0915\u092d\u0940 \u0930\u0941\u0915\u0924\u0940 \u0928\u0939\u0940\u0902',
      nav_queue: '\u092a\u094d\u0930\u0924\u0940\u0915\u094d\u0937\u093e\u0932\u092f', nav_file: '\u0921\u0947\u092e\u094b \u092b\u0949\u0930\u094d\u092e', nav_grievance: '\u0936\u093f\u0915\u093e\u092f\u0924 \u091f\u094d\u0930\u0948\u0915\u0930',
      nav_dashboard: '\u0932\u093e\u0907\u0935 \u0921\u0948\u0936\u092c\u094b\u0930\u094d\u0921', nav_orgs: '\u0938\u0902\u0917\u0920\u0928', nav_notify: '\u0938\u0942\u091a\u0928\u093e\u090f\u0902',
      hero_kicker: '\u0932\u094b\u0915-\u0938\u0947\u0935\u093e\u0913\u0902 \u0915\u0940 \u092f\u0939 \u091b\u094b\u091f\u0940 \u0938\u0940 \u092a\u0939\u0932 \u0939\u0948',
      hero_title: 'Important services should stay usable on the busiest day.',
      hero_body: 'Sahay explores calmer queues, safer drafts and clearer follow-ups — with a lightweight interface that keeps working offline.',
      lite_on: '\u0932\u093e\u0907\u091f \u092e\u094b\u0921: \u0911\u0928', lite_off: '\u0932\u093e\u0907\u091f \u092e\u094b\u0921: \u0911\u092b',
      scope_local: '\u092d\u093e\u0930\u0924', scope_global: '\u092a\u094d\u0930\u0935\u093e\u0938\u0940 / \u0935\u0948\u0936\u094d\u0935\u093f\u0915',
      join_queue: '\u0915\u0924\u093e\u0930 \u092e\u0947\u0902 \u0936\u093e\u092e\u093f\u0932 \u0939\u094b\u0902', simulate_rush: '\u092d\u0940\u0921\u093c \u0915\u093e \u0905\u0928\u0941\u0915\u0930\u0923', reset_demo: '\u0930\u0940\u0938\u0947\u091f',
      youre_through: '\u0906\u092a \u0905\u0902\u0926\u0930 \u0939\u0948\u0902', position: '\u0938\u094d\u0925\u093f\u0924\u093f', ahead_of_you: '\u0928\u093e\u0917\u0930\u093f\u0915 \u0906\u092a\u0938\u0947 \u0906\u0917\u0947',
      est_wait: '\u0905\u0928\u0941\u092e\u093e\u0928\u093f\u0924 \u092a\u094d\u0930\u0924\u0940\u0915\u094d\u0937\u093e', server_health: '\u0921\u0947\u092e\u094b \u0915\u094d\u0937\u092e\u0924\u093e', healthy: '\u0938\u094d\u0935\u0938\u094d\u0925',
      under_pressure: '\u0926\u092c\u093e\u0935 \u092e\u0947\u0902', at_capacity: '\u092a\u0942\u0930\u094d\u0923 \u0915\u094d\u0937\u092e\u0924\u093e',
      full_name: '\u092a\u0942\u0930\u093e \u0928\u093e\u092e', pan: '\u092a\u0948\u0928 (PAN)', assessment_year: '\u0928\u093f\u0930\u094d\u0927\u093e\u0930\u0923 \u0935\u0930\u094d\u0937',
      gross_income: '\u0938\u0915\u0932 \u0935\u093e\u0930\u094d\u0937\u093f\u0915 \u0906\u092f (\u20b9)', deductions: '\u0915\u091f\u094c\u0924\u0940 \u2014 80C (\u20b9)',
      submit_return: '\u0921\u0947\u092e\u094b \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u0938\u0939\u0947\u091c\u0947\u0902', saving: '\u0938\u0939\u0947\u091c\u093e \u091c\u093e \u0930\u0939\u093e \u0939\u0948\u2026', saved: '\u2713 \u0921\u094d\u0930\u093e\u092b\u094d\u091f \u0938\u0939\u0947\u091c\u093e \u0917\u092f\u093e',
      filed_success: '\u0921\u0947\u092e\u094b \u092e\u0947\u0902 \u0938\u0939\u0947\u091c\u093e', ack_received: '\u0938\u094d\u0925\u093e\u0928\u0940\u092f \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u092c\u0928\u093e',
      ref_keep: '\u0921\u0947\u092e\u094b \u0930\u0947\u092b\u0930\u0947\u0902\u0938 \u0906\u0908\u0921\u0940 \u2014 \u092f\u0939 \u0938\u0930\u0915\u093e\u0930\u0940 \u0930\u0938\u0940\u0926 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964', file_another: '\u0926\u0942\u0938\u0930\u093e \u092d\u0930\u0947\u0902',
      raise_grievance: '\u0936\u093f\u0915\u093e\u092f\u0924 \u0926\u0930\u094d\u091c \u0915\u0930\u0947\u0902', what_wrong: '\u0915\u094d\u092f\u093e \u0917\u0932\u0924 \u0939\u0941\u0908', describe: '\u0938\u0902\u0915\u094d\u0937\u0947\u092a \u092e\u0947\u0902 \u092c\u0924\u093e\u090f\u0902',
      submit_grievance: '\u0921\u0947\u092e\u094b \u0936\u093f\u0915\u093e\u092f\u0924 \u091c\u094b\u0921\u093c\u0947\u0902', routes_to: '\u0938\u094d\u0935\u0924: \u0930\u0942\u091f', no_grievances: '\u0905\u092d\u0940 \u0915\u094b\u0908 \u0936\u093f\u0915\u093e\u092f\u0924 \u0928\u0939\u0940\u0902\u0964',
      read_aloud: '\u091c\u094b\u0930 \u0938\u0947 \u092a\u095d\u0947\u0902', speak_to_fill: '\u0905\u092a\u0928\u093e \u0928\u093e\u092e \u092c\u094b\u0932\u0947\u0902',
      listening: '\u0938\u0941\u0928 \u0930\u0939\u093e \u0939\u0948\u0902\u2026', voice_not_supported: '\u0907\u0938 \u092c\u094d\u0930\u093e\u0909\u091c\u093c\u0930 \u092e\u0947\u0902 \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0938\u092e\u0930\u094d\u0925\u093f\u0924 \u0928\u0939\u0940\u0902\u0964',
      total_joined: '\u0915\u0941\u0932 \u0928\u093e\u0917\u0930\u093f\u0915 \u091c\u0941\u0921\u093c\u0947', currently_queued: '\u0935\u0930\u094d\u0924\u092e\u093e\u0928 \u0915\u0924\u093e\u0930',
      returns_filed: '\u0921\u0947\u092e\u094b \u0930\u093f\u0915\u0949\u0930\u094d\u0921 \u0938\u0939\u0947\u091c\u0947 \u0917\u090f', grievances_resolved: '\u0936\u093f\u0915\u093e\u092f\u0924\u0947\u0902 \u0939\u0932',
      queue_depth: '\u0915\u0924\u093e\u0930 \u0917\u0939\u0930\u093e\u0908 (\u0932\u093e\u0907\u0935)', enable_notifications: '\u0938\u0942\u091a\u0928\u093e\u090f\u0902 \u091a\u093e\u0932\u0942 \u0915\u0930\u0947\u0902',
      notifications_on: '\u0938\u0942\u091a\u0928\u093e\u090f\u0902 \u091a\u093e\u0932\u0942', no_notifications: '\u0905\u092d\u0940 \u0915\u094b\u0908 \u0938\u0942\u091a\u0928\u093e \u0928\u0939\u0940\u0902\u0964',
      org_signin: '\u0938\u0902\u0917\u0920\u0928 \u0935\u0930\u094d\u0915\u0938\u094d\u092a\u0947\u0938 \u0916\u094b\u0932\u0947\u0902', org_name: '\u0938\u0902\u0917\u0920\u0928 \u0915\u093e \u0928\u093e\u092e', org_type: '\u0938\u0902\u0917\u0920\u0928 \u092a\u094d\u0930\u0915\u093e\u0930',
      org_dashboard: '\u0938\u0902\u0917\u0920\u0928 \u0921\u0948\u0936\u092c\u094b\u0930\u094d\u0921', citizens_assisted: '\u0938\u0939\u093e\u092f\u0924\u093e \u092a\u094d\u0930\u093e\u092a\u094d\u0924 \u0928\u093e\u0917\u0930\u093f\u0915',
      bulk_file: '\u0928\u093e\u0917\u0930\u093f\u0915 \u0915\u0947 \u0932\u093f\u090f \u092d\u0930\u0947\u0902', sla_breach: 'SLA \u0909\u0932\u094d\u0932\u0902\u0918\u0928 \u2014 \u0938\u0941\u092a\u0930\u0935\u093e\u0907\u091c\u093c\u0930 \u0915\u094b \u092d\u0947\u091c\u093e \u0917\u092f\u093e',
      stage_submitted: '\u092a\u094d\u0930\u093e\u092a\u094d\u0924 (\u0921\u0947\u092e\u094b)', stage_routed: '\u0938\u0941\u091d\u093e\u0935\u093f\u0924 \u0930\u0942\u091f', stage_progress: '\u0938\u092e\u0940\u0915\u094d\u0937\u093e (\u0921\u0947\u092e\u094b)', stage_resolved: '\u0939\u0932 (\u0921\u0947\u092e\u094b)',
      dark: '\u0921\u093e\u0930\u094d\u0915', light: '\u0932\u093e\u0907\u091f', theme: '\u0925\u0940\u092e', language: '\u092d\u093e\u0937\u093e',
      footer_note: '\u0938\u0939\u093e\u092f \u090f\u0915 \u0938\u094d\u0935\u0924\u0902\u0924\u094d\u0930 \u092a\u094b\u0930\u094d\u091f\u092b\u094b\u0932\u093f\u092f\u094b \u092a\u094d\u0930\u094b\u091f\u094b\u091f\u093e\u0907\u092a \u0939\u0948\u0964 \u092f\u0939 \u0915\u093f\u0938\u0940 \u0938\u0930\u0915\u093e\u0930\u0940 \u0928\u093f\u0915\u093e\u092f \u0938\u0947 \u091c\u0941\u0921\u093c\u093e \u0928\u0939\u0940\u0902 \u0939\u0948 \u0914\u0930 \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0906\u0935\u0947\u0926\u0928 \u091c\u092e\u093e \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e\u0964',
    },
  };

  // Lightweight dictionaries for remaining scheduled languages — core nav
  // and button strings translated; everything else falls back to English.
  const LITE_DICTS = {
    ta: { _name: '\u0ba4\u0bae\u0bbf\u0bb4\u0bcd', nav_queue: '\u0b95\u0bbe\u0ba4\u0bcd\u0ba4\u0bbf\u0bb0\u0bc1\u0baa\u0bcd\u0baa\u0bb1\u0bc8', nav_file: '\u0baa\u0ba4\u0bbf\u0bb5\u0bc1 \u0b9a\u0bc6\u0baf\u0bcd', nav_grievance: '\u0baa\u0bc1\u0b95\u0bbe\u0bb0\u0bcd \u0b95\u0ba3\u0bcd\u0b95\u0bbe\u0ba3\u0bbf\u0baa\u0bcd\u0baa\u0bc1', nav_dashboard: '\u0ba8\u0bc7\u0bb0\u0bb2\u0bc8 \u0ba4\u0b95\u0bb5\u0bb2\u0bcd', nav_orgs: '\u0ba8\u0bbf\u0bb1\u0bc1\u0bb5\u0ba9\u0b99\u0bcd\u0b95\u0bb3\u0bcd', join_queue: '\u0bb5\u0bb0\u0bbf\u0b9a\u0bc8\u0baf\u0bbf\u0bb2\u0bcd \u0b9a\u0bc7\u0bb0', submit_return: '\u0baa\u0ba4\u0bbf\u0bb5\u0bc1 \u0b9a\u0bae\u0bb0\u0bcd\u0baa\u0bcd\u0baa\u0bbf' },
    te: { _name: '\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41', nav_queue: '\u0c35\u0c46\u0c48\u0c1f\u0c3f\u0c02\u0c17\u0c4d \u0c30\u0c42\u0c2e\u0c4d', nav_file: '\u0c30\u0c3f\u0c1f\u0c30\u0c4d\u0c28\u0c4d \u0c26\u0c3e\u0c16\u0c32\u0c41', nav_grievance: '\u0c2b\u0c3f\u0c30\u0c4d\u0c2f\u0c3e\u0c26\u0c41 \u0c1f\u0c4d\u0c30\u0c3e\u0c15\u0c30\u0c4d', nav_dashboard: '\u0c32\u0c48\u0c35\u0c4d \u0c21\u0c3e\u0c37\u0c4d\u200c\u0c2c\u0c4b\u0c30\u0c4d\u0c21\u0c4d', nav_orgs: '\u0c38\u0c02\u0c38\u0c4d\u0c25\u0c32\u0c41', join_queue: '\u0c35\u0c46\u0c48\u0c1f\u0c3f\u0c02\u0c17\u0c4d\u0c32\u0c4b \u0c1a\u0c47\u0c30\u0c02\u0c21\u0c3f', submit_return: '\u0c30\u0c3f\u0c1f\u0c30\u0c4d\u0c28\u0c4d \u0c38\u0c2e\u0c30\u0c4d\u0c2a\u0c3f\u0c02\u0c1a\u0c02\u0c21\u0c3f' },
    bn: { _name: '\u09ac\u09be\u0982\u09b2\u09be', nav_queue: '\u0985\u09aa\u09c7\u0995\u09cd\u09b7\u09be\u0997\u09be\u09b0', nav_file: '\u09b0\u09bf\u099f\u09be\u09b0\u09cd\u09a8 \u09a6\u09be\u0996\u09b2', nav_grievance: '\u0985\u09ad\u09bf\u09af\u09cb\u0997 \u099f\u09cd\u09b0\u09cd\u09af\u09be\u0995\u09be\u09b0', nav_dashboard: '\u09b2\u09be\u0987\u09ad \u09a1\u09cd\u09af\u09be\u09b6\u09ac\u09cb\u09b0\u09cd\u09a1', nav_orgs: '\u09b8\u0982\u09b8\u09cd\u09a5\u09be', join_queue: '\u09b2\u09be\u0987\u09a8\u09c7 \u09af\u09cb\u0997 \u09a6\u09bf\u09a8', submit_return: '\u09b0\u09bf\u099f\u09be\u09b0\u09cd\u09a8 \u099c\u09ae\u09be \u09a6\u09bf\u09a8' },
    mr: { _name: '\u092e\u0930\u093e\u0920\u0940', nav_queue: '\u092a\u094d\u0930\u0924\u0940\u0915\u094d\u0937\u093e\u0932\u092f', nav_file: '\u0935\u093f\u0935\u0930\u0923\u092a\u0924\u094d\u0930 \u092d\u0930\u093e', nav_grievance: '\u0924\u0915\u094d\u0930\u093e\u0930 \u091f\u094d\u0930\u0945\u0915\u0930', nav_dashboard: '\u0932\u093e\u0907\u0935\u094d\u0939 \u0921\u0945\u0936\u092c\u094b\u0930\u094d\u0921', nav_orgs: '\u0938\u0902\u0938\u094d\u0925\u093e', join_queue: '\u0930\u093e\u0902\u0917\u0947\u0924 \u0938\u093e\u092e\u093e\u092e\u093f\u0932 \u0935\u094d\u0939\u093e', submit_return: '\u0935\u093f\u0935\u0930\u0923\u092a\u0924\u094d\u0930 \u0938\u093e\u0926\u0930 \u0915\u0930\u093e' },
    gu: { _name: '\u0a97\u0ac1\u0a9c\u0ab0\u0abe\u0aa4\u0ac0' },
    kn: { _name: '\u0c95\u0ca8\u0ccd\u0ca8\u0ca1', nav_queue: '\u0cb5\u0cc6\u0cc8\u0c9f\u0cbf\u0c82\u0c97\u0ccd \u0cb0\u0cc2\u0cae\u0ccd', nav_file: '\u0cb0\u0cbf\u0c9f\u0cb0\u0ccd\u0ca8\u0ccd \u0cb8\u0cb2\u0ccd\u0cb2\u0cbf\u0cb8\u0cbf', nav_dashboard: '\u0cb2\u0cc8\u0cb5\u0ccd \u0ca1\u0ccd\u0caf\u0cbe\u0cb6\u0ccd\u200c\u0cac\u0ccb\u0cb0\u0ccd\u0ca1\u0ccd', nav_orgs: '\u0cb8\u0c82\u0cb8\u0ccd\u0ca5\u0cc6\u0c97\u0cb3\u0cc1' },
    ml: { _name: '\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02' },
    pa: { _name: '\u0a2a\u0a70\u0a1c\u0a3e\u0a2c\u0a40' },
    or: { _name: '\u0b13\u0b21\u0b3f\u0b06' },
    as: { _name: '\u0985\u09b8\u09ae\u09c0\u09af\u09bc\u09be' },
    ur: { _name: '\u0627\u0631\u062f\u0648', _dir: 'rtl', nav_queue: '\u0627\u0646\u062a\u0638\u0627\u0631 \u06af\u0627\u06c1', nav_file: '\u0631\u06cc\u0679\u0631\u0646 \u062f\u0627\u062e\u0644 \u06a9\u0631\u06cc\u06ba', nav_grievance: '\u0634\u06a9\u0627\u06cc\u062a \u0679\u0631\u06cc\u06a9\u0631', nav_dashboard: '\u0644\u0627\u0626\u0648 \u0688\u06cc\u0634 \u0628\u0648\u0631\u0688', nav_orgs: '\u0627\u062f\u0627\u0631\u06d2', join_queue: '\u0642\u0637\u0627\u0631 \u0645\u06cc\u06ba \u0634\u0627\u0645\u0644 \u06c1\u0648\u06ba', submit_return: '\u0631\u06cc\u0679\u0631\u0646 \u062c\u0645\u0639 \u06a9\u0631\u06cc\u06ba' },
  };

  // Merge lite dicts onto English base so every key always resolves.
  Object.keys(LITE_DICTS).forEach((code) => {
    DICTS[code] = Object.assign({}, DICTS.en, LITE_DICTS[code]);
  });

  let current = (SahayStore.read('lang', null)) || 'en';

  function t(key) {
    const dict = DICTS[current] || DICTS.en;
    return (dict[key] !== undefined ? dict[key] : DICTS.en[key]) || key;
  }

  function setLang(code) {
    if (!DICTS[code]) return;
    current = code;
    SahayStore.write('lang', code);
    document.documentElement.lang = code;
    document.documentElement.dir = DICTS[code]._dir === 'rtl' ? 'rtl' : 'ltr';
    global.dispatchEvent(new CustomEvent('sahay:lang', { detail: code }));
  }

  function getLang() { return current; }
  function languages() { return Object.keys(DICTS).map((c) => ({ code: c, name: DICTS[c]._name })); }

  global.SahayI18n = { t, setLang, getLang, languages };
})(window);
