/**
 * @enum {string}
 */
export const BankTransferType = {
  deposit: "deposit",
  withdrawal: "withdrawal",
};

/**
 * @typedef {Object} BankTransfer
 * @property {string} id
 * @property {string} uuid
 * @property {string} userId
 * @property {string} source
 * @property {number} amount
 * @property {string} description
 * @property {BankTransferType} type
 * @property {Date} createdAt
 * @property {Date} modifiedAt
 */

/**
 * @typedef {Object} BankTransferPayload
 * @property {string} source
 * @property {number} amount
 * @property {string} description
 * @property {BankTransferType} type
 */
