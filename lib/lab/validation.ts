// AI Lab Validation & Security Guardrails

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateResumeInput(text: string, role: string): ValidationResult {
  if (!text || typeof text !== 'string') {
    return { valid: false, error: 'Resume text is required.' };
  }
  const trimmed = text.trim();
  if (trimmed.length < 50) {
    return { valid: false, error: 'Resume text must be at least 50 characters for meaningful analysis.' };
  }
  if (trimmed.length > 15000) {
    return { valid: false, error: 'Resume input exceeds the 15,000 character maximum threshold.' };
  }
  if (!role || typeof role !== 'string') {
    return { valid: false, error: 'Target engineering role must be specified.' };
  }
  return { valid: true };
}

