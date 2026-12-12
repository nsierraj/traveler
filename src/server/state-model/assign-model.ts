import { GlideRecord } from '@servicenow/glide'

// "Assign state model" (before insert). Always sets the link to this table's active state model,
// overwriting any supplied value (research.md R6; data-model.md Travel Request.state_model).
// The model is resolved at runtime by table name: Now.ID values can't be interpolated into scripts.
export function assignModel(current: GlideRecord<'x_2344505_traveler_request'>) {
    const model = new GlideRecord('sttrm_model')
    model.addQuery('table_name', current.getTableName())
    model.addActiveQuery()
    model.setLimit(1)
    model.query()
    if (model.next()) {
        current.setValue('state_model', model.getUniqueValue())
    }
}
