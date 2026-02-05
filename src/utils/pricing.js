const calculateRentalCost = (startDate, endDate, pricePerDay) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const diff = end - start;

  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const total = days * pricePerDay;

  return { days, total };
};

export default calculateRentalCost;