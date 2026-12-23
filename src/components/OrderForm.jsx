const OrderForm = ({ values, uniqueCustomers, onChange, dateError }) => {
    return (
        <form>
            <label>
                Customer
                <select name="customer" value={values.customer} onChange={onChange}>
                    <option value="none">All customers</option>
                    {[...uniqueCustomers].map((customer) => (
                        <option key={customer} value={customer}>
                            {customer}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Start date
                <input
                    type="date"
                    name="startDate"
                    value={values.startDate}
                    max={values.endDate || undefined}
                    onChange={onChange}
                />
            </label>

            <label>
                End date
                <input
                    type="date"
                    name="endDate"
                    value={values.endDate}
                    min={values.startDate || undefined}
                    onChange={onChange}
                />
            </label>

            {dateError && <p role="alert">{dateError}</p>}
        </form>
    )
}

export default OrderForm