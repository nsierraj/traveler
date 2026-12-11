import { GlideRecord } from '@servicenow/glide'

const TOUR_PURPOSES = ['tour_leg', 'festival']

// "Clear inapplicable fields" (before insert/update, runs before validation). Blanks values that don't
// apply to the chosen Transportation, International trip and Purpose, so stale data can't linger and
// validation always sees clean values (FR-013; data-model.md "Clearing").
export function clearInapplicableFields(current: GlideRecord<'x_2344505_traveler_request'>) {
    const transportation = current.getValue('transportation')
    if (transportation !== 'flight') current.setValue('flight_class', '')
    if (transportation !== 'car_rental') current.setValue('rental_car_size', '')
    if (transportation !== 'personal_vehicle') current.setValue('mileage_estimate', '')

    if (current.getValue('international') !== '1' && current.getValue('international') !== 'true') {
        current.setValue('passport_expiration', '')
        current.setValue('visa_required', false)
    }

    if (!TOUR_PURPOSES.includes(current.getValue('purpose') ?? '')) {
        current.setValue('tour_name', '')
        current.setValue('show_date', '')
    }
}
