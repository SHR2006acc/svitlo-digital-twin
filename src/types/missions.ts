export interface Mission {
  id: string
  missionGroupId?: string
  missionTypeId: string
  playbookId?: string
  incidentId?: string | null
  triggerAlertId?: string | null
  cityId: string
  cityName: string
  title: string
  description: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical' | string
  status: 'Draft' | 'Planned' | 'Approved' | 'Executing' | 'Completed' | 'Cancelled' | 'Failed' | string
  currentStage: string
  destinationAssetId?: string
  destinationAssetType?: string
  affectedInfrastructure?: string[]
  affectedPopulation?: number
  estimatedEnergyRecovery?: number
  estimatedEconomicBenefit?: number
  estimatedCost?: number
  riskScore?: number
  successProbability?: number
  createdAt: string
  updatedAt?: string
  startedAt?: string | null
  completedAt?: string | null
  [key: string]: unknown
}

export interface MissionGroup {
  id: string
  name?: string
  title?: string
  description: string
  incidentId?: string
  cityId?: string
  status: string
  priority: string
  missionIds: string[]
  createdAt?: string
  [key: string]: unknown
}

export interface MissionPlaybookStep {
  stepNumber?: number
  title?: string
  description?: string
  estimatedDurationMinutes?: number
  requiredRole?: string
  requiredEquipment?: string[]
  verificationRequired?: boolean
  [key: string]: unknown
}

export interface MissionPlaybook {
  id: string
  code?: string
  name?: string
  title?: string
  category?: string
  description: string
  estimatedDurationHours?: number
  estimatedDurationMinutes?: number
  requiredRoles?: string[]
  requiredResourceTypes?: string[]
  requiredResources?: string[]
  requiredPersonnel?: number
  requiredSkills?: string[]
  requiredEquipment?: string[]
  riskLevel?: string
  priority?: string
  steps: MissionPlaybookStep[] | string[]
  [key: string]: unknown
}

export interface MissionTimelineEvent {
  id: string
  missionId: string
  missionGroupId?: string
  incidentId?: string
  timestamp: string
  stage: string
  event?: string
  eventType?: string
  details?: string
  description?: string
  author?: string
  performedBy?: string
  actorType?: string
  actorId?: string
  resourceAssignmentId?: string | null
  status?: string
  progressPercentage?: number
  location?: string
  latitude?: number
  longitude?: number
  notes?: string | null
  [key: string]: unknown
}

export interface MissionType {
  id: string
  code?: string
  name?: string
  title?: string
  category?: string
  description: string
  defaultPriority?: string
  priority?: string
  defaultDurationMinutes?: number
  estimatedCost?: number
  requiredResources?: string[]
  requiredSkills?: string[]
  requiredPersonnel?: number
  icon?: string
  color?: string
  defaultAIConfidence?: number
  defaultRiskLevel?: string
  defaultRecoveryImpact?: string
  status?: string
  createdAt?: string
  updatedAt?: string
  [key: string]: unknown
}

export interface ResourceAssignment {
  id: string
  missionId: string
  missionGroupId?: string
  incidentId?: string
  resourceId: string
  resourceName?: string
  resourceType: string
  assignmentRole?: string
  assignmentPriority?: string
  assignmentStatus?: string
  assignedAt?: string
  dispatchTime?: string
  departureTime?: string
  arrivalTime?: string
  estimatedCompletion?: string
  completionTime?: string | null
  releasedAt?: string | null
  status?: string
  [key: string]: unknown
}
