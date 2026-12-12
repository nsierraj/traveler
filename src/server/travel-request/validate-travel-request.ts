import { gs, GlideRecord } from '@servicenow/glide'

const TOUR_PURPOSES = ['tour_leg', 'festival']

// "Validate travel request" (before insert/update, after clearing): the required-when rules (V2a, V3, V4a)
// and the cross-field checks a data policy can't express (V1, V2b, V3b, V4b) in data-model.md. The first failing rule aborts the save with its
// message (FR-014). Messages never include personal data.
//
// Dates are compared as stored: the platform keeps date columns as ISO yyyy-MM-dd strings, so string
// order is calendar order, with no time of day or time zone involved (research.md R5).
export function validateTravelRequest(current: GlideRecord<'x_2344505_traveler_request'>) {
    const departure = current.getValue('departure_date') ?? ''
    const returning = current.getValue('return_date') ?? ''
    const international = current.getValue('international')
    const isInternational = international === '1' || international === 'true'
    const isTour = TOUR_PURPOSES.includes(current.getValue('purpose') ?? '')

    // Required-when rules (V2a, V3, V4a). Data policies enforce these for forms, REST and imports, but they
    // don't fire for scripted inserts (confirmed by the first ATF run), so they're repeated here so the
    // rules hold however the data arrives (spec SC-002).
    if (isTour && (!current.getValue('tour_name') || !current.getValue('show_date'))) {
        refuse(current, 'Tour name and show date are required for tour-related purposes.')
        return
    }
    const transportation = current.getValue('transportation')
    if (transportation === 'flight' && !current.getValue('flight_class')) {
        refuse(current, 'Flight class is required for flights.')
        return
    }
    if (transportation === 'car_rental' && !current.getValue('rental_car_size')) {
        refuse(current, 'Rental car size is required for car rentals.')
        return
    }
    if (transportation === 'personal_vehicle' && !current.getValue('mileage_estimate')) {
        refuse(current, 'Mileage estimate is required for personal vehicles.')
        return
    }
    if (isInternational && !current.getValue('passport_expiration')) {
        refuse(current, 'Passport expiration date is required for international trips.')
        return
    }

    // V1: return on or after departure.
    if (departure && returning && returning < departure) {
        refuse(current, 'Return date must be on or after the departure date.')
        return
    }

    // V2b: for tour-related purposes the show falls inside the trip (inclusive).
    const showDate = current.getValue('show_date') ?? ''
    if (isTour && showDate && departure && returning) {
        if (showDate < departure || showDate > returning) {
            refuse(current, 'Show date must fall between the departure and return dates.')
            return
        }
    }

    // V3b: mileage can't be negative. (The build doesn't write a column-level minimum.)
    const mileage = current.getValue('mileage_estimate') ?? ''
    if (mileage !== '' && Number(mileage) < 0) {
        refuse(current, "Mileage estimate can't be negative.")
        return
    }

    // V4b: an international passport must be valid through the return date.
    const passport = current.getValue('passport_expiration') ?? ''
    if (isInternational && passport && returning && passport < returning) {
        refuse(current, 'Passport must be valid through the return date.')
    }
}

function refuse(current: GlideRecord<'x_2344505_traveler_request'>, message: string) {
    gs.addErrorMessage(message)
    current.setAbortAction(true)
}
