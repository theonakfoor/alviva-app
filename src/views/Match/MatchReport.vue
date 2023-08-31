<template>
    
    <!-- BEGIN LOADER -->
    <v-progress-linear
      indeterminate
      color="#6847ED"
      v-if="loading"
    ></v-progress-linear>
    <!-- END LOADER -->

    <div v-if="!loading" style="width: 100%; height: 100%;">
        
        <!-- BEGIN TOP GRADIENT -->
        <div style="width: 100%; height: 5px; background: linear-gradient(to right, #AC97FF, #3011AD); position: fixed; z-index: 999; top: 0;"></div>
        <!-- END TOP GRADIENT -->

        <!-- BEGIN CONTENT ROW -->
        <v-row style="height: 100vh; margin: 0px; padding: 0px; overflow-y: scroll !important">

            <!-- BEGIN CONTENT COLUMN -->
            <v-col cols="8" sm="12" md="12" lg="12" xl="8" offset-sm="0" offset-md="0" offset-lg="0" offset-xl="2" style="padding: 0px;">

                <v-row style="height: 100%; margin: 0px; padding: 0px;">
                    
                    <!-- BEGIN LEFT SIDE -->
                    <v-col cols="8" class="contentview">

                        <!-- BEGIN TOP BAR -->
                        <div class="bgblur topbar">
                            <div class="my-auto"><v-img src="https://playalviva.com/app/parents/homelogo4.svg" width="65"></v-img></div>
                            <p class="my-auto">Match Reports</p>
                        </div>
                        <!-- END TOP BAR -->

                        <!-- BEGIN CONTENT -->
                        <div style="padding: 20px; padding-top: 10px; padding-bottom: 0px;">

                            <!-- BEGIN OTHER MATCH VIEW -->
                            <p style="color: #d3d3d3; margin-bottom: 0px !important" v-if="this.otherMatches.length > 0">Other Matches</p>

                            <div style="width: 100%; overflow: auto; white-space: nowrap;" v-if="this.otherMatches.length > 0">

                                <div v-for="match in this.otherMatches" style="display: inline-block; margin-left: 0px;">
                                    
                                    <a :href="'/match/report?m=' + match.matchID">
                                        <div style="margin: 10px; margin-left: 0px;">

                                            <div style="border: 1px solid #d3d3d3; border-radius: 5px; padding: 8px;">
                                                <div class="d-flex justify-content-between" style="width: 250px;">
                                                    <div class="my-auto" style="font-size: 12px; color: blue">
                                                        <p style="margin: 0px !important;font-size: 13px;"> <strong>{{ match.teams.team1.club.clubName }} {{ match.teams.team1.league.leagueName }} {{ match.teams.team1.gender }}{{ match.teams.team1.ageDivision.toString().substr(2) }}</strong> </p>
                                                        <p style="margin: 0px !important; font-size: 10px; color: #d3d3d3">{{ match.teams.team1.coach.lastName }}</p>
                                                    </div> 
                                                    <span style="margin: 0px !important; font-size: 20px; color: black"> <v-icon icon="mdi-crown" style="font-size: 20px; margin-bottom: 6px; color: #F2BB13" v-if="match.teams.team2.score < match.teams.team1.score"></v-icon> <strong>{{ match.teams.team1.score }}</strong> </span>
                                                </div>
                                                <div class="d-flex justify-content-between" style="width: 250px; margin-top: 5px;">
                                                    <div class="my-auto" style="font-size: 12px; color: red">
                                                        <p style="margin: 0px !important;font-size: 13px;"> <strong>{{ match.teams.team2.club.clubName }} {{ match.teams.team2.league.leagueName }} {{ match.teams.team2.gender }}{{ match.teams.team2.ageDivision.toString().substr(2) }}</strong> </p>
                                                        <p style="margin: 0px !important; font-size: 10px; color: #d3d3d3">{{ match.teams.team2.coach.lastName }}</p>
                                                    </div> 
                                                    <span style="margin: 0px !important; font-size: 20px; color: black"> <v-icon icon="mdi-crown" style="font-size: 20px; margin-bottom: 6px; color: #F2BB13" v-if="match.teams.team2.score > match.teams.team1.score"></v-icon> <strong>{{ match.teams.team2.score }}</strong> </span>
                                                </div>
                                            </div>

                                            <div style="background: rgba(211, 211, 211, 0.2); padding: 5px; border-radius: 20px; font-size: 10px; margin-top: 8px; text-align: center; color: #808080;">
                                                {{ (match.startTime > new Date() || match.state < 3) ? "Waiting to Start" : (match.period == 0) ? "In First Half" : (match.period == 1) ? "In Halftime" : (match.period == 2) ? "In Second Half" : (match.period == 3) ? "Game Finished" : "" }}
                                            </div>

                                        </div>
                                    </a>

                                </div> 

                            </div>
                            <!-- END OTHER MATCH VIEW -->

                            <!-- BEGIN SCORE VIEW -->
                            <div class="pa-5 mb-5 mt-3 scorebar">

                                <v-row>
          
                                    <v-col cols="4" style="text-align: right;" class="my-auto">
                                        <h3 class="gradient-text-blue" style="font-family: Poppins; margin: 0;"><span style="font-size: 20px; font-family: 'DM Sans'; font-weight: 700">{{ this.matchInfo.teams.team1.club.clubName }}</span> <br> <v-img src="https://cdn-icons-png.flaticon.com/512/6941/6941697.png" style="width: 20px !important; display: inline-block;" v-if="this.matchInfo.state >= 2 && (this.matchInfo.match.team1.score > this.matchInfo.match.team2.score)"></v-img> {{ this.matchInfo.teams.team1.league.leagueName }} {{ this.matchInfo.teams.team1.gender }}{{ this.matchInfo.teams.team1.ageDivision.toString().substr(2) }}</h3>
                                        <p style="margin: 0;">{{ this.matchInfo.teams.team1.coach.lastName }}</p>
                                    </v-col>
  
                                    <v-col cols="4" class="my-auto" style="text-align: center;">
                                        <div class="d-inline-flex">
                                            <v-img :src="this.matchInfo.teams.team1.club.clubImage" class="club-avatar club-avatar-small-blue club-avatar-report-blue my-auto" style="width: 75px !important; height: 75px !important;"></v-img>
                                            <v-img :src="this.vsIcon" style="display: inline-block !important; width: 50px !important; height: auto !important;"></v-img> 
                                            <v-img :src="this.matchInfo.teams.team2.club.clubImage" class="club-avatar club-avatar-small-red club-avatar-report-red my-auto" style="width: 75px !important; height: 75px !important;"></v-img>
                                        </div>
                                    </v-col>
  
                                    <v-col cols="4" style="text-align: left;" class="my-auto">
                                        <h3 class="gradient-text-red" style="font-family: Poppins; margin: 0;"><span style="font-size: 20px; font-family: 'DM Sans'; font-weight: 700">{{ this.matchInfo.teams.team2.club.clubName }}</span> <br> {{ this.matchInfo.teams.team2.league.leagueName }} {{ this.matchInfo.teams.team2.gender }}{{ this.matchInfo.teams.team2.ageDivision.toString().substr(2) }} <v-img src="https://cdn-icons-png.flaticon.com/512/6941/6941697.png" style="width: 20px !important; display: inline-block;" v-if="this.matchInfo.state >= 2 && (this.matchInfo.match.team1.score < this.matchInfo.match.team2.score)"></v-img></h3>
                                        <p style="margin: 0;">{{ this.matchInfo.teams.team2.coach.lastName }}</p>
                                        
                                    </v-col>
  
                                </v-row>
                            </div>
                            <!-- END SCORE VIEW -->

                            <!-- BEGIN MATCH TIMELINE -->
                            <p style="color: #d3d3d3; margin-bottom: 10px !important" v-if="this.matchInfo.gameTime.period == 3">Match Timeline</p>

                            <div style="border: 1px solid #d3d3d3; width: 100%; border-radius: 10px; padding: 20px; background: rgba(211,211,211, 0.15)" v-if="this.matchInfo.gameTime.period == 3">

                                <div style="position: relative; height: 35px;">
                                    <div v-for="timelineEvent in this.game.timelineEvents">
                                        <div class="bluetext" v-if="timelineEvent.team == 0" :style="{'position': 'absolute', 'display': 'inline-block', 'margin-left': `${timelineEvent.left}px`, 'font-size':'16px'}"> <v-icon icon="mdi-soccer" v-if="timelineEvent.eventType == 'GOAL' || timelineEvent.eventType == 'PENALTY_KICK'"></v-icon> <v-icon icon="mdi-soccer" style="color: red;" v-if="timelineEvent.eventType == 'OWN_GOAL'"></v-icon> <v-icon icon="mdi-cards" style="color: #F2BB13 !important" v-if="timelineEvent.eventType == 'YELLOW_CARD'"></v-icon> <v-icon icon="mdi-cards" style="color: red !important" v-if="timelineEvent.eventType == 'RED_CARD'"></v-icon> </div>
                                    </div>
                                </div>

                                <div class="gametimeline" id="gametimeline"> 

                                    <div v-for="timelineEvent in this.game.timelineEvents">
                                        <span :class="{'bluetext':(timelineEvent.team == 0),'redtext':(timelineEvent.team == 1)}" :style="{'display': 'inline-block', 'position': 'absolute', 'font-size': '12px', 'margin-left': `${timelineEvent.left}px`}" v-if="timelineEvent.hasTime"> <strong>{{ timelineEvent.time }}</strong> </span>
                                        <div class="halftimeIndicator" :style="{'margin-left': `${timelineEvent.left}px`, 'width':timelineEvent.width}" v-if="timelineEvent.halftimeIndicator"> <strong>HT</strong></div>
                                        <div class="periodmark" :style="{'margin-left': `${timelineEvent.left}px`}" v-if="timelineEvent.isMarker"></div>
                                    </div>

                                </div>

                                <div style="position: relative; height: 10px; margin-top: 3px;" v-if="this.game.hasTimelineNotes">
                                    <div v-for="timelineEvent in this.game.timelineEvents">
                                        <div :style="{'margin-left': `${timelineEvent.left+3}px`, 'position': 'absolute'}" v-if="timelineEvent.hasNote"><small>{{ timelineEvent.note }}</small></div>
                                    </div>
                                </div>

                                <div style="position: relative; height: 35px; margin-top: 5px;">
                                    <div v-for="timelineEvent in this.game.timelineEvents">
                                        <div class="redtext" v-if="timelineEvent.team == 1" :style="{'position': 'absolute', 'display': 'inline-block', 'margin-left': `${timelineEvent.left+3.5}px`, 'font-size':'16px'}"> <v-icon icon="mdi-soccer" v-if="timelineEvent.eventType == 'GOAL' || timelineEvent.eventType == 'PENALTY_KICK' "></v-icon> <v-icon icon="mdi-soccer" style="color: blue;" v-if="timelineEvent.eventType == 'OWN_GOAL'"></v-icon> <v-icon icon="mdi-cards" style="color: #F2BB13 !important" v-if="timelineEvent.eventType == 'YELLOW_CARD'"></v-icon> <v-icon icon="mdi-cards" style="color: red !important" v-if="timelineEvent.eventType == 'RED_CARD'"></v-icon> </div>
                                    </div>
                                </div>

                            </div>
                            <!-- END MATCH TIMELINE -->

                            <!-- BEGIN MATCH MATRIX -->
                            <v-row style="border: 1px solid #d3d3d3; margin: 0 !important; border-radius: 5px 5px 0px 0px; margin-top: 20px;">

                                <v-col cols="2" class="my-auto" style="text-align: center !important;">

                                    <h5 style="font-family: 'Poppins'; margin: 0;" class="gradient-text-blue">Home</h5>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>1st Half</h6>

                                    <h3>{{ this.team1Scores.firstHalf }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>2nd Half</h6>

                                    <h3>{{ this.team1Scores.secondHalf }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>Overtime</h6>

                                    <h3>{{ this.team1Scores.overtime }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>Shootout</h6>

                                    <h3>{{ this.team1Scores.shootout }}</h3>

                                </v-col>

                                <v-col cols="2" class="my-auto" style="text-align: center !important;">

                                    <h5 style="font-family: 'Poppins'" v-if="this.matchInfo.state == 4">Final</h5>
                                    <h5 style="font-family: 'Poppins'" v-if="this.matchInfo.state < 4">Overall</h5>

                                    <h3 class="gradient-text-blue" v-if="this.matchInfo.state >= 2">{{ this.matchInfo.match.team1.score }} <v-img src="https://cdn-icons-png.flaticon.com/512/6941/6941697.png" style="width: 20px !important; display: inline-block;" v-if="this.matchInfo.match.team1.score > this.matchInfo.match.team2.score"></v-img></h3>
                                    

                                </v-col>

                            </v-row>

                            <v-row style="border: 1px solid #d3d3d3; margin: 0 !important; border-top: 0px; border-radius: 0px 0px 5px 5px; height: 100px;">

                                <v-col cols="2" class="my-auto" style="text-align: center !important;">

                                    <h5 style="font-family: 'Poppins'; margin: 0;" class="gradient-text-red">Away</h5>

                                </v-col>


                                <v-col cols="2" class="matrixbox">

                                    <h6>1st Half</h6>

                                    <h3>{{ this.team2Scores.firstHalf }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>2nd Half</h6>

                                    <h3>{{ this.team2Scores.secondHalf }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>Overtime</h6>

                                    <h3>{{ this.team2Scores.overtime }}</h3>

                                </v-col>

                                <v-col cols="2" class="matrixbox">

                                    <h6>Shootout</h6>

                                    <h3>{{ this.team2Scores.shootout }}</h3>
                
                                </v-col>

                                <v-col cols="2" class="my-auto" style="text-align: center !important;">
                                    
                                    <h5 style="font-family: 'Poppins'" v-if="this.matchInfo.state == 4">Final</h5>
                                    <h5 style="font-family: 'Poppins'" v-if="this.matchInfo.state < 4">Overall</h5>

                                    <h3 class="gradient-text-red" v-if="this.matchInfo.state >= 2">{{ this.matchInfo.match.team2.score }}  <v-img src="https://cdn-icons-png.flaticon.com/512/6941/6941697.png" style="width: 20px !important; display: inline-block;" v-if="this.matchInfo.match.team1.score < this.matchInfo.match.team2.score"></v-img></h3>
                                    

                                </v-col>

                            </v-row>
                            <!-- END MATCH MATRIX -->

                            <!-- BEGIN BOTTOM HALF -->
                            <v-row class="mt-3">

                                <!-- BEGIN SCORE KEEPERS -->
                                <v-col cols="6">

                                    <p style="color: #d3d3d3; font-size: 17px;" class="mb-3">Referees</p>

                                    <!-- BEGIN TABLE -->
                                    <v-table style="border: 1px solid #d3d3d3; border-radius: 5px;">
                    
                                        <tbody>
                                            <tr v-for="referee in this.matchInfo.referees">
                                                <td style="border-right: 1px solid #d3d3d3; text-align: center;">{{ referee.type }}</td>
                                                <v-tooltip text="E-signature verified">
                                                    <template v-slot:activator="{ props }">
                                                        <td v-bind="props" style="padding: 20px;padding-right: 0px;">
                                                            <h3 style="font-family: Signerica; margin: 0; font-size: 20px;">{{ referee.name }}</h3>
                                                            {{ referee.name }}
                                                        </td>
                                                    </template>
                                                </v-tooltip>
                                            </tr>

                                            <tr v-if="this.matchInfo.referees.length == 0">
                                                <td style="color: #d3d3d3;">
                                                    <center>No referees listed</center>
                                                </td>
                                            </tr>
                                        </tbody>
                                    
                                    </v-table>
                                    <!-- END TABLE -->

                                </v-col>
                                <!-- END SCORE KEEPERS -->

                                <!-- BEGIN MISC -->
                                <v-col cols="6">

                                    <p style="color: #d3d3d3; font-size: 17px;" class="mb-3">Miscellaneous</p>
        
                                    <v-expansion-panels>

                                        <v-expansion-panel elevation=0 style="border: 1px solid #d3d3d3; border-radius: 5px !important;">
                                            <v-expansion-panel-title style="color: #d3d3d3;">Game Notes</v-expansion-panel-title>
                                            <v-expansion-panel-text>
                                                Some content
                                            </v-expansion-panel-text>
                                        </v-expansion-panel>

                                    </v-expansion-panels>

                                    <p style="color: #d3d3d3; font-size: 17px;" class="mt-3 mb-3">Coaches</p>

                                    <!-- BEGIN TABLE -->
                                    <v-table style="border: 1px solid #d3d3d3; border-radius: 5px;">
                    
                                        <tbody>
                                            <tr>
                                                <td style="padding: 0px;">
                                                
                                                    <v-row style="margin: 0; padding: 10px; padding-left: 15px;">
                                                        
                                                        <v-col cols="2" class="my-auto" style="padding: 0;">
                                                            <center>
                                                                <v-img :src="this.matchInfo.teams.team1.coach.userImage" style="width: 50px; height: 50px; border: 2px solid #d3d3d3; border-radius: 50%;"></v-img>
                                                                </center>
                                                        </v-col>

                                                        <v-col cols="10" class="my-auto">
                                                            <p style="margin: 0px; font-size: 18px;"> <strong>{{ this.matchInfo.teams.team1.coach.firstName }} {{ this.matchInfo.teams.team1.coach.lastName }}</strong> </p>
                                                            <p style="margin: 0px;">{{ this.matchInfo.teams.team1.club.clubName }} {{ this.matchInfo.teams.team1.league.leagueName }} {{ this.matchInfo.teams.team1.gender }}{{ this.matchInfo.teams.team1.ageDivision.toString().substr(2) }} Coach</p>
                                                        </v-col>
                                                    </v-row>

                                                </td>
                                            </tr>
                                            <tr v-if="this.matchInfo.teams.team1.assistantCoach != null">
                                                <td style="padding: 0px;">
                                                
                                                    <v-row style="margin: 0; padding: 10px; padding-left: 15px;">
                                                        
                                                        <v-col cols="2" class="my-auto" style="padding: 0;">
                                                            <center>
                                                                <v-img :src="this.matchInfo.teams.team1.assistantCoach.userImage" style="width: 50px; height: 50px; border: 2px solid #d3d3d3; border-radius: 50%;"></v-img>
                                                                </center>
                                                        </v-col>

                                                        <v-col cols="10" class="my-auto">
                                                            <p style="margin: 0px; font-size: 18px;"> <strong>{{ this.matchInfo.teams.team1.assistantCoach.firstName }} {{ this.matchInfo.teams.team1.assistantCoach.lastName }}</strong> </p>
                                                            <p style="margin: 0px;">{{ this.matchInfo.teams.team1.club.clubName }} {{ this.matchInfo.teams.team1.league.leagueName }} {{ this.matchInfo.teams.team1.gender }}{{ this.matchInfo.teams.team1.ageDivision.toString().substr(2) }} Coach</p>
                                                        </v-col>
                                                    </v-row>

                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 0px;">
                                                
                                                    <v-row style="margin: 0; padding: 10px; padding-left: 15px;">
                                                        
                                                        <v-col cols="2" class="my-auto" style="padding: 0;">
                                                            <center>
                                                                <v-img :src="this.matchInfo.teams.team2.coach.userImage" style="width: 50px; height: 50px; border: 2px solid #d3d3d3; border-radius: 50%;"></v-img>
                                                                </center>
                                                        </v-col>

                                                        <v-col cols="10" class="my-auto">
                                                            <p style="margin: 0px; font-size: 18px;"> <strong>{{ this.matchInfo.teams.team2.coach.firstName }} {{ this.matchInfo.teams.team2.coach.lastName }}</strong> </p>
                                                            <p style="margin: 0px;">{{ this.matchInfo.teams.team2.club.clubName }} {{ this.matchInfo.teams.team2.league.leagueName }} {{ this.matchInfo.teams.team2.gender }}{{ this.matchInfo.teams.team2.ageDivision.toString().substr(2) }} Coach</p>
                                                        </v-col>
                                                    </v-row>

                                                </td>
                                            </tr>
                                            <tr v-if="this.matchInfo.teams.team2.assistantCoach != null">
                                                <td style="padding: 0px;">
                                                
                                                    <v-row style="margin: 0; padding: 10px; padding-left: 15px;">
                                                        
                                                        <v-col cols="2" class="my-auto" style="padding: 0;">
                                                            <center>
                                                                <v-img :src="this.matchInfo.teams.team2.assistantCoach.userImage" style="width: 50px; height: 50px; border: 2px solid #d3d3d3; border-radius: 50%;"></v-img>
                                                                </center>
                                                        </v-col>

                                                        <v-col cols="10" class="my-auto">
                                                            <p style="margin: 0px; font-size: 18px;"> <strong>{{ this.matchInfo.teams.team2.assistantCoach.firstName }} {{ this.matchInfo.teams.team2.assistantCoach.lastName }}</strong> </p>
                                                            <p style="margin: 0px;"> {{ this.matchInfo.teams.team2.club.clubName }} {{ this.matchInfo.teams.team2.league.leagueName }} {{ this.matchInfo.teams.team2.gender }}{{ this.matchInfo.teams.team2.ageDivision.toString().substr(2) }} Assistant Coach</p>
                                                        </v-col>
                                                    </v-row>

                                                </td>
                                            </tr>
                                        </tbody>
                                    
                                    </v-table>
                                    <!-- END TABLE -->

                                </v-col>
                                <!-- END MISC -->

                            </v-row>
                            <!-- END BOTTOM HALF -->

                            <hr style="height: 3px; color: #d3d3d3" class="mt-5">

                            <v-img :src="LogoGrey" width="50"></v-img>
                            <p style="margin: 0; font-size: 12px; color: #d3d3d3; margin-top: 5px;">&copy; {{ new Date().getFullYear() }} Alviva, LLC</p>
                            <a href="privacy">Privacy Policy</a> <a href="terms">Terms of Service</a>

                        </div>
                        <!-- END CONTENT -->

                    </v-col>
                    <!-- END LEFT SIDE -->

                    <!-- BEGIN RIGHT SIDE -->
                    <v-col cols="4" class="rosterview">

                        <!-- BEGIN HEADER -->
                        <div class="rosterhead bgblur">

                            <!-- BEGIN VIEW OPTION CHIPS -->
                            <div class="pb-2 pt-2" style="width: 100%; overflow-y: scroll; white-space: nowrap;">
                                <v-badge bordered color="error" :content="this.newEventCount" overlap v-if="this.newEvent == true"> <v-chip :class="{'active-chip':(this.sideViewState == 2), 'mr-1':true}" @click="openNewEvent()">Match Events</v-chip> </v-badge> 
                                <v-chip :class="{'active-chip':(this.sideViewState == 2), 'mr-1':true}" @click="this.sideViewState = 2" v-if="this.newEvent == false">Match Events</v-chip>
                                <v-chip :class="{'active-chip':(this.sideViewState == 0), 'mr-1':true}" @click="this.sideViewState = 0">{{ this.matchInfo.teams.team1.club.clubName }} {{ this.matchInfo.teams.team1.league.leagueName }} {{ this.matchInfo.teams.team1.gender }}{{ this.matchInfo.teams.team1.ageDivision.toString().substr(2) }} Roster </v-chip> 
                                <v-chip :class="{'active-chip':(this.sideViewState == 1)}" @click="this.sideViewState = 1">{{ this.matchInfo.teams.team2.club.clubName }} {{ this.matchInfo.teams.team2.league.leagueName }} {{ this.matchInfo.teams.team2.gender }}{{ this.matchInfo.teams.team2.ageDivision.toString().substr(2) }} Roster </v-chip> 
                            </div>
                            <!-- END VIEW OPTION CHIPS -->
                            
                            <!-- BEGIN TEAM TITLE -->
                            <div class="pt-3 pl-2" v-if="this.sideViewState == 0 || this.sideViewState == 1">
                                <h5 :class="{'gradient-text-blue':(this.sideViewState == 0), 'gradient-text-red':(this.sideViewState == 1)}" style="font-family: Poppins; margin: 0;">{{ (this.sideViewState == 0) ? `${this.matchInfo.teams.team1.club.clubName}` : `${this.matchInfo.teams.team2.club.clubName}` }}</h5>
                                <h3 :class="{'gradient-text-blue':(this.sideViewState == 0), 'gradient-text-red':(this.sideViewState == 1)}" style="font-family: Poppins; margin: 0;">{{ (this.sideViewState == 0) ? `${this.matchInfo.teams.team1.league.leagueName} ${this.matchInfo.teams.team1.gender}${this.matchInfo.teams.team1.ageDivision.toString().substr(2)}` : `${this.matchInfo.teams.team2.league.leagueName} ${this.matchInfo.teams.team2.gender}${this.matchInfo.teams.team2.ageDivision.toString().substr(2)}` }}</h3>
                                <p style="margin: 0;">{{ (this.sideViewState == 0) ? this.matchInfo.teams.team1.coach.lastName : this.matchInfo.teams.team2.coach.lastName }}</p>
                            </div>
                            <!-- END TEAM TITLE -->

                        </div>
                        <!-- END HEADER -->

                        <!-- BEGIN ROSTER LIST -->
                        <div class="rosterlist">

                            <!-- BEGIN TEAM 1 WAITING -->
                            <div v-if="this.matchInfo.state == 0 && this.sideViewState == 0">
                                <v-progress-circular style="width: 30px; height: 30px; margin-right: 5px;"
                                    indeterminate
                                    color="primary"
                                ></v-progress-circular>
                                Waiting for scorekeepers to check in <strong>{{ this.matchInfo.teams.team1.teamName }}</strong>
                            </div>
                            <!-- END TEAM 1 WAITING -->

                            <!-- BEGIN TEAM 1 ROSTER -->
                            <div v-for="player in this.matchInfo.match.team1.attendance" v-if="this.matchInfo.state >= 1 && this.sideViewState == 0">
                    
                                <div v-if="player.attendanceStatus == 'present' && this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId) != undefined" style="border: 1px solid #d3d3d3; padding: 20px; border-radius: 10px; margin-bottom: 15px; background: white;">
                                    
                                    <v-row>

                                        <v-col cols="2" style="padding: 0px !important;" class="my-auto">
                                            <center>
                                                <v-img :src="this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).userImage" class="player-avatar" style="width: 50px; height: 50px; border-width: 2px;"></v-img>
                                            </center>
                                        </v-col>

                                        <v-col cols="7" class="my-auto">
                                            <h1 style="margin: 0 !important; padding: 0 !imporant; padding-left: 30; font-size: 18px; font-weight: 600; display: block;">{{ this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).firstName }} {{ this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).lastName }}</h1>
                                            <h1 style="margin: 0 !important; padding: 0 !imporant; font-size: 12px;"><strong>DOB</strong> {{ this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).dob.substring(0, this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).dob.indexOf(" ")) }}</h1>
                                        </v-col>

                                        <v-col cols="3" style="text-align: right;" class="my-auto">
                                            <span style="margin: 0;">#</span> <span style="margin: 0; font-family: Poppins; font-size: 30px;">{{ this.matchInfo.teams.team1.players.find(p => p.playerId == player.playerId).playerNumber }}</span>
                                        </v-col>

                                    </v-row>

                                </div>

                            </div>
                            <!-- END TEAM 1 ROSTER -->

                            <!-- BEGIN TEAM 1 WAITING -->
                            <div v-if="this.matchInfo.state < 2 && this.sideViewState == 1">
                                <v-progress-circular style="width: 30px; height: 30px; margin-right: 5px;"
                                    indeterminate
                                    color="primary"
                                ></v-progress-circular>
                                Waiting for scorekeepers to check in <strong>{{ this.matchInfo.teams.team2.teamName }}</strong>
                            </div>
                            <!-- END TEAM 1 WAITING -->

                            <!-- BEGIN TEAM 2 ROSTER -->
                            <div v-for="player in this.matchInfo.match.team2.attendance" v-if="this.matchInfo.state >= 2 && this.sideViewState == 1">
                    
                                <div v-if="player.attendanceStatus == 'present' && this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId) != undefined" style="border: 1px solid #d3d3d3; padding: 20px; border-radius: 10px; margin-bottom: 15px; background: white;">
                                    
                                    <v-row>

                                        <v-col cols="2" style="padding: 0px !important;" class="my-auto">
                                            <center>
                                                <v-img :src="this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).userImage" class="player-avatar" style="width: 50px; height: 50px; border-width: 2px;"></v-img>
                                            </center>
                                        </v-col>

                                        <v-col cols="7" class="my-auto">
                                            <h1 style="margin: 0 !important; padding: 0 !imporant; padding-left: 30; font-size: 18px; font-weight: 600; display: block;">{{ this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).firstName }} {{ this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).lastName }}</h1>
                                            <h1 style="margin: 0 !important; padding: 0 !imporant; font-size: 12px;"><strong>DOB</strong> {{ this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).dob.substring(0, this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).dob.indexOf(" ")) }}</h1>
                                        </v-col>

                                        <v-col cols="3" style="text-align: right;" class="my-auto">
                                            <span style="margin: 0;">#</span> <span style="margin: 0; font-family: Poppins; font-size: 30px;">{{ this.matchInfo.teams.team2.players.find(p => p.playerId == player.playerId).playerNumber }}</span>
                                        </v-col>

                                    </v-row>

                                </div>

                            </div>
                            <!-- END TEAM 2 ROSTER -->

                            <!-- BEGIN EVENT VIEW -->
                            <div v-if="this.sideViewState == 2">

                                <ul>
                  
                                    <li>
                                        <div class="avatarWrap">
                                            <span class="circle" style="background: #009933;"></span>
                                            <span class="line"></span>
                                        </div>
                                        
                                        <div class="event-content game-start">
                                            <span style="font-size: 15px; font-weight: 600; margin: 0; font-family: Poppins">Game Kickoff</span>
                                            <span style="display: block;">{{ formatAMPM(new Date(this.matchInfo.gameTime.startTime)) }}</span>
                                        </div>
                                    </li>

                                    <li v-for="event in this.matchInfo.match.events">
                
                                        <div class="avatarWrap">
                                            <span :class="{'circle':true, 'blue':(event.team == 0), 'red':(event.team == 1)}"></span>
                                            <span class="line"></span>
                                        </div>

                                        <div class="event-content" style="margin-bottom: 10px; background: white;">
                    
                                            <v-row>

                                                <v-col cols="2" style="padding: 0px !important;" class="my-auto">
                                                    <center>
                                                        <v-img :src="(event.team == 0) ? this.matchInfo.teams.team1.players.find(p => p.playerId == event.playerId).userImage : this.matchInfo.teams.team2.players.find(p => p.playerId == event.playerId).userImage" class="player-avatar" style="width: 50px; height: 50px; border-width: 2px;"></v-img>
                                                    </center>
                                                </v-col>

                                                <v-col cols="6" style="padding: 0px !important; padding-left: 5px !important;" class="my-auto"> 
                                                    <span style="margin: 0; padding-left: 30; font-size: 15px; font-weight: 600; display: block;">{{ (event.team == 0) ? this.matchInfo.teams.team1.players.find(p => p.playerId == event.playerId).firstName + " " + this.matchInfo.teams.team1.players.find(p => p.playerId == event.playerId).lastName : this.matchInfo.teams.team2.players.find(p => p.playerId == event.playerId).firstName + " " + this.matchInfo.teams.team2.players.find(p => p.playerId == event.playerId).lastName  }}</span>
                                                    <span>
                                                        {{ (event.eventType == "GOAL") ? "scored a goal" : (event.eventType == "PENALTY") ? "received a penalty" : (event.eventType == "YELLOW_CARD") ? "received a Yellow Card" : (event.eventType == "RED_CARD") ? "received a Red Card" : (event.eventType == "EJECTION") ? "was ejected from the game" : (event.eventType == "PENALTY_KICK") ? "scored a goal, penalty kick" : (event.eventType == "OWN_GOAL") ? "scored an own goal" : "" }}
                                                    </span>
                                                </v-col>

                                                <v-col cols="4" class="my-auto" style="text-align: right;">
                                                    <span style="font-size: 18px;">{{ event.gameTime }}</span>
                                                </v-col>
                    
                                            </v-row>

                                        </div>
                
                                        <v-row v-if="event.eventType == 'GOAL' || event.eventType == 'PENALTY_KICK' || event.eventType == 'OWN_GOAL'">
                                            <v-col cols="12" class="my-auto" style="text-align: center;">
                                                <span class="events-thumb-score blue" style="font-size: 20px !important">{{ event.score.team1 }}</span> <span class="events-thumb-score red" style="font-size: 20px !important">{{ event.score.team2 }}</span>
                                            </v-col>
                                        </v-row>

                                    </li>

                                </ul>

                            </div>
                            <!-- END EVENT VIEW -->

                            <!-- BEGIN FOOTER -->
                            <hr style="height: 3px; color: #d3d3d3">

                            <v-img :src="LogoGrey" width="50"></v-img>
                            <p style="margin: 0; font-size: 12px; color: #d3d3d3; margin-top: 5px;">&copy; {{ new Date().getFullYear() }} Alviva, LLC</p>
                            <a href="privacy">Privacy Policy</a> <a href="terms">Terms of Service</a>
                            <!-- END FOOTER -->

                        </div>
                        <!-- END ROSTER LIST -->

                    </v-col>
                    <!-- END RIGHT SIDE -->

                </v-row>

            </v-col>
            <!-- END CONTENT COLUMN -->

        </v-row>
        <!-- END CONTENT ROW -->

    </div>

