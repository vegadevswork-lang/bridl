const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'yopmail.com',
  'trashmail.com',
  'sharklasers.com',
  'throwawaymail.com',
  'fakeinbox.com',
  'dispostable.com',
  'getnada.com',
  'maildrop.cc',
  'example.com',
  'test.com',
]);

const FAKE_PHONE_SEQUENCES = new Set([
  '0123456789',
  '1234567890',
  '9876543210',
  '0987654321',
  '6789012345',
  '5432109876',
]);

const COUNTRY_DIGIT_LENGTHS: Record<string, number> = {
  '91': 10,
  '1': 10,
  '44': 10,
  '971': 9,
  '65': 8,
};

export function validateLeadName(rawName: string): string | null {
  const name = rawName.trim();
  if (name.length < 2 || name.length > 80) {
    return 'Please enter your full name (2–80 characters).';
  }
  if (!/[a-zA-Z]{2,}/.test(name)) {
    return 'Please enter a valid name using letters.';
  }
  return null;
}

export function validateLeadEmail(rawEmail: string, required = true): string | null {
  const email = rawEmail.trim().toLowerCase();
  if (!email) {
    return required ? 'Please enter your email address.' : null;
  }
  if (email.length > 120 || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
    return 'Please enter a valid email address (e.g. name@gmail.com).';
  }
  const domain = email.split('@')[1] || '';
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    return 'Please use a personal or work email address (disposable emails are not accepted).';
  }
  return null;
}

export function validateLeadPhone(rawPhone: string, countryCode = '+91'): string | null {
  const cleaned = rawPhone.trim();
  if (!cleaned) {
    return 'Please enter your mobile number.';
  }

  let ccDigits = countryCode.replace(/\D/g, '') || '91';
  let digits = cleaned.replace(/\D/g, '');

  // If user typed +91... directly into a single phone field
  if (cleaned.startsWith('+')) {
    if (digits.startsWith('91') && digits.length >= 12) {
      ccDigits = '91';
      digits = digits.slice(2);
    } else if (digits.startsWith('971') && digits.length >= 12) {
      ccDigits = '971';
      digits = digits.slice(3);
    } else if (digits.startsWith('44') && digits.length >= 12) {
      ccDigits = '44';
      digits = digits.slice(2);
    } else if (digits.startsWith('65') && digits.length >= 10) {
      ccDigits = '65';
      digits = digits.slice(2);
    } else if (digits.startsWith('1') && digits.length === 11) {
      ccDigits = '1';
      digits = digits.slice(1);
    } else {
      if (digits.length < 8 || digits.length > 15) {
        return 'Please enter a valid international phone number (8–15 digits).';
      }
      if (/^(\d)\1+$/.test(digits)) {
        return 'Please enter a valid phone number.';
      }
      return null;
    }
  } else {
    // Strip leading 0 or 91 if pasted into an Indian field
    if (ccDigits === '91') {
      if (digits.length === 11 && digits.startsWith('0')) {
        digits = digits.slice(1);
      } else if (digits.length === 12 && digits.startsWith('91')) {
        digits = digits.slice(2);
      }
    }
  }

  if (ccDigits === '91') {
    if (!/^[6-9]\d{9}$/.test(digits)) {
      return 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }
  } else {
    const expectedLen = COUNTRY_DIGIT_LENGTHS[ccDigits];
    if (expectedLen && digits.length !== expectedLen) {
      return `Please enter a valid ${expectedLen}-digit phone number for +${ccDigits}.`;
    }
    if (digits.length < 7 || digits.length > 15) {
      return 'Please enter a valid phone number.';
    }
  }

  if (/^(\d)\1+$/.test(digits) || FAKE_PHONE_SEQUENCES.has(digits)) {
    return 'Please enter a genuine mobile number.';
  }

  return null;
}
