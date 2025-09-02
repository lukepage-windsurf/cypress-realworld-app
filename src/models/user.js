/**
 * @enum {string}
 */
export const DefaultPrivacyLevel = {
  public: "public",
  private: "private",
  contacts: "contacts",
};

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} uuid
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} username
 * @property {string} password
 * @property {string} email
 * @property {string} phoneNumber
 * @property {number} balance
 * @property {string} avatar
 * @property {DefaultPrivacyLevel} defaultPrivacyLevel
 * @property {Date} createdAt
 * @property {Date} modifiedAt
 */

/**
 * @typedef {Object} UserSettingsPayload
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} phoneNumber
 * @property {DefaultPrivacyLevel} defaultPrivacyLevel
 */

/**
 * @typedef {Object} SignInPayload
 * @property {string} username
 * @property {string} password
 * @property {boolean} [remember]
 */

/**
 * @typedef {Object} SignUpPayload
 * @property {string} username
 * @property {string} password
 * @property {string} firstName
 * @property {string} lastName
 */
