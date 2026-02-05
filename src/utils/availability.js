const isOver = (startDate, endDate, bookings) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  for (const booking of bookings) {
    const bs = new Date(booking.startDate);
    const be = new Date(booking.endDate);

    if (start < be && end > bs) {
      return true;
    }
  }
  return false;
};

export default isOver;