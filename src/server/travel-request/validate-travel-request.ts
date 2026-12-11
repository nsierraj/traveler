import { gs, GlideRecord } from '@servicenow/glide'

const TOUR_PURPOSES = ['tour_leg', 'festival']

// "Validate travel request" (before insert/update, after clearing). Cross-field checks that a data
// policy can't express (data-model.md V1, V2b, V3b, V4b). The first failing rule aborts the save with its
// message (FR-014). Messages never include personal data.
//
// Dates are compared as stored: the platform keeps date columns as ISO yyyy-MM-dd strings, so string
// order is calendar order, with no time of day or time zone involved (research.md R5).
export function validateTravelRequest(current: GlideRecord<'x_2344505_traveler_request'>) {
    const departure = current.getValue('departure_date') ?? ''
    const returning = current.getValue('return_date') ?? ''

    // V1: return on or after departure.
    if (departure && returning && returning < departure) {
        refuse(current, 'Return date must be on or after the departure date.')
        return
    }

    // V2b: for tour-related purposes the show falls inside the trip (inclusive).
    const showDate = current.getValue('show_date') ?? ''
    if (TOUR_PURPOSES.includes(current.getValue('purpose') ?? '') && showDate && departure && returning) {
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
    const international = current.getValue('international')
    const passport = current.getValue('passport_expiration') ?? ''
    if ((international === '1' || international === 'true') && passport && returning && passport < returning) {
        refuse(current, 'Passport must be valid through the return date.')
    }
}

function refuse(current: GlideRecord<'x_2344505_traveler_request'>, message: string) {
    gs.addErrorMessage(message)
    current.setAbortAction(true)
}
