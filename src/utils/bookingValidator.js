const validateBooking = (booking) => {
  if (!booking.car) {
    throw new Error("car không được rỗng");
  }

  const start = new Date(booking.startDate);
  const end = new Date(booking.endDate);

  if (end <= start) {
    throw new Error("endDate phải sau startDate");
  }
};

export default validateBooking;
