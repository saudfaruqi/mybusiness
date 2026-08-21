


// app/lib/validation.ts

export interface ValidationErrors {
  [key: string]: string
}

// Restrict input to only letters, spaces, hyphens, and apostrophes for names
export const restrictNameInput = (value: string): string => {
  return value.replace(/[^a-zA-Z\s\-']/g, '')
}

// Restrict input to only numbers and + for phone
export const restrictPhoneInput = (value: string): string => {
  return value.replace(/[^0-9+]/g, '')
}

// Restrict input to only numbers for numeric fields
export const restrictNumberInput = (value: string): string => {
  return value.replace(/[^0-9]/g, '')
}

// Restrict date input (DD/MM/YYYY or MM/YYYY format)
export const restrictDateInput = (value: string): string => {
  // Allow only numbers, slash, and spaces
  let cleaned = value.replace(/[^0-9\/\s]/g, '')
  // Prevent multiple slashes in a row
  cleaned = cleaned.replace(/\/{2,}/g, '/')
  return cleaned
}

// Auto-format postcode
export const formatPostcode = (value: string): string => {
  let cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (cleaned.length > 4 && cleaned.length <= 7) {
    // Insert space before last 3 characters
    cleaned = cleaned.slice(0, -3) + ' ' + cleaned.slice(-3)
  }
  return cleaned
}

export function validateEmail(email: string): boolean {
  if (!email) return true
  const re = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/
  return re.test(email)
}

export function validatePhone(phone: string): boolean {
  if (!phone) return false
  const re = /^(?:(?:\(?0\d{4}\)?\s?\d{6})|(?:\(?0\d{3}\)?\s?\d{3}\s?\d{4})|(?:\(?0\d{2}\)?\s?\d{4}\s?\d{4})|(?:07\d{3}\s?\d{6})|(?:07\d{8})|(?:0\d{10}))$/
  return re.test(phone.replace(/\s/g, ''))
}

export function validateName(name: string): boolean {
  if (!name) return false
  return name.trim().length >= 2 && /^[a-zA-Z\s\-']{2,50}$/.test(name.trim())
}

export function validateBusinessName(name: string): boolean {
  if (!name) return true
  return name.trim().length >= 2 && name.trim().length <= 100
}

export function validatePostcode(postcode: string): boolean {
  if (!postcode) return true
  const re = /^[A-Z]{1,2}[0-9][A-Z0-9]? ?[0-9][A-Z]{2}$/i
  return re.test(postcode.trim())
}

export function validateNumberRange(value: string, min: number, max: number): boolean {
  if (!value) return true
  const num = parseFloat(value)
  return !isNaN(num) && num >= min && num <= max
}

export function validateNotEmpty(value: string): boolean {
  return value.trim().length > 0
}

// Form validators
export function validateEnergyForm(form: any): ValidationErrors {
  const errors: ValidationErrors = {}
  
  if (!validateName(form.name)) errors.name = 'Please enter a valid name (letters only, at least 2 characters)'
  if (!validatePhone(form.phone)) errors.phone = 'Please enter a valid UK phone number'
  if (form.monthlySpend && !validateNumberRange(form.monthlySpend, 1, 100000)) errors.monthlySpend = 'Please enter a valid monthly spend (£1 - £100,000)'
  if (form.postcode && !validatePostcode(form.postcode)) errors.postcode = 'Please enter a valid UK postcode'
  if (form.businessName && !validateBusinessName(form.businessName)) errors.businessName = 'Business name must be at least 2 characters'
  
  return errors
}

export function validateInsuranceForm(form: any): ValidationErrors {
  const errors: ValidationErrors = {}
  
  if (!validateName(form.name)) errors.name = 'Please enter a valid name (letters only, at least 2 characters)'
  if (!validatePhone(form.phone)) errors.phone = 'Please enter a valid UK phone number'
  if (form.coverType && !validateNotEmpty(form.coverType)) errors.coverType = 'Please select cover type'
  if (form.employees && !validateNumberRange(form.employees, 1, 10000)) errors.employees = 'Please enter a valid number of employees (1-10,000)'
  if (form.businessName && !validateBusinessName(form.businessName)) errors.businessName = 'Business name must be at least 2 characters'
  
  return errors
}

export function validateWasteForm(form: any): ValidationErrors {
  const errors: ValidationErrors = {}
  
  if (!validateName(form.name)) errors.name = 'Please enter a valid name (letters only, at least 2 characters)'
  if (!validatePhone(form.phone)) errors.phone = 'Please enter a valid UK phone number'
  if (form.wasteStreams && !validateNotEmpty(form.wasteStreams)) errors.wasteStreams = 'Please select waste type'
  if (form.wasteSpend && !validateNumberRange(form.wasteSpend, 1, 50000)) errors.wasteSpend = 'Please enter a valid monthly spend (£1 - £50,000)'
  if (form.postcode && !validatePostcode(form.postcode)) errors.postcode = 'Please enter a valid UK postcode'
  
  return errors
}

export function validateFinanceForm(form: any): ValidationErrors {
  const errors: ValidationErrors = {}
  
  if (!validateName(form.name)) errors.name = 'Please enter a valid name (letters only, at least 2 characters)'
  if (!validatePhone(form.phone)) errors.phone = 'Please enter a valid UK phone number'
  if (form.financeType && !validateNotEmpty(form.financeType)) errors.financeType = 'Please select finance type'
  if (form.amount && !validateNotEmpty(form.amount)) errors.amount = 'Please select amount needed'
  if (form.tradingHistory && !validateNotEmpty(form.tradingHistory)) errors.tradingHistory = 'Please select trading history'
  if (form.businessName && !validateBusinessName(form.businessName)) errors.businessName = 'Business name must be at least 2 characters'
  
  return errors
}