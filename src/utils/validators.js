export const validateCheckout = (values) => {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!values.email.includes('@')) errors.email = 'Valid email is required.';
  if (values.address.length < 6) errors.address = 'Address is too short.';
  if (!values.city.trim()) errors.city = 'City is required.';
  if (!values.zip.trim()) errors.zip = 'ZIP is required.';
  if (!values.cardNumber.trim()) errors.cardNumber = 'Card number is required.';
  if (!values.expiry.trim()) errors.expiry = 'Expiry is required.';
  if (!values.cvc.trim()) errors.cvc = 'CVC is required.';
  return errors;
};