</template>

<script>
import '../../assets/css/report.css';
import vsIcon from '../../assets/images/vs.svg';
import LogoGrey from '../../assets/images/logogrey.svg';

export default {
    data() {
        return {
            matchInfo: null,
            otherMatchInfo: null,
            otherMatches: [],
            loading: true,
            sideViewState: 2,
            game: {
                gameTimer: "00:00",
                gameSubTimer: "00'",
                gameWaiting: true,
                gameFinished: false,
                period: 0,
                periodName: "1st Half",
                timelineEvents: [],
                hasTimelineNotes: false
            },
            team1Scores: {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            },
            team2Scores: {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            },
            gameprogress: 0,
            newEvent: false,
            newEventCount: 0,
            vsIcon,
            LogoGrey
        }
    },
    async mounted() {

        this.matchInfo = await this.$store.dispatch('match/getMatchById', {
            matchId: this.$route.query.m
        });

        this.otherMatchInfo = await this.$store.dispatch('match/getAllMatches');

        this.otherMatchInfo.matches.forEach( (other) => {

            if(other.matchID != this.$route.query.m && other.state > 2)
                this.otherMatches.push(other);

        });

        /*if(this.matchInfo.gameTime.period < 3) 
            this.initSignalR();*/
        
        if(this.matchInfo.match.events == null)
            this.matchInfo.match.events = [];

        if(this.matchInfo.state >= 2)
            this.calcIntervalScores();

        document.title = `alviva | ${this.matchInfo.teams.team1.club.clubName} ${this.matchInfo.teams.team1.league.leagueName} ${this.matchInfo.teams.team1.gender}${this.matchInfo.teams.team1.ageDivision.toString().substr(2)} vs ${this.matchInfo.teams.team2.club.clubName} ${this.matchInfo.teams.team2.league.leagueName} ${this.matchInfo.teams.team2.gender}${this.matchInfo.teams.team2.ageDivision.toString().substr(2)}`;

        this.loading = false;

        if(this.matchInfo.gameTime.period == 3)
            this.$nextTick(() => {
                this.loadGameTimeline();
            });

    },
    created() {
        this.$nextTick(() => {
            window.addEventListener("resize", this.handlePageResize);
        });
    },
    destroyed() {
        this.$nextTick(() => {
            window.removeEventListener("resize", this.handlePageResize);
        });
    },
    methods: {
        pad(num) {
            return ("0" + parseInt(num)).substr(-2);
        },
        formatAMPM(date) {
            var hours = date.getHours();
            var minutes = date.getMinutes();
            var ampm = hours >= 12 ? 'pm' : 'am';
            hours = hours % 12;
            hours = hours ? hours : 12; // the hour '0' should be '12'
            minutes = minutes < 10 ? '0'+minutes : minutes;
            var strTime = hours + ':' + minutes + ' ' + ampm;
            return strTime;
        },
        openNewEvent() {
            this.sideViewState = 2;
            this.newEvent = false;
            this.newEventCount = 0;
        },
        initSignalR() {
            messageHub.client.on("ReceiveEvent", (eventType, event) => {

                if(event.matchId == this.$route.query.m) {
                    switch(eventType) {

                        case "AttendanceCheckIn":

                            if(event.team == 0) {
                                this.matchInfo.state = 1;
                                this.matchInfo.match.team1 = event.event;
                            } else if(event.team == 1) {
                                this.matchInfo.state = 2;
                                this.matchInfo.match.team2 = event.event;
                            }
                            break;
                    
                        case "GameStart":
                            this.matchInfo.gameTime.startTime = new Date().getTime();
                            this.initGame();
                            break;
                    
                        case "Event":

                            if(this.matchInfo.match.events == null)
                                this.matchInfo.match.events = [];

                            this.matchInfo.match.events.push(event.event);
            
                            if(event.event.eventType == "GOAL") {
                                this.matchInfo.match.team1.score = event.event.score.team1;
                                this.matchInfo.match.team2.score = event.event.score.team2;
                            }

                            if(this.sideViewState != 2) {
                                this.newEvent = true;   
                                this.newEventCount += 1;
                            }

                            this.calcIntervalScores();
                            
                            break;
                    }
                }
    
            });
            messageHub.start();
        },
        calcIntervalScores() {
            
            this.team1Scores = {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            };

            this.team2Scores = {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            };

            this.matchInfo.match.events.forEach( (event) => {

                if(event.eventType == "GOAL") {

                    if(event.gameTime <= 45) {

                        if(event.team == 0) {
                            this.team1Scores.firstHalf += 1;
                        } else {
                            this.team2Scores.firstHalf += 1;
                        }

                    } else if(event.gameTime >= 60 && event.gameTime <= 105) {

                        if(event.team == 0) {
                            this.team1Scores.secondHalf += 1;
                        } else {
                            this.team2Scores.secondHalf += 1;
                        }
                         
                    } else if(event.gameTime >= 105) {

                        if(event.team == 0) {
                            this.team1Scores.overtime += 1;
                        } else {
                            this.team2Scores.overtime += 1;
                        }

                    }

                }

            });
        },
        loadGameTimeline() {
            
            this.game.timelineEvents = [];

            let timelineWidth = document.getElementById("gametimeline").offsetWidth;
            
            let runTime = (this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.secondHalfLength );
            
            let totalGameTime = (runTime+(runTime*0.065))*1.07;

            let secondHalfOffset = runTime*0.065;

            // If first half overtime greater than or equal to 5 min
            if( (this.matchInfo.gameTime.firstHalfLength-this.matchInfo.gameTime.halfLength) >= 300) {

                    // Push expected first half end
                    this.game.timelineEvents.push({
                            left: ( (this.matchInfo.gameTime.halfLength + (runTime*0.025)) /totalGameTime)*timelineWidth,
                            isMarker: true,
                            hasNote: true,
                            note: '1st Half End'
                    });
                    this.game.hasTimelineNotes = true;

            }

            // Push halftime indicator
            this.game.timelineEvents.push({
                    left: ( (this.matchInfo.gameTime.firstHalfLength + (runTime*0.065)) / totalGameTime)*timelineWidth,
                    width: (this.matchInfo.gameTime.actualHalftimeLength/totalGameTime)*timelineWidth + 'px',
                    halftimeIndicator: true
            });

            // Push match events
            this.matchInfo.match.events.forEach( (mEvent) => {

                this.game.timelineEvents.push({
                    team: mEvent.team,
                    left: (mEvent.second >= (this.matchInfo.gameTime.firstHalfLength+this.matchInfo.gameTime.actualHalftimeLength)) ? ( (mEvent.second+secondHalfOffset)/totalGameTime)*timelineWidth : (mEvent.second/totalGameTime)*timelineWidth,
                    eventType: mEvent.eventType,
                    hasTime: true,
                    time: mEvent.gameTime
                })

            });
        
        },
        handlePageResize(e) {
            this.loadGameTimeline()
        },
        calcIntervalScores() {
            
            this.team1Scores = {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            };

            this.team2Scores = {
                firstHalf: 0,
                secondHalf: 0,
                overtime: 0,
                shootout: 0
            };

            this.matchInfo.match.events.forEach( (event) => {

                if(event.eventType == "GOAL" || event.eventType == "OWN_GOAL" || event.eventType == "PENALTY_KICK") {

                    if(event.second <= this.matchInfo.gameTime.halfLength) {

                        if(event.team == 0 && event.eventType != "OWN_GOAL") {
                            this.team1Scores.firstHalf += 1;
                        } else {
                            this.team2Scores.firstHalf += 1;
                        }

                    } else if(event.second >= (this.matchInfo.gameTime.firstHalfLength+this.matchInfo.gameTime.actualHalftimeLength) && event.second <= (this.matchInfo.gameTime.firstHalfLength+this.matchInfo.gameTime.actualHalftimeLength+this.matchInfo.gameTime.halfLength)) {

                        if(event.team == 0 && event.eventType != "OWN_GOAL") {
                            this.team1Scores.secondHalf += 1;
                        } else {
                            this.team2Scores.secondHalf += 1;
                        }
                         
                    } 

                }

            });
        }

    }
}

</script>