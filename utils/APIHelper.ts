import { faker } from '@faker-js/faker';

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

/**
 * Creates reusable, dynamic booking data for the Restful Booker API.
 * Price is an integer between 1000 and 10000 inclusive.
 */
export function createBookingPayload(): BookingPayload {
  const checkin = '2027-01-10';
  const checkout = '2027-01-15';

  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 1000, max: 10000 }),
    depositpaid: true,
    bookingdates: {
      checkin,
      checkout
    },
    additionalneeds: 'Breakfast'
  };
}
