import { Record } from '@servicenow/sdk/core'
import { querystringUser, rollbacksUser, majorOutageUser } from './demo-users.now'

// Five more fictitious demo requests so every state is populated for the coordinator dashboard (feature 002, spec
// User Story 4): Submitted (2), Approved (2, departing about 90 days from install) and Rejected (1). With feature
// 001's seven (all Draft) every state has requests. Built like those: business rules don't run when package records
// install, so each sets submitted_by, state_model AND state itself, and is valid under every rule by construction
// (data-model.md). Dates are fixed, so the "departing within 90 days" entries age; they are illustrative.
// Estimated total cost is left empty (the currency column's stored format isn't covered by the SDK docs).

export const demoStateDenver = Record({
    $id: Now.ID['demo-state-request-denver'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Denver tour leg',
        state: 'submitted',
        artist: 'Querystring',
        traveler: querystringUser,
        submitted_by: querystringUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'tour_leg',
        tour_name: 'Mountain West Run',
        show_date: '2027-02-05',
        destination_city: 'Denver',
        departure_date: '2027-02-04',
        return_date: '2027-02-07',
        transportation: 'flight',
        flight_class: 'economy',
        international: false,
        visa_required: false,
        business_justification: 'Two Denver shows on the Mountain West run',
    },
})

export const demoStatePortland = Record({
    $id: Now.ID['demo-state-request-portland'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Portland festival',
        state: 'submitted',
        artist: 'The Rollbacks',
        traveler: rollbacksUser,
        submitted_by: rollbacksUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'festival',
        tour_name: 'Pacific Northwest Fest',
        show_date: '2027-02-20',
        destination_city: 'Portland',
        departure_date: '2027-02-18',
        return_date: '2027-02-22',
        transportation: 'personal_vehicle',
        mileage_estimate: 650,
        international: false,
        visa_required: false,
        business_justification: 'Festival weekend, driving the van up the coast',
    },
})

export const demoStateMiami = Record({
    $id: Now.ID['demo-state-request-miami'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Miami tour leg',
        state: 'approved',
        artist: 'Major Outage',
        traveler: majorOutageUser,
        submitted_by: majorOutageUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'tour_leg',
        tour_name: 'Winter Heat Tour',
        show_date: '2027-01-23',
        destination_city: 'Miami',
        departure_date: '2027-01-21',
        return_date: '2027-01-25',
        transportation: 'car_rental',
        rental_car_size: 'compact',
        international: false,
        visa_required: false,
        business_justification: 'Miami show and a radio session',
    },
})

export const demoStateBoston = Record({
    $id: Now.ID['demo-state-request-boston'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Boston promo appearance',
        state: 'approved',
        artist: 'Querystring',
        traveler: querystringUser,
        submitted_by: querystringUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'promo',
        destination_city: 'Boston',
        departure_date: '2027-02-09',
        return_date: '2027-02-10',
        transportation: 'flight',
        flight_class: 'economy',
        international: false,
        visa_required: false,
        business_justification: 'Morning radio and a record-store signing',
    },
})

export const demoStateAtlanta = Record({
    $id: Now.ID['demo-state-request-atlanta'],
    $meta: { installMethod: 'demo' },
    table: 'x_2344505_traveler_request',
    data: {
        title: 'Atlanta recording session',
        state: 'rejected',
        artist: 'The Rollbacks',
        traveler: rollbacksUser,
        submitted_by: rollbacksUser,
        state_model: Now.ref('sttrm_model', 'travel-request-lifecycle'),
        purpose: 'recording',
        destination_city: 'Atlanta',
        departure_date: '2027-03-02',
        return_date: '2027-03-05',
        transportation: 'car_rental',
        rental_car_size: 'mid_size',
        international: false,
        visa_required: false,
        business_justification: 'Studio time in Atlanta',
    },
})
