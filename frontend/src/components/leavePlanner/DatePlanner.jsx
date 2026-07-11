export default function DatePlanner({
    startDate,
    endDate,
    setStartDate,
    setEndDate,
}) {
    return (
        <div className="space-y-4">

            <div>

                <label>Start Date</label>

                <input
                    type="date"
                    value={startDate}
                    onChange={(e)=>setStartDate(e.target.value)}
                />

            </div>

            <div>

                <label>End Date</label>

                <input
                    type="date"
                    value={endDate}
                    onChange={(e)=>setEndDate(e.target.value)}
                />

            </div>

        </div>
    );
}