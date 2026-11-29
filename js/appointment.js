const availableServices = ["Primary care", "Women's health", "Mental wellness", "Urgent care"];
const recordStore = window.PatientRecordStore.getInstance("serinio-patient-records");
const appointmentForm = document.querySelector("#appointmentForm");
const formMessage = document.querySelector("#formMessage");
const query = new URLSearchParams(window.location.search);

function resetForm() {
  appointmentForm.reset();
  document.querySelector("#recordId").value = "";
  document.querySelector("#formStep").textContent = "01";
  document.querySelector("#formTitle").textContent = "Add a patient";
  document.querySelector("#formSubtitle").textContent = "Create a patient record and schedule their visit.";
  document.querySelector("#submitButton").innerHTML = "Add patient <span>→</span>";
  document.querySelector("#cancelButton").hidden = true;
}

function editRecord(record) {
  document.querySelector("#recordId").value = record.id;
  document.querySelector("#fullName").value = record.name;
  document.querySelector("#visitType").value = record.service;
  document.querySelector("#visitDate").value = record.date;
  document.querySelector("#phone").value = record.phone;
  document.querySelector("#formStep").textContent = "02";
  document.querySelector("#formTitle").textContent = "Update patient";
  document.querySelector("#formSubtitle").textContent = "Change the record details and save your updates.";
  document.querySelector("#submitButton").innerHTML = "Save changes <span>→</span>";
  document.querySelector("#cancelButton").hidden = false;
}

function submitRecord(event) {
  event.preventDefault();
  const formData = new FormData(appointmentForm);
  const service = formData.get("visitType");
  const name = formData.get("fullName").trim();
  const date = formData.get("visitDate");
  const phone = formData.get("phone").trim();
  if (!name || !date || !phone || !availableServices.includes(service)) {
    formMessage.textContent = "Please complete all fields and choose a valid service.";
    return;
  }

  const records = recordStore.load();
  const recordId = formData.get("recordId");
  const existingRecord = records.find((record) => record.id === recordId);
  const record = window.PatientFactory.create({
    id: recordId,
    name,
    service,
    date,
    phone,
    status: existingRecord ? existingRecord.status : "waiting"
  });
  const updatedRecords = recordId
    ? records.map((item) => item.id === recordId ? record : item)
    : [...records, record];

  recordStore.save(updatedRecords);
  formMessage.textContent = recordId ? "Changes saved." : "Patient added to the records table.";
  resetForm();
}

appointmentForm.addEventListener("submit", submitRecord);
document.querySelector("#cancelButton").addEventListener("click", resetForm);

const requestedRecordId = query.get("record");
if (requestedRecordId) {
  const record = recordStore.load().find((item) => item.id === requestedRecordId);
  if (record) {
    editRecord(record);
  } else {
    formMessage.textContent = "That patient record could not be found.";
  }
} else {
  const requestedService = query.get("service");
  if (availableServices.includes(requestedService)) {
    document.querySelector("#visitType").value = requestedService;
  }
}

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
