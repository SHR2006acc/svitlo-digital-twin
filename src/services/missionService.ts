import missionGroupsData from '../../mock-data/05-missions/mission-groups.json'
import missionPlaybooksData from '../../mock-data/05-missions/mission-playbooks.json'
import missionTimelineData from '../../mock-data/05-missions/mission-timeline.json'
import missionTypesData from '../../mock-data/05-missions/mission-types.json'
import missionsData from '../../mock-data/05-missions/missions.json'
import resourceAssignmentsData from '../../mock-data/05-missions/resource-assignments.json'

import type {
  Mission,
  MissionGroup,
  MissionPlaybook,
  MissionTimelineEvent,
  MissionType,
  ResourceAssignment,
} from '@/types/missions'

export const missionService = {
  async getMissions(): Promise<Mission[]> {
    return missionsData as Mission[]
  },

  async getMissionById(id: string): Promise<Mission | undefined> {
    const list = await this.getMissions()
    return list.find((item) => item.id === id)
  },

  async getMissionGroups(): Promise<MissionGroup[]> {
    return missionGroupsData as MissionGroup[]
  },

  async getMissionPlaybooks(): Promise<MissionPlaybook[]> {
    return missionPlaybooksData as MissionPlaybook[]
  },

  async getMissionTimeline(): Promise<MissionTimelineEvent[]> {
    return missionTimelineData as MissionTimelineEvent[]
  },

  async getTimelineForMission(missionId: string): Promise<MissionTimelineEvent[]> {
    const timeline = await this.getMissionTimeline()
    return timeline.filter((item) => item.missionId === missionId)
  },

  async getMissionTypes(): Promise<MissionType[]> {
    return missionTypesData as MissionType[]
  },

  async getResourceAssignments(): Promise<ResourceAssignment[]> {
    return resourceAssignmentsData as ResourceAssignment[]
  },
}
