export default function DaysPlanner({
    daysRequested,
    setDaysRequested,
}) {

    return (

        <div>

            <label>Leave Days Required</label>

            <input
                type="number"
                min={1}
                value={daysRequested}
                onChange={(e)=>setDaysRequested(e.target.value)}
            />

        </div>

    );

}