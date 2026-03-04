"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "../../styles/selectTeams.module.scss";
import { Images } from "../../themes";
import { InputField, PageButton } from "../../components";
import { useRouter } from "next/navigation";
import { fetcher } from "../../lib/api";
import { usePredictionStore } from "../../zustand/predictions";

export default function SelectTeams() {
  const router = useRouter();
  const [conferences, setConferences] = useState([]);
  const [teams, setTeams] = useState([]);
  const [disabledNext, setDisabledNext] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedConference = usePredictionStore((state) => state.selectedConference);
  const setSelectedConference = usePredictionStore((state) => state.setSelectedConference);

  const selectedTeams = usePredictionStore((state) => state.selectedTeams);
  const toggleTeamSelection = usePredictionStore((state) => state.toggleTeamSelection);
  const removeSelectedTeams = usePredictionStore((state) => state.removeSelectedTeams);
  const resetAllStates = usePredictionStore((state) => state.resetAllStates);

  useEffect(() => {
    fetchConferencesAndTeams();
  }, []);

  const fetchConferencesAndTeams = async () => {
    const responseConferences = await getConferences();
    setConferences(responseConferences.data);
    
    const responseTeams = await getTeamsByConference();
    setTeams(responseTeams.data);
    

    setSelectedConference(responseConferences.data[0].id);
    resetAllStates();
  };

  useEffect(() => {
    const isTeamSelectedForCurrentConference = selectedTeams.some(
      (team) => team.conference_id === selectedConference
    );
  
    if (selectedConference === conferences.length) {
      setDisabledNext(selectedTeams.length < 12);
    } else {
      setDisabledNext(!isTeamSelectedForCurrentConference);
    }
  }, [selectedTeams, selectedConference, conferences.length]);

  const getConferences = async () => {
    return await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/conferences`);
  };

  const getTeamsByConference = async (id) => {
    const response = await fetcher(`${process.env.NEXT_PUBLIC_STRAPI_URL}/teams?populate=*&pagination[pageSize]=${300}&pagination[page]=${1}`);
    return response;
  };

  const handleSubmit = () => {
    if (selectedConference < conferences.length) {
      setSelectedConference(selectedConference + 1);
    } else {
      router.push("/select-winner");
    }
  };

  const handleSelectTeam = (team) => {
    const isTeamSelected = selectedTeams.some(
      (t) => t.conference_id === selectedConference && t.team_id === team.id
    );

    if (isTeamSelected) {
      toggleTeamSelection({ conference_id: selectedConference, team_id: team.id, team_data: team.attributes });
    } else {
      const totalSelectedTeamsCount = selectedTeams.length;
      if (totalSelectedTeamsCount < 12) {
        toggleTeamSelection({ conference_id: selectedConference, team_id: team.id, team_data: team.attributes });
      }
    }
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleRemoveTeam = (id) => {
    console.log(id);
    removeSelectedTeams(id);
  };

  const filteredTeams = teams.filter((team) => {
    const teamName = team.attributes.name.toLowerCase();
    return teamName.includes(searchQuery.toLowerCase());
  });

  return (
    <div className={`${styles.selectTeamScreen} w-100`}>
      <div className={`${styles.contentWrapper}`}>
        <div className={`w-100 text-center`}>
          <h1>Select Teams</h1>
          <p className={`${styles.subTitle}`}>
          Pick Five Conference Champions for pics 1-5&quot; and &quot;Pick 7 other teams that you think will have the best record and be selected to compete in the 12 team playoff
          </p>
        </div>
        <div className={`d-flex ${styles.selectedTeamsWrapper}`}>
          {selectedTeams.map((res, idx) => {
            return (
              <div
                key={idx}
                className={`${styles.selectedTeam}`}
              >
                <div className={`${styles.selectedTeamImgWrap}`}>
                  <Image src={res.team_data.logo.data ? res.team_data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"} alt={res.team_data.name} className={`${styles.selectedTeamImg}`} width={50} height={50}/>
                  <Image src={Images.Remove} alt="Remove" className={`${styles.removeImg}`} onClick={() => handleRemoveTeam(res.team_id)}/>
                </div>
                <p className={`${styles.teamName}`}>{res.team_data.name}</p>
              </div>
            );
          })}
        </div>
        <div className={`${styles.conferencesWrapper} d-flex justify-content-between align-items-center`}>
          {conferences.map((res, idx) => {
            let data = res.attributes;
            return (
              <div
                key={idx}
                className={`${styles.conference} ${selectedConference == res.id ? styles.selected : ""}`}
              >
                {data.name}
              </div>
            );
          })}
        </div>
        <div className={`${styles.searchWrapper} position-relative`}>
          <Image src={Images.SearchIcon} alt={`Search Icon`} className={`${styles.searchIcon}`} />
          <InputField
            className={`${styles.searchField}`}
            placeholder="Search Team..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        <div className={`${styles.teamsWrapper} position-relative d-flex align-items-center`}>
          {filteredTeams.map((res, idx) => {
            let data = res.attributes;
            const isSelected = selectedTeams.some((team) => team.team_id === res.id);
            const isDisabled = selectedTeams.some(
              (team) => team.conference_id !== selectedConference && team.team_id === res.id
            );
            if(data.conference_id.data.id !== selectedConference && selectedConference < conferences.length){
                return;
            }
            if(!data){
              return;
            }
            return (
              <div
                key={idx}
                className={`${styles.team} ${isSelected ? styles.selected : ""} ${isDisabled ? styles.disabled : ""} position-relative`}
                onClick={() => handleSelectTeam(res)}
              >
                <div className={`${styles.teamImgWrap}`}>
                  <Image
                    src={data.logo.data ? data.logo.data.attributes.url : "https://res.cloudinary.com/domhyiozd/image/upload/v1715969390/placeholder_1f8e8727f2.jpg"}
                    alt={data.name}
                    width={100}
                    height={100}
                    className={`${styles.teamImg}`}
                  />
                </div>
                <p className={`${styles.teamName}`}>{data.name}</p>
              </div>
            );
          })}
        </div>
        <div className={`w-100 d-flex justify-content-center`}>
          <PageButton asButton={true} onClick={handleSubmit} disabled={disabledNext} />
        </div>
      </div>
    </div>
  );
}
