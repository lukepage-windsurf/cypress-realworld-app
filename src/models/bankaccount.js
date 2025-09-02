/**
 * @enum {string}
 */
export const BankAccountType = {
  checking: "checking",
  savings: "savings",
};

/**
 * @typedef {Object} BankAccount
 * @property {string} id
 * @property {string} uuid
 * @property {string} userId
 * @property {string} bankName
 * @property {string} accountNumber
 * @property {string} routingNumber
 * @property {BankAccountType} type
 * @property {boolean} isDeleted
 * @property {Date} createdAt
 * @property {Date} modifiedAt
 */

/**
 * @typedef {Object} BankAccountPayload
 * @property {string} userId
 * @property {string} bankName
 * @property {string} accountNumber
 * @property {string} routingNumber
 */
