/**
 * FraudShield API & Domain Data Contracts (JSDoc typedefs)
 * Mirrors Section 10 of the Master Specification for both mock and live adapters.
 */

/** @typedef {'url' | 'message' | 'job'} ScanType */
/** @typedef {'genuine' | 'needs_verification' | 'suspicious' | 'fraudulent'} VerdictType */
/** @typedef {'low' | 'medium' | 'high'} RiskLevel */
/** @typedef {'sms' | 'whatsapp' | 'email' | 'other'} MessageSource */

/**
 * @typedef {Object} UrlScanRequest
 * @property {string} url
 */

/**
 * @typedef {Object} MessageScanRequest
 * @property {string} text
 * @property {MessageSource} source
 */

/**
 * @typedef {Object} JobRedFlags
 * @property {boolean} askedToPay
 * @property {boolean} noInterview
 * @property {boolean} chatOnly
 * @property {boolean} personalEmail
 * @property {boolean} earlyDocuments
 */

/**
 * @typedef {Object} JobScanRequest
 * @property {string} company
 * @property {string} role
 * @property {string} description
 * @property {string} location
 * @property {string} salary
 * @property {string | null} applicationUrl
 * @property {string | null} recruiterContact
 * @property {JobRedFlags} redFlags
 */

/**
 * @typedef {Object} AutoScanRequest
 * @property {string} input
 * @property {ScanType | null} typeHint
 */

/**
 * @typedef {Object} ChannelScores
 * @property {number | null} text
 * @property {number | null} url
 * @property {number | null} rules
 */

/**
 * @typedef {Object} IndicatorItem
 * @property {string} id
 * @property {'rule' | 'model'} source
 * @property {RiskLevel} severity
 * @property {string} title
 * @property {string} evidence
 * @property {number | null} contribution
 */

/**
 * @typedef {Object} TokenAttribution
 * @property {string} token
 * @property {number} contribution
 * @property {number} start
 * @property {number} end
 */

/**
 * @typedef {Object} ScanResponse
 * @property {string} id
 * @property {ScanType} type
 * @property {string} createdAt
 * @property {VerdictType} verdict
 * @property {number} riskScore
 * @property {RiskLevel} riskLevel
 * @property {number | null} confidence
 * @property {boolean} calibrated
 * @property {string} modelVersion
 * @property {number} latencyMs
 * @property {ChannelScores} channelScores
 * @property {IndicatorItem[]} indicators
 * @property {TokenAttribution[]} tokenAttributions
 * @property {string[]} unverified
 * @property {string[]} recommendations
 * @property {string[]} limitations
 * @property {string} inputPreview
 * @property {boolean} demo
 */

/**
 * @template T
 * @typedef {Object} PagedResponse
 * @property {T[]} items
 * @property {number} page
 * @property {number} size
 * @property {number} totalItems
 * @property {number} totalPages
 */

/**
 * @typedef {Object} ApiError
 * @property {string} code
 * @property {string} message
 * @property {Record<string, unknown>} details
 * @property {string} requestId
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {'user' | 'admin'} role
 */

export {};
