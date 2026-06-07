const workOrders = [
  {
    id: "WO-1048",
    title: "Boiler room condensate pump alarm",
    status: "New",
    priority: "Critical",
    location: "Central Plant",
    assetType: "Mechanical",
    dueTime: "Today 09:30",
    owner: "M. Alvarez",
    downtimeRisk: "High",
    summary: "Pump B is faulting every restart cycle and heat service to the east clinic wing is unstable.",
    searchableText: "condensate pump boiler alarm heat outage east clinic wing float switch portable heat standing water",
    safetyNotes: "Lockout required before opening the pump cabinet. Standing water is reported near panel CP-2.",
    nextAction: "Verify pump isolation, check float switch, and stage portable heat if restart fails."
  },
  {
    id: "WO-1051",
    title: "Sterile storage humidity above limit",
    status: "In Progress",
    priority: "High",
    location: "Level 2 Clinical",
    assetType: "HVAC",
    dueTime: "Today 11:00",
    owner: "J. Morgan",
    downtimeRisk: "High",
    summary: "Room 2C-118 has held 68 percent relative humidity since the morning rounds reading.",
    searchableText: "sterile storage humidity high clinical carts vav damper reheat valve controls trend",
    safetyNotes: "Coordinate entry with clinical lead. Avoid opening ceiling tiles over wrapped supply carts.",
    nextAction: "Check VAV damper response and confirm reheat valve position with controls trend."
  },
  {
    id: "WO-1053",
    title: "Loading dock roll-up door stuck open",
    status: "New",
    priority: "Critical",
    location: "Service Yard",
    assetType: "Access",
    dueTime: "Today 10:15",
    owner: "S. Patel",
    downtimeRisk: "Medium",
    summary: "North dock door stopped at full open position after a delivery truck cleared the bay.",
    searchableText: "loading dock roll up door stuck open chain hoist photo eye spring tension deliveries security",
    safetyNotes: "Cones are in place. Keep staff clear of the door path until spring tension is inspected.",
    nextAction: "Inspect chain hoist and photo-eye, then decide whether vendor service is required."
  },
  {
    id: "WO-1056",
    title: "Kitchen walk-in freezer temperature drift",
    status: "Scheduled",
    priority: "High",
    location: "Food Service",
    assetType: "Refrigeration",
    dueTime: "Today 13:00",
    owner: "N. Brooks",
    downtimeRisk: "High",
    summary: "Freezer FZ-3 is trending from -4 F to 18 F and the compressor is short cycling.",
    searchableText: "kitchen walk in freezer temperature drift compressor short cycling condenser coil defrost food stock",
    safetyNotes: "Use insulated gloves. Food service has moved high-value stock to the backup freezer.",
    nextAction: "Clean condenser coil, verify defrost timer, and document product temperature on arrival."
  },
  {
    id: "WO-1060",
    title: "Conference center restroom leak",
    status: "Waiting",
    priority: "Medium",
    location: "Conference Center",
    assetType: "Plumbing",
    dueTime: "Today 15:30",
    owner: "R. Chen",
    downtimeRisk: "Low",
    summary: "Slow leak under sink 3 has returned after yesterday's gasket replacement.",
    searchableText: "conference center restroom leak sink gasket replacement supply stop wet floor parts room",
    safetyNotes: "Wet floor signs are posted. Check for water migration into the adjacent storage closet.",
    nextAction: "Waiting on replacement supply stop from parts room before completing repair."
  },
  {
    id: "WO-1062",
    title: "Parking deck stairwell light outage",
    status: "New",
    priority: "Medium",
    location: "Parking Deck",
    assetType: "Electrical",
    dueTime: "Tomorrow 08:00",
    owner: "A. Singh",
    downtimeRisk: "Medium",
    summary: "Three fixtures are dark between levels P2 and P3 in stairwell B.",
    searchableText: "parking deck stairwell light outage fixtures lamps emergency battery public access",
    safetyNotes: "Use two-person ladder handling on the stair landing. Maintain public access path.",
    nextAction: "Replace lamps and test emergency battery pack before closing the ticket."
  },
  {
    id: "WO-1065",
    title: "Elevator 4 cab fan rattling",
    status: "Waiting",
    priority: "Low",
    location: "West Tower",
    assetType: "Vertical Transport",
    dueTime: "Friday 14:00",
    owner: "Vendor - Kone",
    downtimeRisk: "Low",
    summary: "Occupants report a loud vibration from the cab fan during evening traffic.",
    searchableText: "elevator cab fan rattling vibration vendor pm visit escorted access west tower",
    safetyNotes: "No entrapment or ride-quality issue reported. Vendor access must be escorted.",
    nextAction: "Hold for vendor PM visit and ask security to provide access window."
  },
  {
    id: "WO-1068",
    title: "Lab eyewash inspection tag missing",
    status: "Scheduled",
    priority: "Low",
    location: "Research Lab",
    assetType: "Life Safety",
    dueTime: "Thursday 10:00",
    owner: "D. Nguyen",
    downtimeRisk: "Low",
    summary: "Weekly inspection tag is missing from eyewash EW-17, though station appears unobstructed.",
    searchableText: "lab eyewash inspection tag missing flush station safety log research lab",
    safetyNotes: "Wear eye protection when flushing and confirm drain hose is secure.",
    nextAction: "Flush station, replace inspection tag, and update the lab safety log."
  }
];

