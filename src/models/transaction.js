import { DefaultPrivacyLevel } from "./user.js";

/**
 * @enum {string}
 */
export const TransactionStatus = {
  pending: "pending",
  incomplete: "incomplete",
  complete: "complete",
};

/**
 * @enum {string}
 */
export const TransactionRequestStatus = {
  pending: "pending",
  accepted: "accepted",
  rejected: "rejected",
};

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {string} uuid
 * @property {string} source - Empty if Payment or Request; Populated with BankAccount ID
 * @property {number} amount
 * @property {string} description
 * @property {DefaultPrivacyLevel} privacyLevel
 * @property {string} receiverId
 * @property {string} senderId
 * @property {number} [balanceAtCompletion]
 * @property {TransactionStatus} status
 * @property {TransactionRequestStatus|string} [requestStatus]
 * @property {Date|string} [requestResolvedAt]
 * @property {Date} createdAt
 * @property {Date} modifiedAt
 */

/**
 * @typedef {Object} FakeTransaction
 * @property {string} [id]
 * @property {string} [uuid]
 * @property {string} [source] - Empty if Payment or Request; Populated with BankAccount ID
 * @property {number} [amount]
 * @property {string} [description]
 * @property {DefaultPrivacyLevel} [privacyLevel]
 * @property {string} receiverId
 * @property {string} senderId
 * @property {number} [balanceAtCompletion]
 * @property {TransactionStatus} [status]
 * @property {TransactionRequestStatus|string} [requestStatus]
 * @property {Date|string} [requestResolvedAt]
 * @property {Date} [createdAt]
 * @property {Date} [modifiedAt]
 */

/**
 * @typedef {Transaction & Object} TransactionResponseItem
 * @property {Like[]} likes
 * @property {Comment[]} comments
 * @property {string} receiverName
 * @property {string} receiverAvatar
 * @property {string} senderName
 * @property {string} senderAvatar
 */

/**
 * @typedef {Object} TransactionScenario
 * @property {TransactionStatus} status
 * @property {TransactionRequestStatus|string} requestStatus
 */

/**
 * @typedef {Object} TransactionCreatePayload
 * @property {string} [senderId]
 * @property {string} [receiverId]
 * @property {string} [description]
 * @property {string} amount
 * @property {string} transactionType
 */

/**
 * @typedef {Object} TransactionUpdateActionPayload
 * @property {string} id
 * @property {TransactionRequestStatus} requestStatus
 */

/**
 * @typedef {Object} TransactionQueryPayload
 * @property {string} [dateRangeStart]
 * @property {string} [dateRangeEnd]
 * @property {number} [amountMin]
 * @property {number} [amountMax]
 * @property {TransactionStatus} [status]
 * @property {number} [limit]
 * @property {number} [page]
 */

/**
 * @typedef {Object} TransactionDateRangePayload
 * @property {string} [dateRangeStart]
 * @property {string} [dateRangeEnd]
 */

/**
 * @typedef {Object} TransactionAmountRangePayload
 * @property {number} [amountMin]
 * @property {number} [amountMax]
 */

/**
 * @typedef {Object} TransactionPaginationPayload
 * @property {number} [page]
 * @property {number} [limit]
 */

/**
 * @typedef {Object} TransactionClearFiltersPayload
 * @property {"date"|"amount"} filterType
 */

/**
 * @typedef {Object} TransactionPagination
 * @property {number} page
 * @property {number} limit
 * @property {boolean} hasNextPages
 * @property {number} totalPages
 */

/**
 * @typedef {[T, T]} Range
 * @template T
 */

/**
 * @typedef {Date|null} ValuePiece
 */

/**
 * @typedef {ValuePiece|Range<ValuePiece>} Value
 */
