export const FACILITY = {
  id: "LT_F1",
  name: "Valley View",
  tenant: "LT",
  timezone: "America/Los_Angeles",
};

export const LAST_REFRESHED = "2025-07-05T13:45:00-07:00";

export const ORDER_TRENDS = [
  { date: "2025-06-29", label: "Jun 29", orders: 257 },
  { date: "2025-06-30", label: "Jun 30", orders: 300 },
  { date: "2025-07-01", label: "Jul 1", orders: 285 },
  { date: "2025-07-02", label: "Jul 2", orders: 527 },
  { date: "2025-07-03", label: "Jul 3", orders: 371 },
  { date: "2025-07-04", label: "Jul 4", orders: 309 },
  { date: "2025-07-05", label: "Jul 5", orders: 296 },
];

export const TODAY_ORDERS = {
  total: 296,
  shipped: 296,
  cancelled: 0,
  shortShipped: 0,
  shipMethods: { SP: 296 },
  topCustomers: [
    { id: "ORG-658391", orders: 164 },
    { id: "ORG-368834", orders: 106 },
    { id: "ORG-629731", orders: 13 },
    { id: "ORG-625900", orders: 9 },
    { id: "ORG-663868", orders: 2 },
    { id: "ORG-43765", orders: 1 },
    { id: "ORG-625904", orders: 1 },
  ],
  topCarriers: [
    { id: "ORG-34654", orders: 274 },
    { id: "ORG-34653", orders: 12 },
    { id: "ORG-34824", orders: 9 },
    { id: "ORG-4233", orders: 1 },
  ],
};

export const ACTIVE_ORDERS = {
  total: 152,
  byStatus: {
    PICKING: 12,
    PACKED: 97,
    LOADING: 6,
    LOADED: 37,
  },
};

export const TASK_SUMMARY = {
  receiveTask: { inProgress: 34, new: 22 },
  pickTask: { inProgress: 176, new: 503 },
  packTask: { inProgress: 371, new: 7 },
  loadTask: { inProgress: 41, new: 14 },
  putAwayTask: { inProgress: 873, new: 339 },
  replenishmentTask: { inProgress: 84, new: 409 },
  putBackTask: { inProgress: 41, new: 12 },
  movementTask: { inProgress: 1934, new: 241 },
  generalTask: { inProgress: 0, new: 5 },
  internalTransferOut: { inProgress: 0, new: 5 },
  internalTransferReceive: { inProgress: 0, new: 1 },
  returnTask: { inProgress: 4, new: 5 },
  cycleCountTask: { inProgress: 5, new: 0 },
};

export const RECENT_ORDERS_2DAY = {
  total: 605,
  shipped: 600,
  cancelled: 3,
  shortShipped: 2,
  slaDelay: 1,
  orderType: "DS",
};
