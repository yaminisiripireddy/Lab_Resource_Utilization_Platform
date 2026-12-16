import React, { useEffect, useState } from "react";
import calibrationService from "../../services/calibrationService";

const DueSoonCalibrations = () => {
    const [records, setRecords] = useState([]);
    const [days, setDays] = useState(30);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRecords();
    }, []);

    const loadRecords = async () => {
        try {
            const response = await calibrationService.getDueSoonCalibrations(days);
            setRecords(response.data);
        } catch (error) {
            console.error(error);
            alert("Unable to load due calibrations.");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        setLoading(true);

        try {
            const response = await calibrationService.getDueSoonCalibrations(days);
            setRecords(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex justify-center items-center">
                <h2 className="text-slate-900 text-xl">Loading...</h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white text-slate-900 px-8 py-8">

            <div className="flex justify-between items-center mb-8">

                <div>
                    <h1 className="text-3xl font-bold">
                        Due Soon Calibrations
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Equipment requiring calibration soon
                    </p>
                </div>

                <div className="flex gap-3">

                    <input
                        type="number"
                        min="1"
                        value={days}
                        onChange={(e) => setDays(e.target.value)}
                        className="bg-white border border-slate-200 rounded-lg px-4 py-2 w-28"
                    />

                    <button
                        onClick={handleSearch}
                        className="bg-purple-600 hover:bg-purple-700 px-5 rounded-lg text-white"
                    >
                        Search
                    </button>

                </div>

            </div>

            <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>
                            <th className="p-4 text-left">Equipment</th>
                            <th className="p-4 text-left">Calibration Date</th>
                            <th className="p-4 text-left">Next Due Date</th>
                            <th className="p-4 text-left">Technician</th>
                            <th className="p-4 text-left">Result</th>
                        </tr>

                    </thead>

                    <tbody>

                        {records.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center py-10 text-slate-500"
                                >
                                    No due calibrations found.
                                </td>
                            </tr>

                        ) : (

                            records.map((item) => (

                                <tr
                                    key={item.id}
                                    className="border-t border-slate-200 hover:bg-slate-100"
                                >

                                    <td className="p-4">{item.equipmentName}</td>

                                    <td className="p-4">{item.calibrationDate}</td>

                                    <td className="p-4">
                                        {item.nextDueDate}
                                        <span className="ml-2 text-yellow-500 text-xs font-semibold">
                                            ({Math.ceil((new Date(item.nextDueDate) - new Date().setHours(0,0,0,0)) / (1000 * 60 * 60 * 24))} days left)
                                        </span>
                                    </td>

                                    <td className="p-4">{item.technicianName}</td>

                                    <td className="p-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                item.result === "PASS"
                                                    ? "bg-green-500/20 text-green-700"
                                                    : "bg-red-500/20 text-red-600"
                                            }`}
                                        >
                                            {item.result}
                                        </span>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default DueSoonCalibrations;