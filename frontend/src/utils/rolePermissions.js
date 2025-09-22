/**
 * Role-based permissions and access control utilities
 * Ensures proper healthcare role separation and compliance
 */

// Define healthcare roles and their capabilities
export const ROLES = {
  ADMIN: 'admin',
  DOCTOR: 'doctor', 
  NURSE: 'nurse'
}

// Define permissions for each role
export const PERMISSIONS = {
  // Admin permissions - Hospital operations and management
  MANAGE_STAFF: 'manage_staff',
  VIEW_BILLING: 'view_billing',
  MANAGE_INVENTORY: 'manage_inventory',
  VIEW_ANALYTICS: 'view_analytics',
  MANAGE_COMPLIANCE: 'manage_compliance',
  SYSTEM_ADMIN: 'system_admin',

  // Doctor permissions - Clinical decisions and treatment
  DIAGNOSE_PATIENTS: 'diagnose_patients',
  PRESCRIBE_MEDICATION: 'prescribe_medication',
  ORDER_TESTS: 'order_tests',
  VIEW_EHR: 'view_ehr',
  CREATE_TREATMENT_PLANS: 'create_treatment_plans',
  CLINICAL_NOTES: 'clinical_notes',

  // Nurse permissions - Patient care execution and monitoring
  RECORD_VITALS: 'record_vitals',
  ADMINISTER_MEDICATION: 'administer_medication',
  EXECUTE_TASKS: 'execute_tasks',
  PATIENT_MONITORING: 'patient_monitoring',
  SHIFT_HANDOVER: 'shift_handover',
  BEDSIDE_CARE: 'bedside_care'
}

// Role-permission mapping
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.MANAGE_STAFF,
    PERMISSIONS.VIEW_BILLING,
    PERMISSIONS.MANAGE_INVENTORY,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.MANAGE_COMPLIANCE,
    PERMISSIONS.SYSTEM_ADMIN
  ],
  
  [ROLES.DOCTOR]: [
    PERMISSIONS.DIAGNOSE_PATIENTS,
    PERMISSIONS.PRESCRIBE_MEDICATION,
    PERMISSIONS.ORDER_TESTS,
    PERMISSIONS.VIEW_EHR,
    PERMISSIONS.CREATE_TREATMENT_PLANS,
    PERMISSIONS.CLINICAL_NOTES
  ],
  
  [ROLES.NURSE]: [
    PERMISSIONS.RECORD_VITALS,
    PERMISSIONS.ADMINISTER_MEDICATION,
    PERMISSIONS.EXECUTE_TASKS,
    PERMISSIONS.PATIENT_MONITORING,
    PERMISSIONS.SHIFT_HANDOVER,
    PERMISSIONS.BEDSIDE_CARE
  ]
}

// Dashboard access mapping
export const DASHBOARD_ACCESS = {
  [ROLES.ADMIN]: '/admin-dashboard',
  [ROLES.DOCTOR]: '/doctor-dashboard',
  [ROLES.NURSE]: '/nurse-dashboard'
}

/**
 * Check if a user has a specific permission
 * @param {string} userRole - User's role
 * @param {string} permission - Permission to check
 * @returns {boolean} - Whether user has permission
 */
export function hasPermission(userRole, permission) {
  if (!userRole || !permission) return false
  
  const rolePermissions = ROLE_PERMISSIONS[userRole] || []
  return rolePermissions.includes(permission)
}

/**
 * Get all permissions for a role
 * @param {string} role - Role to get permissions for
 * @returns {string[]} - Array of permissions
 */
export function getRolePermissions(role) {
  return ROLE_PERMISSIONS[role] || []
}

/**
 * Check if user can access a specific dashboard
 * @param {string} userRole - User's role
 * @param {string} dashboardPath - Dashboard path to check
 * @returns {boolean} - Whether user can access dashboard
 */
export function canAccessDashboard(userRole, dashboardPath) {
  return DASHBOARD_ACCESS[userRole] === dashboardPath
}

/**
 * Get default dashboard for a role
 * @param {string} role - User's role
 * @returns {string} - Default dashboard path
 */
export function getDefaultDashboard(role) {
  return DASHBOARD_ACCESS[role] || '/dashboard'
}

/**
 * Validate healthcare role separation
 * Ensures doctors can't do nursing tasks, nurses can't prescribe, etc.
 */
export const ROLE_RESTRICTIONS = {
  [ROLES.DOCTOR]: {
    cannot: [
      PERMISSIONS.ADMINISTER_MEDICATION,
      PERMISSIONS.RECORD_VITALS,
      PERMISSIONS.EXECUTE_TASKS,
      PERMISSIONS.SHIFT_HANDOVER,
      PERMISSIONS.MANAGE_STAFF,
      PERMISSIONS.VIEW_BILLING
    ],
    description: 'Doctors focus on clinical decisions, not execution tasks'
  },
  
  [ROLES.NURSE]: {
    cannot: [
      PERMISSIONS.DIAGNOSE_PATIENTS,
      PERMISSIONS.PRESCRIBE_MEDICATION,
      PERMISSIONS.ORDER_TESTS,
      PERMISSIONS.MANAGE_STAFF,
      PERMISSIONS.VIEW_BILLING,
      PERMISSIONS.SYSTEM_ADMIN
    ],
    description: 'Nurses execute care plans but cannot diagnose or prescribe'
  },
  
  [ROLES.ADMIN]: {
    cannot: [
      PERMISSIONS.DIAGNOSE_PATIENTS,
      PERMISSIONS.PRESCRIBE_MEDICATION,
      PERMISSIONS.ADMINISTER_MEDICATION,
      PERMISSIONS.RECORD_VITALS,
      PERMISSIONS.BEDSIDE_CARE
    ],
    description: 'Admins manage operations but do not provide direct patient care'
  }
}

/**
 * Check if an action violates role restrictions
 * @param {string} userRole - User's role
 * @param {string} permission - Permission being checked
 * @returns {boolean} - Whether action is restricted
 */
export function isRestricted(userRole, permission) {
  const restrictions = ROLE_RESTRICTIONS[userRole]
  return restrictions ? restrictions.cannot.includes(permission) : false
}

/**
 * Get human-readable role description
 * @param {string} role - Role to describe
 * @returns {string} - Role description
 */
export function getRoleDescription(role) {
  const descriptions = {
    [ROLES.ADMIN]: 'Hospital Administrator - Manages operations, staff, and compliance',
    [ROLES.DOCTOR]: 'Medical Doctor - Diagnoses patients and creates treatment plans',
    [ROLES.NURSE]: 'Registered Nurse - Provides direct patient care and monitoring'
  }
  
  return descriptions[role] || 'Unknown role'
}

export default {
  ROLES,
  PERMISSIONS,
  ROLE_PERMISSIONS,
  DASHBOARD_ACCESS,
  hasPermission,
  getRolePermissions,
  canAccessDashboard,
  getDefaultDashboard,
  isRestricted,
  getRoleDescription
}
