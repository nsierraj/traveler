import { CatalogUiPolicy } from '@servicenow/sdk/core'
import { requestTourTravel } from './request-tour-travel.now'

// Catalog UI policies C1 to C5 (data-model.md "Catalog UI policies"), mirroring the request form's UI policies. Each
// controls only its own variables and reverses when its condition is false, so no two policies touch the same
// variable. They are a convenience only: the same rules are enforced on the server by the table's business rules,
// whatever the catalog shows. Conditions and actions reference the item's typed variables directly (`item.variables.name`); the SDK resolves
// them to IDs, and a local alias for `variables` breaks that resolution.
// C1: Flight -> Flight class
export const flightClassPolicy = CatalogUiPolicy({
    $id: Now.ID['rtt-ui-policy-flight'],
    shortDescription: 'Show and require Flight class for flights',
    catalogItem: requestTourTravel,
    catalogCondition: `${requestTourTravel.variables.transportation}=flight^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ variableName: requestTourTravel.variables.flight_class, visible: true, mandatory: true }],
})

// C2: Car Rental -> Rental car size
export const rentalCarSizePolicy = CatalogUiPolicy({
    $id: Now.ID['rtt-ui-policy-car-rental'],
    shortDescription: 'Show and require Rental car size for car rentals',
    catalogItem: requestTourTravel,
    catalogCondition: `${requestTourTravel.variables.transportation}=car_rental^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ variableName: requestTourTravel.variables.rental_car_size, visible: true, mandatory: true }],
})

// C3: Personal Vehicle -> Mileage estimate
export const mileagePolicy = CatalogUiPolicy({
    $id: Now.ID['rtt-ui-policy-personal-vehicle'],
    shortDescription: 'Show and require Mileage estimate for personal vehicles',
    catalogItem: requestTourTravel,
    catalogCondition: `${requestTourTravel.variables.transportation}=personal_vehicle^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ variableName: requestTourTravel.variables.mileage_estimate, visible: true, mandatory: true }],
})

// C4: International trip -> Passport expiration date (required) and Visa required (optional).
// Visa required sets no `mandatory` on purpose: with reverseIfFalse, `mandatory: false` is reversed to "mandatory" when the
// trip is not international, which made the hidden checkbox block every domestic order.
export const internationalPolicy = CatalogUiPolicy({
    $id: Now.ID['rtt-ui-policy-international'],
    shortDescription: 'Show passport and visa variables for international trips',
    catalogItem: requestTourTravel,
    catalogCondition: `${requestTourTravel.variables.international}=true^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { variableName: requestTourTravel.variables.passport_expiration, visible: true, mandatory: true },
        { variableName: requestTourTravel.variables.visa_required, visible: true },
    ],
})

// C5: Tour Leg or Festival -> Tour name and Show date (tour-related, constitution Principle IV)
export const tourFieldsPolicy = CatalogUiPolicy({
    $id: Now.ID['rtt-ui-policy-tour'],
    shortDescription: 'Show and require tour name and show date for tour-related purposes',
    catalogItem: requestTourTravel,
    catalogCondition: `${requestTourTravel.variables.purpose}=tour_leg^OR${requestTourTravel.variables.purpose}=festival^EQ`,
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { variableName: requestTourTravel.variables.tour_name, visible: true, mandatory: true },
        { variableName: requestTourTravel.variables.show_date, visible: true, mandatory: true },
    ],
})
