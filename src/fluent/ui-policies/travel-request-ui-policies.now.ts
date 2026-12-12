import { UiPolicy } from '@servicenow/sdk/core'

// UI policies P1-P5 (contracts/form-behavior.md). Each policy controls only its own fields and
// reverses when its condition is false, so no two policies touch the same field and the result
// doesn't depend on evaluation order. They are a convenience only: the same rules are enforced on the
// server by data policies and business rules.
const TABLE = 'x_2344505_traveler_request'

// P1: Flight -> Flight class
export const flightClassPolicy = UiPolicy({
    $id: Now.ID['travel-request-ui-policy-flight'],
    table: TABLE,
    shortDescription: 'Show and require Flight class for flights',
    conditions: 'transportation=flight^EQ',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'flight_class', visible: true, mandatory: true }],
})

// P2: Car Rental -> Rental car size
export const rentalCarSizePolicy = UiPolicy({
    $id: Now.ID['travel-request-ui-policy-car-rental'],
    table: TABLE,
    shortDescription: 'Show and require Rental car size for car rentals',
    conditions: 'transportation=car_rental^EQ',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'rental_car_size', visible: true, mandatory: true }],
})

// P3: Personal Vehicle -> Mileage estimate
export const mileagePolicy = UiPolicy({
    $id: Now.ID['travel-request-ui-policy-personal-vehicle'],
    table: TABLE,
    shortDescription: 'Show and require Mileage estimate for personal vehicles',
    conditions: 'transportation=personal_vehicle^EQ',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'mileage_estimate', visible: true, mandatory: true }],
})

// P4: International trip -> Passport expiration date (required) and Visa required (optional)
export const internationalPolicy = UiPolicy({
    $id: Now.ID['travel-request-ui-policy-international'],
    table: TABLE,
    shortDescription: 'Show passport and visa fields for international trips',
    conditions: 'international=true^EQ',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { field: 'passport_expiration', visible: true, mandatory: true },
        { field: 'visa_required', visible: true, mandatory: false },
    ],
})

// P5: Tour Leg or Festival -> Tour name and Show date (tour-related, constitution Principle IV)
export const tourFieldsPolicy = UiPolicy({
    $id: Now.ID['travel-request-ui-policy-tour'],
    table: TABLE,
    shortDescription: 'Show and require tour name and show date for tour-related purposes',
    conditions: 'purposeINtour_leg,festival^EQ',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { field: 'tour_name', visible: true, mandatory: true },
        { field: 'show_date', visible: true, mandatory: true },
    ],
})
