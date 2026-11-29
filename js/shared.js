window.PatientFactory = {
  create({ id = "", name, service, date, phone, status = "waiting" }) {
    return {
      id: id || crypto.randomUUID(),
      name,
      service,
      date,
      phone,
      status
    };
  }
};

window.PatientRecordStore = (() => {
  let instance;

  class PatientRecordStore {
    constructor(key) {
      this.storageKey = key;
    }

    load() {
      try {
        const savedRecords = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
        return Array.isArray(savedRecords)
          ? savedRecords.map((record) => ({ ...record, status: record.status || "waiting" }))
          : [];
      } catch (error) {
        console.error("Could not load patient records.", error);
        return [];
      }
    }

    save(records) {
      localStorage.setItem(this.storageKey, JSON.stringify(records));
    }
  }

  return {
    getInstance(key) {
      if (!instance) instance = new PatientRecordStore(key);
      return instance;
    }
  };
})();
