/**
 * @enum {string}
 */
export const NotificationType = {
  payment: "payment",
  like: "like",
  comment: "comment",
};

/**
 * @enum {string}
 */
export const NotificationsType = NotificationType;

/**
 * @enum {string}
 */
export const PaymentNotificationStatus = {
  requested: "requested",
  received: "received",
  incomplete: "incomplete",
};

/**
 * @typedef {Object} Notification
 * @property {string} id
 * @property {string} uuid
 * @property {string} userId
 * @property {string} transactionId
 * @property {NotificationType} type
 * @property {string} message
 * @property {boolean} isRead
 * @property {Date} createdAt
 * @property {Date} modifiedAt
 */

/**
 * @typedef {Object} NotificationPayload
 * @property {string} type
 * @property {string} transactionId
 * @property {string} message
 */
