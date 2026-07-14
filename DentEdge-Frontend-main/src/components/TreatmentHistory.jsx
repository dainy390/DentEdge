import { useState, useEffect, useRef } from "react";
import {
  FileText,
  CalendarDays,
  StickyNote,
  CheckCircle2,
  PlusCircle,
  X,
  Trash2,
  Edit3,
  Paperclip,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { toast } from "react-toastify";
import { api } from "../config/axios";

const servicesSubmenu = [
  "Dental Implants",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Crowns & Dentures",
  "Smile Makeover",
  "Kids Dentistry",
  "Braces & Aligners",
  "Gum Treatment",
  "Others",
];

const TreatmentHistory = () => {
  // ─── State ────────────────────────────────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [historyRecords, setHistoryRecords] = useState([]);
  const [validationErrors, setValidationErrors] = useState({});
  const [treatment, setTreatment] = useState({
    lastDentalVisit: "",
    previousTreatment: "",
    dentalNotes: "",
    document: null,
  });

  // Holds the raw File object — uploaded on submit, not on file select
  const pendingFileRef = useRef(null);

  const today = new Date().toISOString().split("T")[0];
  const MAX_RECORDS = 5;

  // ─── Fetch on mount ───────────────────────────────────────────────────────
  useEffect(() => {
  console.log(
    "HISTORY STATE UPDATED:",
    JSON.stringify(historyRecords, null, 2)
  );
}, [historyRecords]);
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // Interceptor unwraps response.data, so response IS the array directly
        const response = await api.get("/patients/treatment-history");
        console.log(
          "TREATMENT HISTORY RESPONSE:",
          JSON.stringify(response, null, 2),
        );

        const records = Array.isArray(response) ? response : [];

        console.log("RECORDS TO STATE:", JSON.stringify(records, null, 2));

        setHistoryRecords(records);
      } catch (error) {
        console.error(
          "Failed to fetch treatment history:",
          error.response?.data || error.message,
        );
        toast.error("Failed to load treatment history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  // ─── Form field change ────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTreatment((prev) => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ─── Quick-select treatment tag ───────────────────────────────────────────
  const handleServiceSelect = (service) => {
    setTreatment((prev) => ({ ...prev, previousTreatment: service }));
    if (validationErrors.previousTreatment) {
      setValidationErrors((prev) => ({ ...prev, previousTreatment: "" }));
    }
  };

  // ─── File select (preview only — no upload yet) ───────────────────────────
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setValidationErrors((prev) => ({
        ...prev,
        document: "Only PDF files are allowed.",
      }));
      toast.error("Invalid file format. Please upload a PDF.");
      e.target.value = "";
      pendingFileRef.current = null;
      return;
    }

    setValidationErrors((prev) => ({ ...prev, document: "" }));
    pendingFileRef.current = file;

    // Preview file name only — url stays null until Cloudinary responds
    setTreatment((prev) => ({
      ...prev,
      document: { name: file.name, url: null },
    }));
  };

  // ─── Validation ───────────────────────────────────────────────────────────
  const validateForm = () => {
    const errors = {};
    if (!treatment.lastDentalVisit)
      errors.lastDentalVisit = "Last dental visit date is required.";
    if (!treatment.previousTreatment)
      errors.previousTreatment = "Please choose or enter a previous treatment.";
    if (!treatment.dentalNotes.trim())
      errors.dentalNotes = "Dental performance notes are required.";
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ─── Submit: upload → build payload → save array ──────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSaving(true);
    const isEditMode = editId !== null;
    let resolvedDocument = treatment.document; // null | existing {name, url} | pending {name, url:null}

    // Step 1 — upload new file to Cloudinary if one was selected
    if (pendingFileRef.current) {
      setUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", pendingFileRef.current);
        console.log("pendingFileRef", pendingFileRef.current);

        for (const pair of formData.entries()) {
          console.log(pair[0], pair[1]);
        } // api.upload lets axios auto-set Content-Type + boundary from FormData
        const uploadResponse = await api.upload(
          "/patients/treatment-history/upload",
          formData,
        );

        // Interceptor already unwraps — uploadResponse IS { name, url }
        resolvedDocument = uploadResponse;
        console.log("[handleSubmit] Upload success:", resolvedDocument);
      } catch (uploadError) {
        console.error(
          "[handleSubmit] Upload failed:",
          uploadError.response?.data || uploadError.message,
        );
        toast.error("Document upload failed. Please try again.");
        setSaving(false);
        setUploading(false);
        return; // never save with a broken document
      } finally {
        setUploading(false);
        pendingFileRef.current = null;
      }
    }

    // Step 2 — build record payload with real Cloudinary URL (or null)
    const itemPayload = {
      id: isEditMode ? editId : crypto.randomUUID(),
      lastDentalVisit: treatment.lastDentalVisit,
      previousTreatment: treatment.previousTreatment,
      dentalNotes: treatment.dentalNotes,
      document: resolvedDocument?.url ? resolvedDocument : null,
      createdAt: isEditMode
        ? historyRecords.find((r) => r.id === editId)?.createdAt ||
          new Date().toISOString()
        : new Date().toISOString(),
    };

    // Step 3 — merge into full array and POST the whole thing
    const updatedRecords = isEditMode
      ? historyRecords.map((item) => (item.id === editId ? itemPayload : item))
      : [...historyRecords, itemPayload];

    const promise = api.post("/patients/treatment-history", {
      historyRecords: updatedRecords,
    });

    toast.promise(promise, {
      pending: isEditMode
        ? "Updating record..."
        : "Saving treatment history...",
      success: isEditMode
        ? "Record updated successfully"
        : "Treatment history added",
      error: "Failed to save record",
    });

    try {
      await promise;
      setHistoryRecords(updatedRecords);
      resetFormContext();
    } catch (error) {
      console.error("Save failed:", error.response?.data || error.message);
    } finally {
      setSaving(false);
    }
  };

  // ─── Delete ───────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    const updatedRecords = historyRecords.filter((record) => record.id !== id);
    const promise = api.post("/patients/treatment-history", {
      historyRecords: updatedRecords,
    });

    toast.promise(promise, {
      pending: "Removing entry...",
      success: "History record deleted",
      error: "Could not remove history record",
    });

    try {
      await promise;
      setHistoryRecords(updatedRecords);
      setDeleteConfirmId(null);
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);
    }
  };

  // ─── Start edit ───────────────────────────────────────────────────────────
  const startEdit = (record) => {
    setEditId(record.id);
    setTreatment({
      lastDentalVisit: record.lastDentalVisit
        ? new Date(record.lastDentalVisit).toISOString().split("T")[0]
        : "",
      previousTreatment: record.previousTreatment || "",
      dentalNotes: record.dentalNotes || "",
      document: record.document || null,
    });
    pendingFileRef.current = null;
    setValidationErrors({});
    setShowForm(true);
  };

  // ─── Reset form ───────────────────────────────────────────────────────────
  const resetFormContext = () => {
    setTreatment({
      lastDentalVisit: "",
      previousTreatment: "",
      dentalNotes: "",
      document: null,
    });
    setValidationErrors({});
    setEditId(null);
    setShowForm(false);
    pendingFileRef.current = null;
  };

  // ─── Date formatter ───────────────────────────────────────────────────────
  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // ─── Sorted display list (newest visit first) ─────────────────────────────
  const sortedRecords = [...historyRecords].sort(
    (a, b) => new Date(b.lastDentalVisit) - new Date(a.lastDentalVisit),
  );
  return (
    <Card className="shadow-md">
      <CardContent className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-semibold text-lg flex items-center gap-2 text-gray-800">
              <FileText size={20} className="text-primary" />
              Previous Dental Treatment History
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Record history limits ({historyRecords.length} / {MAX_RECORDS}{" "}
              entries added)
            </p>
          </div>

          {historyRecords.length < MAX_RECORDS ? (
            <button
              onClick={() => {
                if (showForm) resetFormContext();
                else setShowForm(true);
              }}
              className="flex items-center gap-1.5 bg-primary hover:bg-opacity-90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors w-full sm:w-auto justify-center"
            >
              {showForm ? (
                <>
                  <X size={15} /> Cancel
                </>
              ) : (
                <>
                  <PlusCircle size={15} /> Add History
                </>
              )}
            </button>
          ) : (
            <span className="text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-md flex items-center gap-1">
              <AlertCircle size={14} /> Maximum of 5 previous treatment
              histories allowed.
            </span>
          )}
        </div>

        <hr className="border-gray-100" />

        {loading ? (
          <p className="text-sm text-gray-400 animate-pulse py-4">
            Loading patient documentation registry...
          </p>
        ) : showForm ? (
          <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-slate-50/50 p-4 rounded-xl border border-gray-100"
          >
            <h3 className="text-sm font-semibold text-gray-700">
              {editId
                ? "⚙️ Edit History Entry Mode"
                : "New Treatment History Details Entry"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-1 text-gray-700">
                  Last Dental Visit <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="lastDentalVisit"
                  value={treatment.lastDentalVisit}
                  onChange={handleChange}
                  max={today}
                  className={`w-full border ${validationErrors.lastDentalVisit ? "border-red-400" : "border-gray-200"} rounded-md p-2 text-sm bg-white`}
                />
                {validationErrors.lastDentalVisit && (
                  <p className="text-xs text-red-500 mt-1">
                    {validationErrors.lastDentalVisit}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium block mb-1 text-gray-700">
                  Previous Treatment <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="previousTreatment"
                  placeholder="Select standard below or type a custom procedure"
                  value={treatment.previousTreatment}
                  onChange={handleChange}
                  className={`w-full border ${validationErrors.previousTreatment ? "border-red-400" : "border-gray-200"} rounded-md p-2 text-sm bg-white`}
                />
                {validationErrors.previousTreatment && (
                  <p className="text-xs text-red-500 mt-1">
                    {validationErrors.previousTreatment}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block mb-2">
                Quick Select Standard Procedure Options
              </label>
              <div className="flex flex-wrap gap-1.5">
                {servicesSubmenu.map((service) => {
                  const selected = treatment.previousTreatment === service;
                  return (
                    <button
                      type="button"
                      key={service}
                      onClick={() => handleServiceSelect(service)}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors ${selected ? "bg-primary text-white border-primary" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-1 text-gray-700">
                Dental Performance Notes <span className="text-red-500">*</span>
              </label>
              <textarea
                name="dentalNotes"
                rows="3"
                value={treatment.dentalNotes}
                onChange={handleChange}
                placeholder="Detail diagnosis reports, history sensations or historical dental developments..."
                className={`w-full border ${validationErrors.dentalNotes ? "border-red-400" : "border-gray-200"} rounded-md p-2 text-sm resize-none bg-white`}
              />
              {validationErrors.dentalNotes && (
                <p className="text-xs text-red-500 mt-1">
                  {validationErrors.dentalNotes}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium block mb-1 text-gray-700">
                Supporting Document{" "}
                <span className="text-gray-400 font-normal">
                  (Optional PDF format only)
                </span>
              </label>
              <div className="flex items-center gap-3 bg-white p-3 border border-gray-200 rounded-md">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  id="pdf-upload"
                  className="hidden"
                />
                <label
                  htmlFor="pdf-upload"
                  className="cursor-pointer bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded text-xs px-3 py-1.5 font-medium transition-colors inline-flex items-center gap-1.5 text-gray-700"
                >
                  <Paperclip size={14} />
                  {/* FIX: show "uploading" state during Cloudinary upload */}
                  {uploading
                    ? "Uploading..."
                    : treatment.document
                      ? "Replace PDF"
                      : "Choose PDF File"}
                </label>
                <div className="truncate text-xs text-gray-500">
                  {treatment.document ? (
                    <span className="text-primary font-medium flex items-center gap-1">
                      📄 {treatment.document.name}
                      {/* Show pending indicator if URL not yet resolved */}
                      {!treatment.document.url && (
                        <span className="text-amber-500 text-[10px]">
                          (pending upload)
                        </span>
                      )}
                    </span>
                  ) : (
                    "No diagnostic file report attached"
                  )}
                </div>
              </div>
              {validationErrors.document && (
                <p className="text-xs text-red-500 mt-1">
                  {validationErrors.document}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                disabled={saving || uploading}
                className="bg-primary hover:bg-opacity-90 text-white px-5 py-2 rounded-md text-sm font-medium disabled:opacity-60 transition-colors"
              >
                {uploading
                  ? "Uploading document..."
                  : saving
                    ? "Saving changes..."
                    : editId
                      ? "Update History Record"
                      : "Save History Record"}
              </button>
              <button
                type="button"
                onClick={resetFormContext}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : sortedRecords.length > 0 ? (
          <div className="space-y-4">
            {sortedRecords.map((record) => (
              <div
                key={record.id}
                className="p-5 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow relative group"
              >
                <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => startEdit(record)}
                    className="p-1.5 text-gray-500 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 rounded-md transition-colors"
                    title="Edit Record"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(record.id)}
                    className="p-1.5 text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 rounded-md transition-colors"
                    title="Delete Record"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                {deleteConfirmId === record.id && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-xl p-5 flex flex-col justify-center items-center text-center z-10 animate-fadeIn">
                    <p className="text-sm font-medium text-gray-800">
                      Are you sure you want to completely erase this treatment
                      profile history record?
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs px-4 py-1.5 rounded font-medium transition-colors"
                      >
                        Yes, Delete Entry
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs px-3 py-1.5 rounded font-medium transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2.5 md:border-r md:border-gray-50 md:pr-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-primary/10 rounded-md text-primary">
                        <CalendarDays size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Visit Timeline Date
                        </p>
                        <p className="text-xs font-semibold text-gray-700 mt-0.5">
                          {formatDate(record.lastDentalVisit)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-50 rounded-md text-blue-600">
                        <CheckCircle2 size={14} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                          Procedure Assigned
                        </p>
                        <span className="inline-block mt-0.5 px-2.5 py-0.5 bg-gray-100 text-gray-800 text-[11px] rounded-full font-medium">
                          {record.previousTreatment}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-3 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1">
                        <StickyNote size={10} /> Case Context Summary Notes
                      </p>
                      <p className="text-xs text-gray-600 mt-1 whitespace-pre-line leading-relaxed">
                        {record.dentalNotes}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-2 border-t border-dashed border-gray-100 text-[11px] text-gray-400">
                      <div>
                        {record.document?.url ? (
                          <a
                            href={record.document.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:underline inline-flex items-center gap-1 font-medium"
                          >
                            📎 Reference file: {record.document.name}
                          </a>
                        ) : (
                          <span className="text-gray-300 italic">
                            No historical document records attached
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] italic">
                        Added: {new Date(record.createdAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-gray-200">
            <FileText size={40} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-500 font-semibold">
              No previous treatment history added yet.
            </p>
            <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto">
              Please click "Add History" to store up to 5 individual historical
              clinical reports before starting current operations.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TreatmentHistory;
