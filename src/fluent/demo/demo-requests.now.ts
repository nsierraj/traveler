import { Record } from '@servicenow/sdk/core'
import { querystringUser, rollbacksUser, majorOutageUser } from './demo-users.now'

// Seven made-up demo requests (spec User Story 5). Business rules don't run when the app installs package
// records, so each record sets submitted_by, state and state_model itself and is valid by construction
// (data-model.md "Demo records"): dates in 2027, tour fields only for tour-related purposes, passport and
// visa details only for international trips, and no value the clearing rule would blank.
// Estimated total cost is left empty: the currency column's stored format isn't covered by the SDK docs.

export const demoRequestBerlin = Record({
    $id: Now.ID['demo-request-berlin'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Berlin Festival run',
        state: 'draft',
        artist: 'Querystring',
        traveler: querystringUser,
        submitted_by: querystringUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'festival',
        tour_name: 'Berlin Festival Run',
        show_date: '2027-06-19',
        destination_city: 'Berlin',
        departure_date: '2027-06-17',
        return_date: '2027-06-21',
        transportation: 'flight',
        flight_class: 'business',
        international: true,
        passport_expiration: '2031-01-01',
        visa_required: true,
        business_justification: 'Headline slot at the Berlin festival',
    },
})

export const demoRequestAustin = Record({
    $id: Now.ID['demo-request-austin'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Austin tour leg',
        state: 'draft',
        artist: 'The Rollbacks',
        traveler: rollbacksUser,
        submitted_by: rollbacksUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'tour_leg',
        tour_name: 'Southwest Run',
        show_date: '2027-04-10',
        destination_city: 'Austin',
        departure_date: '2027-04-08',
        return_date: '2027-04-11',
        transportation: 'personal_vehicle',
        mileage_estimate: 1200,
        international: false,
        visa_required: false,
        business_justification: 'Drive the van to the Austin show',
    },
})

export const demoRequestLondon = Record({
    $id: Now.ID['demo-request-london'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'London tour leg',
        state: 'draft',
        artist: 'Major Outage',
        traveler: majorOutageUser,
        submitted_by: majorOutageUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'tour_leg',
        tour_name: 'UK Spring Dates',
        show_date: '2027-05-15',
        destination_city: 'London',
        departure_date: '2027-05-13',
        return_date: '2027-05-17',
        transportation: 'car_rental',
        rental_car_size: 'full_size',
        international: true,
        passport_expiration: '2030-12-31',
        visa_required: true,
        business_justification: 'Two London shows with gear to carry',
    },
})

export const demoRequestNashville = Record({
    $id: Now.ID['demo-request-nashville'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Nashville tour leg',
        state: 'draft',
        artist: 'The Rollbacks',
        traveler: rollbacksUser,
        submitted_by: rollbacksUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'tour_leg',
        tour_name: 'Southwest Run',
        show_date: '2027-04-14',
        destination_city: 'Nashville',
        departure_date: '2027-04-12',
        return_date: '2027-04-15',
        transportation: 'car_rental',
        rental_car_size: 'mid_size',
        international: false,
        visa_required: false,
        business_justification: 'Nashville show and radio visit',
    },
})

export const demoRequestChicago = Record({
    $id: Now.ID['demo-request-chicago'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Chicago festival weekend',
        state: 'draft',
        artist: 'Querystring',
        traveler: querystringUser,
        submitted_by: querystringUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'festival',
        tour_name: 'Midwest Fest Weekend',
        show_date: '2027-07-24',
        destination_city: 'Chicago',
        departure_date: '2027-07-23',
        return_date: '2027-07-25',
        transportation: 'personal_vehicle',
        mileage_estimate: 300,
        international: false,
        visa_required: false,
        business_justification: 'Festival set, short drive from the studio',
    },
})

export const demoRequestLosAngeles = Record({
    $id: Now.ID['demo-request-los-angeles'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Los Angeles recording session',
        state: 'draft',
        artist: 'Major Outage',
        traveler: majorOutageUser,
        submitted_by: majorOutageUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'recording',
        destination_city: 'Los Angeles',
        departure_date: '2027-08-02',
        return_date: '2027-08-06',
        transportation: 'flight',
        flight_class: 'premium_economy',
        international: false,
        visa_required: false,
        business_justification: 'Album tracking at the Los Angeles studio',
    },
})

export const demoRequestSeattle = Record({
    $id: Now.ID['demo-request-seattle'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Seattle promo appearance',
        state: 'draft',
        artist: 'Querystring',
        traveler: querystringUser,
        submitted_by: querystringUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'promo',
        destination_city: 'Seattle',
        departure_date: '2027-09-14',
        return_date: '2027-09-15',
        transportation: 'flight',
        flight_class: 'economy',
        international: false,
        visa_required: false,
        business_justification: 'Radio and press day in Seattle',
    },
})
