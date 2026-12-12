import {
    CatalogItemRecordProducer,
    SingleLineTextVariable,
    MultiLineTextVariable,
    SelectBoxVariable,
    DateVariable,
    CheckboxVariable,
    ReferenceVariable,
} from '@servicenow/sdk/core'
import { tourTravelCategory, travelTopic } from './catalog-taxonomy.now'
import { travelerUsersCriteria } from './traveler-user-criteria.now'
import { prepareOrder } from '../../server/catalog/prepare-order'
import { submitCreatedRequest } from '../../server/catalog/submit-created-request'

// The out-of-box Service Catalog (sys_id from `now-sdk query sc_catalog`; see decisions.md).
const SERVICE_CATALOG = 'e0d08b13c3330100c8b837659bba8fb4'

// "Request Tour Travel": an Employee Center record producer that creates a Travel Request (spec User Story 2).
// One variable per form field, mapped to the table field (data-model.md "Catalog variables"). It does NOT map
// state, submitted_by or state_model: the table's insert rules set them, so a forged value can't reach the record.
// All 18 variables are here; the five catalog UI policies are in request-tour-travel-ui-policies.now.ts.
export const requestTourTravel = CatalogItemRecordProducer({
    $id: Now.ID['request-tour-travel'],
    name: 'Request Tour Travel',
    shortDescription: 'Request travel for a tour date, festival, promo appearance or recording session',
    description:
        'Submit a travel request for Glide Records Music tours and appearances. A tour coordinator reviews it.',
    table: 'x_2344505_traveler_request',
    catalogs: [SERVICE_CATALOG],
    categories: [tourTravelCategory],
    assignedTopics: [travelTopic],
    availableFor: [travelerUsersCriteria],
    state: 'published',
    redirectUrl: 'generatedRecord',
    script: prepareOrder,
    postInsertScript: submitCreatedRequest,
    variables: {
        title: SingleLineTextVariable({
            question: 'Title',
            mandatory: true,
            mapToField: true,
            field: 'title',
            order: 100,
        }),
        artist: SingleLineTextVariable({
            question: 'Artist/act',
            mandatory: true,
            mapToField: true,
            field: 'artist',
            order: 200,
        }),
        traveler: ReferenceVariable({
            question: 'Traveler',
            referenceTable: 'sys_user',
            mandatory: true,
            mapToField: true,
            field: 'traveler',
            defaultValue: 'javascript:gs.getUserID()',
            order: 300,
        }),
        purpose: SelectBoxVariable({
            question: 'Purpose',
            mapToField: true,
            field: 'purpose',
            choices: {
                tour_leg: { label: 'Tour Leg', sequence: 100 },
                festival: { label: 'Festival', sequence: 200 },
                promo: { label: 'Promo Appearance', sequence: 300 },
                recording: { label: 'Recording Session', sequence: 400 },
                other: { label: 'Other', sequence: 500 },
            },
            order: 400,
        }),
        destination_city: SingleLineTextVariable({
            question: 'Destination city',
            mapToField: true,
            field: 'destination_city',
            order: 500,
        }),
        departure_date: DateVariable({
            question: 'Departure date',
            mandatory: true,
            mapToField: true,
            field: 'departure_date',
            order: 600,
        }),
        return_date: DateVariable({
            question: 'Return date',
            mandatory: true,
            mapToField: true,
            field: 'return_date',
            order: 700,
        }),
        transportation: SelectBoxVariable({
            question: 'Transportation',
            mandatory: true,
            mapToField: true,
            field: 'transportation',
            choices: {
                flight: { label: 'Flight', sequence: 100 },
                car_rental: { label: 'Car Rental', sequence: 200 },
                personal_vehicle: { label: 'Personal Vehicle', sequence: 300 },
            },
            order: 800,
        }),
        rental_car_size: SelectBoxVariable({
            question: 'Rental car size',
            mapToField: true,
            field: 'rental_car_size',
            choices: {
                compact: { label: 'Compact', sequence: 100 },
                mid_size: { label: 'Mid-size', sequence: 200 },
                full_size: { label: 'Full-size', sequence: 300 },
                suv: { label: 'SUV', sequence: 400 },
            },
            order: 900,
        }),
        international: CheckboxVariable({
            question: 'International trip',
            mapToField: true,
            field: 'international',
            order: 1000,
        }),
        business_justification: MultiLineTextVariable({
            question: 'Business justification',
            mandatory: true,
            mapToField: true,
            field: 'business_justification',
            order: 1100,
        }),
        tour_name: SingleLineTextVariable({
            question: 'Tour name',
            mapToField: true,
            field: 'tour_name',
            order: 450,
        }),
        show_date: DateVariable({
            question: 'Show date',
            mapToField: true,
            field: 'show_date',
            order: 460,
        }),
        flight_class: SelectBoxVariable({
            question: 'Flight class',
            mapToField: true,
            field: 'flight_class',
            choices: {
                economy: { label: 'Economy', sequence: 100 },
                premium_economy: { label: 'Premium Economy', sequence: 200 },
                business: { label: 'Business', sequence: 300 },
            },
            order: 850,
        }),
        mileage_estimate: SingleLineTextVariable({
            question: 'Mileage estimate',
            mapToField: true,
            field: 'mileage_estimate',
            order: 950,
        }),
        passport_expiration: DateVariable({
            question: 'Passport expiration date',
            mapToField: true,
            field: 'passport_expiration',
            order: 1010,
        }),
        visa_required: CheckboxVariable({
            question: 'Visa required',
            mapToField: true,
            field: 'visa_required',
            order: 1020,
        }),
        // Plain amount; converted into the currency column by prepareOrder (verification register V6).
        estimated_cost: SingleLineTextVariable({
            question: 'Estimated total cost (optional)',
            order: 1200,
        }),
    },
})
