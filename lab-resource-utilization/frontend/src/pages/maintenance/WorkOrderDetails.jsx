import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import calibrationService from "../../services/calibrationService";
import {
  getRequestById,
  updateStatus as updateMaintenanceStatus
} from "../../services/maintenanceService";
const WorkOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [calibrationRecord, setCalibrationRecord] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { user } = useContext(AuthContext);

  const isTechnician = user?.role === "LAB_TECHNICIAN";

  // Lock body scroll for this page
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  
  // Fetch work order
  useEffect(() => {
    let cancelled = false;

    const fetchWorkOrder = async () => {
      try {
        const response = await getRequestById(id);
        const data = response.data;

        if (cancelled) return;

        setRequest(data);

        if (data.status === "Completed") {
          try {
            const calRes = await calibrationService.getAllCalibrations();

            if (cancelled) return;

            const found = calRes.data.find(c =>
              c.certificateNumber?.includes(`CERT-REQ-${id}-`)
            );

            if (found) {
              setCalibrationRecord(found);
            }
          } catch (err) {
            console.error("Calibration fetch failed:", err);
          }
        }
      } catch (err) {
        console.error("Maintenance details fetch failed:", err);
      }
    };

    fetchWorkOrder();

    return () => {
      cancelled = true;
    };
  }, [id]);


  
  // Update status
  const updateStatus = async (status) => {
    if (status === "Completed") {
      const generatedCert = `CERT-REQ-${request.id}-${Math.floor(1000 + Math.random() * 9000)}`;

      navigate("/calibrations/add", {
        state: {
          prefilledEquipment: request.equipment,
          prefilledCertificateNumber: generatedCert,
          prefilledTechnician: request.technician,
          maintenanceRequestId: request.id
        }
      });

      return;
    }

    try {
      const res = await updateMaintenanceStatus(id, status);
      setRequest(res.data);
    } catch (err) {
      console.error("Maintenance status update failed:", err);
    }
  };


  if (!request) {
    return <div className="text-slate-900 p-6">Loading...</div>;
  }

  const isPending    = request.status === "Pending";
  const isInProgress = request.status === "In Progress";
  const isCompleted  = request.status === "Completed";

  const statusColor =
    isPending    ? "text-yellow-700" :
    isInProgress ? "text-blue-600"   :
    isCompleted  ? "text-green-700"  : "text-slate-500";

  return (
    <div className="page-no-scroll flex justify-center items-center px-4 text-slate-900">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Work Order Details</h2>
          <button
            onClick={() => navigate("/maintenance")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 border border-slate-200 hover:bg-slate-100 transition text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-md space-y-6">

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-500 mb-1">Equipment</p>
              <p className="text-lg font-medium">{request.equipment}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Status</p>
              <p className={`font-medium ${statusColor}`}>{request.status}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Priority</p>
              <p className="font-medium text-slate-900">{request.priority}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Quantity</p>
              <p className="font-medium text-slate-900">{request.quantity}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Technician</p>
              <p className="text-slate-600">{request.technician || "Not Assigned"}</p>
            </div>

            <div>
              <p className="text-sm text-slate-500 mb-1">Request ID</p>
              <p className="text-slate-500 text-sm">{request.id}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-500 mb-1">Description</p>
            <p className="text-slate-600 break-words bg-slate-100 p-3 rounded-lg border border-slate-300">
              {request.description}
            </p>
          </div>

          {isTechnician && !isCompleted && (
            <div className="pt-4 flex flex-col gap-3">
              {/* Start Work — only active when Pending */}
              <button
                onClick={() => updateStatus("In Progress")}
                disabled={!isPending}
                className={`w-full py-3 rounded-lg font-medium transition-all ${
                  isPending
                    ? "bg-yellow-500 hover:bg-yellow-600 cursor-pointer text-white"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed opacity-50"
                }`}
              >
                Start Work
              </button>

              {/* Complete Work — only active when In Progress */}
              <button
                onClick={() => updateStatus("Completed")}
                disabled={!isInProgress}
                className={`w-full py-3 rounded-lg font-medium transition-all ${
                  isInProgress
                    ? "bg-green-600 hover:bg-green-700 cursor-pointer text-white"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed opacity-50"
                }`}
              >
                Complete Work
              </button>
            </div>
          )}

          {isCompleted && (
            <div className="pt-4 flex flex-col gap-3">
              {calibrationRecord ? (
                <button
                  onClick={() => setShowModal(true)}
                  className="w-full py-3 rounded-lg font-medium transition-all bg-blue-600 hover:bg-blue-700 cursor-pointer text-white shadow-lg shadow-blue-500/20"
                >
                  View Calibration Record
                </button>
              ) : isTechnician ? (
                <button
                  onClick={() => updateStatus("Completed")}
                  className="w-full py-3 rounded-lg font-medium transition-all bg-purple-600 hover:bg-purple-700 cursor-pointer text-white shadow-lg shadow-purple-500/20"
                >
                  Add Missing Calibration Record
                </button>
              ) : null}
            </div>
          )}

        </div>
      </div>
      
      {/* Details Modal */}
      {showModal && calibrationRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-lg shadow-2xl relative">
            <h2 className="text-2xl font-bold mb-6 border-b border-slate-200 pb-4">Calibration Details</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Certificate Number</p>
                  <p className="font-mono text-purple-600">{calibrationRecord.certificateNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Equipment ID</p>
                  <p>{calibrationRecord.equipmentId}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Calibration Date</p>
                  <p>{calibrationRecord.calibrationDate}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Next Due Date</p>
                  <p>{calibrationRecord.nextDueDate || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Technician</p>
                  <p>{calibrationRecord.technicianName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Result</p>
                  <span className={`px-2 py-1 rounded-md text-xs font-semibold ${calibrationRecord.result === 'PASS' ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-600'}`}>
                    {calibrationRecord.result}
                  </span>
                </div>
              </div>
              
              <div className="pt-2">
                <p className="text-sm text-slate-500 mb-1">Remarks</p>
                <p className="bg-slate-100 p-3 rounded-lg text-sm border border-slate-200">
                  {calibrationRecord.remarks || "No remarks provided."}
                </p>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setShowModal(false)}
                className="bg-slate-200 hover:bg-slate-300 px-6 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default WorkOrderDetails;