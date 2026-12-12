import { DataPolicy } from '@servicenow/sdk/core'

// Data policies D1-D5 (contracts/form-behavior.md). They enforce the conditional "required" rules on the
// server for forms, imports and web services, so the UI policies are not the only line of defence.
// Conditions use stored choice values.
const TABLE = 'x_2344505_traveler_request'

// D1: flights need a class.
export const flightClassRequired = DataPolicy({
    $id: Now.ID['travel-request-data-policy-flight'],
    table: TABLE,
    shortDescription: 'Flight class is required for flights',
    conditions: 'transportation=flight',
    applyToImportSets: true,
    applyToSOAP: true,
    rules: {
        flight_class: { $id: Now.ID['travel-request-data-policy-flight-class'], mandatory: true },
    },
})

// D2: car rentals need a size.
export const rentalCarSizeRequired = DataPolicy({
    $id: Now.ID['travel-request-data-policy-car-rental'],
    table: TABLE,
    shortDescription: 'Rental car size is required for car rentals',
    conditions: 'transportation=car_rental',
    applyToImportSets: true,
    applyToSOAP: true,
    rules: {
        rental_car_size: { $id: Now.ID['travel-request-data-policy-rental-size'], mandatory: true },
    },
})

// D3: personal vehicles need a mileage estimate.
export const mileageRequired = DataPolicy({
    $id: Now.ID['travel-request-data-policy-personal-vehicle'],
    table: TABLE,
    shortDescription: 'Mileage estimate is required for personal vehicles',
    conditions: 'transportation=personal_vehicle',
    applyToImportSets: true,
    applyToSOAP: true,
    rules: {
        mileage_estimate: { $id: Now.ID['travel-request-data-policy-mileage'], mandatory: true },
    },
})

// D4: international trips need a passport expiration date (V4a).
export const passportRequired = DataPolicy({
    $id: Now.ID['travel-request-data-policy-international'],
    table: TABLE,
    shortDescription: 'Passport expiration date is required for international trips',
    conditions: 'international=true',
    applyToImportSets: true,
    applyToSOAP: true,
    rules: {
        passport_expiration: { $id: Now.ID['travel-request-data-policy-passport'], mandatory: true },
    },
})

// D5: tour-related purposes (Tour Leg, Festival) need a tour name and show date (V2a; Principle IV).
export const tourFieldsRequired = DataPolicy({
    $id: Now.ID['travel-request-data-policy-tour'],
    table: TABLE,
    shortDescription: 'Tour name and show date are required for tour-related purposes',
    conditions: 'purpose=tour_leg^ORpurpose=festival',
    applyToImportSets: true,
    applyToSOAP: true,
    rules: {
        tour_name: { $id: Now.ID['travel-request-data-policy-tour-name'], mandatory: true },
        show_date: { $id: Now.ID['travel-request-data-policy-show-date'], mandatory: true },
    },
})