const priorityRank = { Critical: 1, High: 2, Medium: 3, Low: 4 };
const downtimeRank = { High: 1, Medium: 2, Low: 3 };
let selectedId = null;

const elements = {
  search: document.querySelector("#searchInput"),
  status: document.querySelector("#statusFilter"),
  priority: document.querySelector("#priorityFilter"),
  location: document.querySelector("#locationFilter"),
  asset: document.querySelector("#assetFilter"),
  reset: document.querySelector("#resetFilters"),
  emptyReset: document.querySelector("#emptyReset"),
  list: document.querySelector("#workOrderList"),
  empty: document.querySelector("#emptyState"),
  resultStatus: document.querySelector("#resultStatus"),
  visibleCount: document.querySelector("#visibleCount"),
  criticalCount: document.querySelector("#criticalCount"),
  downtimeCount: document.querySelector("#downtimeCount"),
  waitingCount: document.querySelector("#waitingCount"),
  detailPlaceholder: document.querySelector("#detailPlaceholder"),
  detailContent: document.querySelector("#detailContent")
};

const detailFields = {
  id: document.querySelector("#detailId"),
  title: document.querySelector("#detailTitle"),
  priority: document.querySelector("#detailPriority"),
  status: document.querySelector("#detailStatus"),
  location: document.querySelector("#detailLocation"),
  asset: document.querySelector("#detailAsset"),
  due: document.querySelector("#detailDue"),
  owner: document.querySelector("#detailOwner"),
  downtime: document.querySelector("#detailDowntime"),
  safety: document.querySelector("#detailSafety"),
  action: document.querySelector("#detailAction")
};

function searchableOrder(order) {
  return [
    order.id,
    order.title,
    order.status,
    order.priority,
    order.location,
    order.assetType,
    order.dueTime,
    order.owner,
    order.downtimeRisk,
    order.summary,
    order.searchableText,
    order.safetyNotes,
    order.nextAction
  ].join(" ").toLowerCase();
}

function urgencySort(a, b) {
  return (
    priorityRank[a.priority] - priorityRank[b.priority] ||
    dueSortValue(a.dueTime) - dueSortValue(b.dueTime) ||
    downtimeRank[a.downtimeRisk] - downtimeRank[b.downtimeRisk] ||
    a.id.localeCompare(b.id)
  );
}

function dueSortValue(value) {
  const [dayLabel, timeLabel = "23:59"] = value.split(" ");
  const dayRank = {
    Today: 0,
    Tomorrow: 1,
    Wednesday: 2,
    Thursday: 3,
    Friday: 4,
    Saturday: 5,
    Sunday: 6,
    Monday: 7,
    Tuesday: 8
  };
  const [hours = "23", minutes = "59"] = timeLabel.split(":");

  return ((dayRank[dayLabel] ?? 30) * 1440) + (Number(hours) * 60) + Number(minutes);
}

