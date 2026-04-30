// Formatting utilities for Nigerian Naira and car information

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatPriceCompact = (price: number): string => {
  if (price >= 1000000) {
    return `₦${(price / 1000000).toFixed(1)}M`;
  } else if (price >= 1000) {
    return `₦${(price / 1000).toFixed(0)}K`;
  }
  return `₦${price}`;
};

export const calculateMonthlyInstallment = (
  price: number,
  months: number,
  interestRate: number = 8
): number => {
  // Using compound interest formula for monthly payment
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    (price * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
    (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(monthlyPayment);
};

export const generateCarSlug = (brand: string, model: string, year: number): string => {
  return `${brand.toLowerCase()}-${model.toLowerCase().replace(/\s+/g, '-')}-${year}`;
};

export const generateWhatsAppMessage = (
  carName: string,
  message: string = 'I am interested in this vehicle'
): string => {
  return encodeURIComponent(`Hi, ${message}: ${carName}`);
};
