// Apple Pay TypeScript definitions
declare global {
  interface Window {
    ApplePaySession?: typeof ApplePaySession;
  }
}

declare class ApplePaySession {
  static readonly STATUS_SUCCESS: number;
  static readonly STATUS_FAILURE: number;
  static readonly STATUS_INVALID_BILLING_POSTAL_ADDRESS: number;
  static readonly STATUS_INVALID_SHIPPING_POSTAL_ADDRESS: number;
  static readonly STATUS_INVALID_SHIPPING_CONTACT: number;
  static readonly STATUS_PIN_REQUIRED: number;
  static readonly STATUS_PIN_INCORRECT: number;
  static readonly STATUS_PIN_LOCKOUT: number;

  constructor(version: number, paymentRequest: ApplePayPaymentRequest);

  static canMakePayments(): boolean;
  static canMakePaymentsWithActiveCard(merchantIdentifier: string): Promise<boolean>;
  static openPaymentSetup(merchantIdentifier: string): Promise<boolean>;

  onvalidatemerchant: (event: ApplePayValidateMerchantEvent) => void;
  onpaymentmethodselected: (event: ApplePayPaymentMethodSelectedEvent) => void;
  onshippingmethodselected: (event: ApplePayShippingMethodSelectedEvent) => void;
  onshippingcontactselected: (event: ApplePayShippingContactSelectedEvent) => void;
  onpaymentauthorized: (event: ApplePayPaymentAuthorizedEvent) => void;
  onerror: (error: any) => void;

  begin(): void;
  abort(): void;
  completeMerchantValidation(merchantSession: any): void;
  completePaymentMethodSelection(paymentMethodUpdate: ApplePayPaymentMethodUpdate): void;
  completeShippingMethodSelection(shippingMethodUpdate: ApplePayShippingMethodUpdate): void;
  completeShippingContactSelection(shippingContactUpdate: ApplePayShippingContactUpdate): void;
  completePayment(paymentAuthorizationResult: ApplePayPaymentAuthorizationResult | number): void;
}

interface ApplePayPaymentRequest {
  countryCode: string;
  currencyCode: string;
  supportedNetworks: string[];
  merchantCapabilities: string[];
  total: ApplePayLineItem;
  lineItems?: ApplePayLineItem[];
  shippingType?: string;
  shippingMethods?: ApplePayShippingMethod[];
  shippingContact?: ApplePayPaymentContact;
  billingContact?: ApplePayPaymentContact;
  applicationData?: string;
  supportedCountries?: string[];
}

interface ApplePayLineItem {
  label: string;
  amount: string;
  type?: 'pending' | 'final';
}

interface ApplePayShippingMethod {
  label: string;
  detail?: string;
  amount: string;
  identifier: string;
}

interface ApplePayPaymentContact {
  phoneNumber?: string;
  emailAddress?: string;
  givenName?: string;
  familyName?: string;
  phoneticGivenName?: string;
  phoneticFamilyName?: string;
  addressLines?: string[];
  locality?: string;
  postalCode?: string;
  administrativeArea?: string;
  country?: string;
  countryCode?: string;
}

interface ApplePayValidateMerchantEvent {
  validationURL: string;
}

interface ApplePayPaymentMethodSelectedEvent {
  paymentMethod: ApplePayPaymentMethod;
}

interface ApplePayShippingMethodSelectedEvent {
  shippingMethod: ApplePayShippingMethod;
}

interface ApplePayShippingContactSelectedEvent {
  shippingContact: ApplePayPaymentContact;
}

interface ApplePayPaymentAuthorizedEvent {
  payment: ApplePayPayment;
}

interface ApplePayPaymentMethod {
  displayName: string;
  network: string;
  type: string;
  paymentPass: ApplePayPaymentPass;
  billingContact?: ApplePayPaymentContact;
}

interface ApplePayPaymentPass {
  primaryAccountIdentifier: string;
  primaryAccountNumberSuffix: string;
  deviceAccountIdentifier?: string;
  deviceAccountNumberSuffix?: string;
  activationState: string;
}

interface ApplePayPayment {
  token: ApplePayPaymentToken;
  billingContact?: ApplePayPaymentContact;
  shippingContact?: ApplePayPaymentContact;
}

interface ApplePayPaymentToken {
  paymentData: any;
  paymentMethod: ApplePayPaymentMethod;
  transactionIdentifier: string;
}

interface ApplePayPaymentMethodUpdate {
  newTotal: ApplePayLineItem;
  newLineItems?: ApplePayLineItem[];
}

interface ApplePayShippingMethodUpdate {
  newTotal: ApplePayLineItem;
  newLineItems?: ApplePayLineItem[];
}

interface ApplePayShippingContactUpdate {
  newTotal: ApplePayLineItem;
  newLineItems?: ApplePayLineItem[];
  newShippingMethods?: ApplePayShippingMethod[];
  errors?: ApplePayError[];
}

interface ApplePayPaymentAuthorizationResult {
  status: number;
  errors?: ApplePayError[];
}

interface ApplePayError {
  code: string;
  contactField?: string;
  message?: string;
}

export {};