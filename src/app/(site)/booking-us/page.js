
import BannerBooking from "@/components/bookinguspage/BannerBooking";
import BespokeProduction from "@/components/bookinguspage/BespokeProduction";
import ForLargerShows from "@/components/bookinguspage/ForLargerShows";
import OptionalAddOns from "@/components/bookinguspage/OptionalAddOns";
import TheBookingProcess from "@/components/bookinguspage/TheBookingProcess";
import WhatDoYouGet from "@/components/bookinguspage/WhatDoYouGet";

const BookingUs = () => {
  return (
    <>
      <BannerBooking />

      <TheBookingProcess />

      <WhatDoYouGet />

      <OptionalAddOns />

      <ForLargerShows />

      <BespokeProduction />

    </>
  );
};

export default BookingUs;