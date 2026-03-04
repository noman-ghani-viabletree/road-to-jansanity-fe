import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const usePredictionStore = create(
  persist((set) => ({
    user: {
      fullName: '',
      email: '',
      phone: '',
      verified: false,
    },
    userImage: null,
    pdf: null,
    selectedConference: 1,
    selectedTeams: [],
    selectedWinner: {team_id: null},
    
    setUser: (newUser) => set({ user: newUser }),
    setUserImage: (image) => set({ userImage: image }),
    setPDF: (pdf) => set({ pdf: pdf }),
    setVerified: (verified) => set((state) => ({
      user: {
        ...state.user,
        verified
      }
    })),
    removeAllSelectedTeams: () => set({ selectedTeams: [] }),
    removeSelectedTeams: (teamId) => set((state) => ({
      selectedTeams: state.selectedTeams.filter((team) => team.team_id !== teamId)
    })),
    toggleTeamSelection: (team) => set((state) => {
      const isSelected = state.selectedTeams.some(
        (t) => t.team_id === team.team_id && t.conference_id === team.conference_id
      );
  
      if (isSelected) {
        return {
          selectedTeams: state.selectedTeams.filter(
            (t) => t.team_id !== team.team_id || t.conference_id !== team.conference_id
          ),
        };
      } else {
        if (team.conference_id !== 6) {
          return {
            selectedTeams: [
              ...state.selectedTeams.filter((t) => t.conference_id !== team.conference_id),
              team,
            ],
          };
        } else {
          return {
            selectedTeams: [...state.selectedTeams, team],
          };
        }
      }
    }),
    setSelectedWinner: (winner) => set({ selectedWinner: winner }),
    setSelectedConference: (conference) => set({ selectedConference: conference }),
    // Function to reset all states to their initial values
    resetAllStates: () => {
      set((state) => ({
        pdf: null,
        selectedConference: 1,
        selectedTeams: [],
        selectedWinner: { team_id: null },
      }));
    },
  }),{
    name: 'userPrediction',
  }
));