function fillFilter(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function uniqueValues(key) {
  return [...new Set(workOrders.map((order) => order[key]))].sort();
}

function getFilteredOrders() {
  const term = elements.search.value.trim().toLowerCase();
  return workOrders
    .filter((order) => !elements.status.value || order.status === elements.status.value)
    .filter((order) => !elements.priority.value || order.priority === elements.priority.value)
    .filter((order) => !elements.location.value || order.location === elements.location.value)
    .filter((order) => !elements.asset.value || order.assetType === elements.asset.value)
    .filter((order) => !term || searchableOrder(order).includes(term))
    .sort(urgencySort);
}

function renderCounts(orders) {
  elements.visibleCount.textContent = orders.length;
  elements.criticalCount.textContent = orders.filter((order) => order.priority === "Critical").length;
  elements.downtimeCount.textContent = orders.filter((order) => order.downtimeRisk === "High").length;
  elements.waitingCount.textContent = orders.filter((order) => order.status === "Waiting").length;
  elements.resultStatus.textContent = `${orders.length} ${orders.length === 1 ? "ticket" : "tickets"} shown`;
}

function priorityClass(priority) {
  return `priority-${priority.toLowerCase()}`;
}

function renderList(orders) {
  elements.list.innerHTML = "";
  elements.empty.hidden = orders.length > 0;

  orders.forEach((order) => {
    const item = document.createElement("article");
    item.setAttribute("role", "listitem");

    const card = document.createElement("button");
    card.type = "button";
    card.className = `work-card ${priorityClass(order.priority)}`;
    card.setAttribute("aria-pressed", String(order.id === selectedId));
    card.setAttribute("aria-label", `${order.id}, ${order.priority} priority, ${order.title}`);
    card.dataset.id = order.id;
    card.innerHTML = `
      <div class="card-topline">
        <span class="ticket-id">${order.id}</span>
        <span class="status-pill">${order.status}</span>
      </div>
      <h3 class="card-title">${order.title}</h3>
      <p class="card-description">${order.summary}</p>
      <div class="card-meta">
        <span>${order.priority}</span>
        <span>${order.location}</span>
        <span>${order.assetType}</span>
        <span>Due ${order.dueTime}</span>
      </div>
    `;
    card.addEventListener("click", () => selectOrder(order.id));
    item.append(card);
    elements.list.append(item);
  });
}

function renderDetail(order) {
  if (!order) {
    elements.detailPlaceholder.hidden = false;
    elements.detailContent.hidden = true;
    return;
  }

  elements.detailPlaceholder.hidden = true;
  elements.detailContent.hidden = false;
  detailFields.id.textContent = order.id;
  detailFields.title.textContent = order.title;
  detailFields.priority.textContent = order.priority;
  detailFields.priority.className = `priority-pill ${priorityClass(order.priority)}`;
  detailFields.status.textContent = order.status;
  detailFields.location.textContent = order.location;
  detailFields.asset.textContent = order.assetType;
  detailFields.due.textContent = order.dueTime;
  detailFields.owner.textContent = order.owner;
  detailFields.downtime.textContent = order.downtimeRisk;
  detailFields.safety.textContent = order.safetyNotes;
  detailFields.action.textContent = order.nextAction;
}

function selectOrder(id) {
  selectedId = id;
  const orders = getFilteredOrders();
  renderList(orders);
  renderDetail(workOrders.find((order) => order.id === id));
}

function renderBoard() {
  const orders = getFilteredOrders();
  if (!orders.some((order) => order.id === selectedId)) {
    selectedId = orders[0]?.id ?? null;
  }
  renderCounts(orders);
  renderList(orders);
  renderDetail(workOrders.find((order) => order.id === selectedId));
}

function resetFilters() {
  elements.search.value = "";
  elements.status.value = "";
  elements.priority.value = "";
  elements.location.value = "";
  elements.asset.value = "";
  selectedId = null;
  renderBoard();
  elements.search.focus();
}

function init() {
  fillFilter(elements.status, uniqueValues("status"));
  fillFilter(elements.priority, ["Critical", "High", "Medium", "Low"]);
  fillFilter(elements.location, uniqueValues("location"));
  fillFilter(elements.asset, uniqueValues("assetType"));

  [elements.search, elements.status, elements.priority, elements.location, elements.asset].forEach((control) => {
    control.addEventListener("input", renderBoard);
    control.addEventListener("change", renderBoard);
  });

  elements.reset.addEventListener("click", resetFilters);
  elements.emptyReset.addEventListener("click", resetFilters);
  renderBoard();
}

init();
