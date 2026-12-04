/**
 * Editable recovery, reporting, and decision-support resources.
 * Verify helpline and portal details before production deployment.
 */

export const CYBER_RECOVERY_RESOURCES = Object.freeze({
  title: 'If you were scammed or shared sensitive information',
  summary:
    'Act quickly: contact your bank to freeze affected cards or accounts, preserve screenshots, and file an official report.',
  helplines: [
    {
      name: 'National Cyber Crime Helpline (India)',
      value: '1930',
      note: 'Call immediately for financial fraud reporting.',
    },
    {
      name: 'National Cyber Crime Reporting Portal',
      value: 'https://cybercrime.gov.in',
      href: 'https://cybercrime.gov.in',
      note: 'File online complaints and attach message/transaction evidence.',
    },
  ],
  steps: [
    'Stop replying to the sender and never send additional fees or deposits.',
    'If you entered a password or OTP, change passwords immediately and enable 2FA.',
    'Report suspicious payments or unauthorized debits to your bank or UPI provider.',
    'Save message screenshots, URLs, and payment IDs for official cybercrime reporting.',
  ],
});

export const DECISION_SUPPORT_NOTE =
  'This result is decision support, not proof. Verify through official channels before making financial or career commitments.';
