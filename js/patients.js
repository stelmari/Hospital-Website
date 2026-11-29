const recordStore = window.PatientRecordStore.getInstance("serinio-patient-records");
let patientRecords = recordStore.load();

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric" })
    .format(new Date(`${dateValue}T12:00:00`));
}

function getStatusLabel(status) {
  return status === "treated" ? "Treated" : status === "declined" ? "Not treated" : "Waiting";
}

function addCell(row, content, tagName) {
  const cell = document.createElement("td");
  if (tagName) {
    const element = document.createElement(tagName);
    element.textContent = content;
    cell.appendChild(element);
  } else {
    cell.textContent = content;
  }
  row.appendChild(cell);
  return cell;
}

function addAction(cell, label, action, recordId, className) {
  const button = document.createElement("button");
  button.className = `table-action ${className}`;
  button.dataset.action = action;
  button.dataset.id = recordId;
  button.textContent = label;
  cell.appendChild(button);
}

function createRecordRow(record, showDecision) {
  const row = document.createElement("tr");
  const patientCell = document.createElement("td");
  const name = document.createElement("strong");
  const initials = document.createElement("small");
  name.textContent = record.name;
  initials.textContent = `${record.name.trim().split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()} · Patient`;
  patientCell.append(name, initials);
  row.appendChild(patientCell);
  addCell(row, record.service);
  addCell(row, formatDate(record.date));
  addCell(row, record.phone);
  const actionsCell = document.createElement("td");

  if (showDecision) {
    addAction(actionsCell, "Mark treated", "treated", record.id, "treat-action");
    addAction(actionsCell, "Not treated", "declined", record.id, "decline-action");
    addAction(actionsCell, "Edit", "edit", record.id, "edit-action");
  } else {
    const badge = document.createElement("span");
    badge.className = `status-badge status-${record.status}`;
    badge.textContent = getStatusLabel(record.status);
    actionsCell.appendChild(badge);
  }
  addAction(actionsCell, "Delete", "delete", record.id, "delete-action");
  row.appendChild(actionsCell);
  return row;
}

function renderRecords() {
  const recordsBody = document.querySelector("#recordsBody");
  const treatedRecordsBody = document.querySelector("#treatedRecordsBody");
  const declinedRecordsBody = document.querySelector("#declinedRecordsBody");
  const waitingRecords = patientRecords.filter((record) => record.status === "waiting");
  const treatedRecords = patientRecords.filter((record) => record.status === "treated");
  const declinedRecords = patientRecords.filter((record) => record.status === "declined");

  recordsBody.replaceChildren(...waitingRecords.map((record) => createRecordRow(record, true)));
  treatedRecordsBody.replaceChildren(...treatedRecords.map((record) => createRecordRow(record, false)));
  declinedRecordsBody.replaceChildren(...declinedRecords.map((record) => createRecordRow(record, false)));
  document.querySelector("#recordCount").textContent = waitingRecords.length;
  document.querySelector("#emptyRecords").hidden = waitingRecords.length > 0;
  document.querySelector("#emptyTreatedRecords").hidden = treatedRecords.length > 0;
  document.querySelector("#emptyDeclinedRecords").hidden = declinedRecords.length > 0;
}

function handleRecordAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const recordId = button.dataset.id;
  const record = patientRecords.find((item) => item.id === recordId);
  if (button.dataset.action === "edit" && record) {
    window.location.href = `appointment.html?record=${encodeURIComponent(record.id)}`;
    return;
  }

  if ((button.dataset.action === "treated" || button.dataset.action === "declined") && record) {
    record.status = button.dataset.action;
    recordStore.save(patientRecords);
    renderRecords();
    document.querySelector("#dashboardMessage").textContent = record.status === "treated"
      ? `${record.name} moved to treated patients.`
      : `${record.name} marked as not treated.`;
    return;
  }

  if (button.dataset.action === "delete") {
    patientRecords = patientRecords.filter((item) => item.id !== recordId);
    recordStore.save(patientRecords);
    renderRecords();
    document.querySelector("#dashboardMessage").textContent = "Patient record deleted.";
  }
}

document.querySelector(".dashboard").addEventListener("click", handleRecordAction);
document.querySelector("#todayDate").textContent = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date());
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
renderRecords();
