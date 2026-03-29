export const calculateNetAmount = (Rate, Disc_Percentage) => {
  const discountAmount = (Rate * Disc_Percentage) / 100;
  return Rate - discountAmount;
};

export const calculateTotalAmount = (NetAmount, Qty) => {
  return NetAmount * Qty;
};
