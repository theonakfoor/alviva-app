<template>

    <head>
        <meta name="viewport" content="width=device-width,height=device-height,initial-scale=0.4,user-scalable=no">
    </head>

    <v-progress-linear
        class="g__loader"
        indeterminate
        v-if="this.loading"
    ></v-progress-linear>
    
    <!-- BEGIN Player Info Dialog -->
    <v-dialog
        width="auto"
        v-model="playerInfoDialog">
        <div class="mv__playerInfo_container">

            <div class="mv__playerInfo_eventHeader">
                <img 
                    :src="getPlayerInfo(this.overview.event.team, this.overview.event.playerId).userImage" 
                    :class="{'g__playerAvatar': true, 'mv__playerInfo_avatar':true, 'blue':(this.overview.event.team == 0), 'red':(this.overview.event.team == 1), 'mt-10':true}">
                <h2 class="mv__playerInfo_name mt-7">{{ getPlayerInfo(this.overview.event.team, this.overview.event.playerId).firstName }} {{ getPlayerInfo(this.overview.event.team, this.overview.event.playerId).lastName }}</h2>
                <p class="mv__playerInfo_event">{{ getEventLabel(this.overview.event.eventType) }}</p>
                <hr class="mt-10 mb-8">
                <p style="font-size: 35px">{{ getPlayerInfo(this.overview.event.team, this.overview.event.playerId).firstName }}'s Lifetime Stats</p>
            </div>

            <v-row class="mv__playerInfo_statRow mt-10">

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.goals }}</h3>
                    goal(s)
                </v-col>

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.penaltyKicks }}</h3>
                    PK(s)
                </v-col>

            </v-row>

            <v-row class="mv__playerInfo_statRow mt-10 mb-10">

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.ownGoals }}</h3>
                    own goal(s)
                </v-col>

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.fouls }}</h3>
                    foul(s)
                </v-col>

            </v-row>

            <v-row class="mv__playerInfo_statRow mt-10 mb-10">

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.yellowCards }}</h3>
                    yellow card(s)
                </v-col>

                <v-col col="6" class="mv__playerInfo_statCol">
                    <h3>{{ this.overview.stats.redCards }}</h3>
                    red card(s)
                </v-col>

            </v-row>

            <div class="mv__playerInfo_footer">
                <h3 style="margin: 0; font-size: 45px;">{{ this.overview.stats.ejections }}</h3>
                ejection(s)
            </div>

            <button class="e__action block mt-10" @click="this.playerInfoDialog = false">Close</button>

        </div>
    </v-dialog>
    <!-- END Player Info Dialog -->

    <!-- BEGIN Team Survey Dialog -->
    <v-dialog
        width="auto"
        v-model="teamSurveyDialog">
        <div class="mv__teamSurvey_container">
            <h1 style="font-weight: 600; font-size: 50px; margin: 0;">Which team are you rooting for?</h1>

            <v-row class="mt-4">

                <v-col cols="6">
                    <button class="mv__teamSurvey_teamButton blue" @click="setRootingTeam(0)">
                        <img :src="this.matchInfo.teams.team1.club.clubImage" class="g__clubAvatar large blue mt-10 mb-10">
                        <br>
                        <strong>
                            {{ this.matchInfo.teams.team1.club.clubName }} <br> {{ this.matchInfo.teams.team1.league.leagueName }} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.ageDivision.toString().substr(2) : null }}
                        </strong>
                    </button>
                </v-col>

                <v-col cols="6">
                    <button class="mv__teamSurvey_teamButton red" @click="setRootingTeam(1)">
                        <img :src="this.matchInfo.teams.team2.club.clubImage" class="g__clubAvatar large red mt-10 mb-10">
                        <br>
                        <strong>{{ this.matchInfo.teams.team2.club.clubName }} <br> {{ this.matchInfo.teams.team2.league.leagueName }} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.ageDivision.toString().substr(2) : null }}</strong>
                    </button>
                </v-col>

            </v-row>

            <button class="mv__teamSurvey_teamButton grey mt-5" @click="setRootingTeam(2)">
                I'm just watching
            </button>

        </div>
    </v-dialog>
    <!-- END Team Survey Dialog -->

    <!-- BEGIN Host Rating Dialog -->
    <v-dialog
        width="auto"
        v-model="hostRatingDialog" persistent>
        <div class="mv__hostRating_container">
            <h1 style="font-weight: 600; font-size: 50px; margin: 0;">Host Rating</h1>
            
            <div v-if="!this.hostRatingSubmitted">
                <div class="my-15">
                    <v-icon icon="mdi-octagram" style="font-size: 90px" @click="this.hostRating = 1; this.hostRatingAlert = false;" :color="(this.hostRating >= 1) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 90px" @click="this.hostRating = 2; this.hostRatingAlert = false;" :color="(this.hostRating >= 2) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 90px" @click="this.hostRating = 3; this.hostRatingAlert = false;" :color="(this.hostRating >= 3) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 90px" @click="this.hostRating = 4; this.hostRatingAlert = false;" :color="(this.hostRating >= 4) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 90px" @click="this.hostRating = 5; this.hostRatingAlert = false;" :color="(this.hostRating == 5) ? '#6847ED' : '#d7d7d7'"></v-icon>
                    <p style="font-weight: 600; font-size: 50px; margin: 0;" class="mt-3" v-if="this.hostRating > 0">{{ (this.hostRating == 1) ? "Blatantly Dishonest" : (this.hostRating == 2) ? "Inaccurate" : (this.hostRating == 3) ? "OK" : (this.hostRating == "4") ? "Good" : "Outstanding" }}</p>
                    <p style="font-weight: 100; font-size: 30px; margin: 0;" class="mt-5" v-if="!this.hostRatingAlert">Tap a star to select that rating</p>
                    <p style="font-weight: 100; font-size: 30px; margin: 0; color: red;" class="mt-5" v-if="this.hostRatingAlert">Please select a rating by tapping a star</p>
                </div>  

                <h3 style="font-weight: 200; font-size: 45px; margin: 0;">How would you rate {{ this.matchInfo.owner.firstName }}'s scoring during this match?</h3>
                <button class="e__action small mt-10" @click="submitHostRating()">Submit Rating</button>
            </div>

            <div v-if="this.hostRatingSubmitted">
                <v-icon icon="mdi-check-circle-outline" color="green" class="mt-15" style="font-size: 120px;"></v-icon>
                <h1 style="font-weight: 600; font-size: 55px; margin: 0; color: green" class="mt-5 mb-15">Rating Submitted</h1>
                <h3 style="font-weight: 200; font-size: 45px; margin: 0;">Thank you for your feedback! Ratings help us build a better commmunity.</h3>
                <button class="e__action small gray mt-10" @click="this.hostRatingDialog = false">Close</button>
            </div>

        </div>
    </v-dialog>
    <!-- END Host Rating Dialog -->

    <!-- BEGIN Conncetion Issue Dialog -->
    <v-dialog
        persistent
        v-model="connectionIssueDialog"
        width="auto">
        <div class="mv__connectionIssue_container">
            <v-icon icon="mdi-access-point-off" color="red"></v-icon>
            <h1><strong>Real-Time Connection Lost</strong></h1>
            <p class="mt-8">Information displayed will not be in sync with live events. Please check your internet connection and refresh the page.</p>
            <button class="mt-10">Refresh</button>
        </div>
    </v-dialog>
    <!-- END Connection Issue Dialog -->

    <!-- BEGIN Main Container -->
    <div class="mv__container" v-if="!this.loading">
        
        <!-- BEGIN Loading Overlay -->
        <div class="mv__initialLoader" id="initialLoader">
            
            <div class="mv__initialLoader_landing">
                
                <v-img :src="logo" width="300"></v-img>
                
                <hr>

                <div class="mt-15">
                    <img :src="(this.matchInfo.teams.team1.club.clubImage == null) ? 'https://images.vexels.com/media/users/3/134780/isolated/lists/f48f7caf77c310742b788d18b2743fa8-silhouette-emblem-shield.png' : this.matchInfo.teams.team1.club.clubImage" class="g__clubAvatar blue">
                    <img :src="vsIcon" class="vs_icon">
                    <img :src="(this.matchInfo.teams.team2.club.clubImage == null) ? 'https://images.vexels.com/media/users/3/134780/isolated/lists/f48f7caf77c310742b788d18b2743fa8-silhouette-emblem-shield.png' : this.matchInfo.teams.team2.club.clubImage" class="g__clubAvatar red">
                </div>

                <div class="mt-15">
                    <h1>{{ this.matchInfo.teams.team1.teamName }}</h1>
					<h2>vs</h2>
					<h1>{{ this.matchInfo.teams.team2.teamName }}</h1>
                </div>

                <v-row class="mv__initialLoader_status">

                    <v-col cols="1">
                        <v-progress-circular
                            indeterminate
                            color="#6847ED"
                            size="65"
                        ></v-progress-circular>
                    </v-col>

                    <v-col cols="11" class="pl-15 my-auto">
                        <span class="mv__initialLoader_message">{{ this.loadingMessage }}</span>
                        <div class="mv__initialLoader_gameTimer" v-if="this.gameWaiting"><strong>{{ this.game.gameTimer }}</strong></div>
                    </v-col>

                </v-row>

                <button class="e__action small gray mt-12" style="width: 500px !important" @click="copyLink()" v-if="this.gameWaiting">Copy Link</button>
                <a href="/"><button class="e__action small mt-5" style="width: 500px !important" v-if="this.gameWaiting">Back to All Matches</button></a>

            </div>
        
        </div>
        <!-- END Loading Overlay -->

        <!-- BEGIN Nav Top -->
        <div class="mv__navTop">

            <div class="g__topGradient"></div>
            
            <!-- BEGIN Global Navigation -->
            <div class="g__navHead">
                <div class="d-flex justify-content-between" style="width: 100%;">
                    <div class="my-auto">
                        <v-img :src="logo" @click="redirect('/')" width="300"></v-img>
                    </div>
                    <div class="e__signIn d-flex justify-content-between my-auto" @click="this.isAuthenticated ? redirect('/?t=myMatches') : login()">
                        <v-img :src="this.isAuthenticated ? this.user.picture : unknownProfileImg" class="g__userAvatar avatar mr-3"></v-img>
                        <a style="font-size: 35px" class="my-auto">{{ this.isAuthenticated ? `${this.user.given_name} ${this.user.family_name}` : "Sign In" }}</a>
                    </div>
                </div>
            </div>
            <!-- END Global Navigation -->

            <div class="d-flex justify-content-between" style="padding: 25px; padding-top: 0px;">
                <div>
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':true, 'mt-5':false}" @click="redirect('/?t=matches')" tonal color="#6847ED">Matches</v-chip> 
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':false, 'mt-5':false, 'ml-5':true}" @click="redirect('/?t=leader')" tonal color="#6847ED">Leaderboards</v-chip>
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':false, 'mt-5':false, 'ml-5':true}" @click="redirect('/?t=teams')" tonal color="#6847ED">Teams</v-chip>
                </div>
                <v-icon :icon="(!this.showMenu) ? 'mdi-menu' : 'mdi-close'" style="font-size: 50px" class="my-auto" @click="this.showMenu = !this.showMenu"></v-icon>
            </div>

            <!-- BEGIN User Menu -->
            <div :class="{'e__section':true, 'e__userMenu':true, 'active':(this.showMenu)}" v-if="this.showMenu">
                <!-- TODO: Possibly add extra pills here if other navigation items are needed -->
                <div class="e__bubble">
                    <div class="d-flex justify-content-between">
                        <h3 style="font-size: 40px; font-weight: 900;" class="my-auto">Welcome{{ this.isAuthenticated ? `, ${this.user.given_name} ${this.user.family_name}!` : "!" }}</h3>
                        <a style="font-size: 35px !important;" class="my-auto" @click="logout()" v-if="this.isAuthenticated">Sign Out</a>
                    </div>
                    <v-row class="mt-3">
                        <v-col cols="12">
                            <div :class="{'e__menuOption':true, 'active':(this.viewOption == 'myMatches')}" @click="changeView('myMatches')">
                                <v-icon icon="mdi-soccer"></v-icon> My Matches
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </div>
            <!-- END User Menu -->

            <!-- BEGIN Match Status -->
            <div class="g__navStatus mv">

                <!-- BEGIN Match Progress Bar -->
                <v-progress-linear
                    class="g__gameProgressBar"
                    v-model="this.game.progress"
                    color="#6847ED">
                </v-progress-linear>
                <!-- END Match Progress Bar -->

                <div class="d-flex justify-space-between">
                    
                    <!-- BEGIN Match Status Indicator -->
                    <div class="g__statusMessage">
                        <div class="g__gameTimer">{{ this.game.gameTimer }} <span class="g__gameSubTimer" v-if="!this.gameWaiting && ( this.matchInfo.gameTime.period == 0 || this.matchInfo.gameTime.period == 2 )">{{ this.game.addlTime }}</span></div>                       
                        <div class="d-flex align-start">
                            <div>
                                <div :class="{'g__halfIndicator':true, 'active':(this.matchInfo.gameTime.period == 0)}"></div> 
                                <span class="g__indicatorLabel" v-if="this.matchInfo.gameTime.period == 0">{{ this.game.periodName }}</span>
                                <span class="g__indicatorLabel" v-if="this.matchInfo.gameTime.period > 0"><strong>{{ this.game.firstHalfLength }}</strong></span>
                            </div>
                            <div>
                                <div :class="{'g__halfIndicator':true, 'halftime':true, 'active':(this.matchInfo.gameTime.period == 1)}"></div> 
                                <span class="g__indicatorLabel" v-if="this.matchInfo.gameTime.period == 1">{{ this.game.periodName }}</span>
                            </div>
                            <div>
                                <div :class="{'g__halfIndicator':true, 'active':(this.matchInfo.gameTime.period == 2)}"></div>
                                <span class="g__indicatorLabel" v-if="this.matchInfo.gameTime.period == 2">{{ this.game.periodName }}</span>
                                <span class="g__indicatorLabel" v-if="this.matchInfo.gameTime.period > 2"><strong>{{ this.game.secondHalfLength }}</strong></span>
                            </div>
                        </div>
                    </div>
                    <!-- END Match Status Indicator -->

                    <!-- BEGIN Team Logos -->
                    <div class="mv__navStatus_teams my-auto">
                        <img :src="(this.matchInfo.teams.team1.club.clubImage == null) ? 'https://images.vexels.com/media/users/3/134780/isolated/lists/f48f7caf77c310742b788d18b2743fa8-silhouette-emblem-shield.png' : this.matchInfo.teams.team1.club.clubImage" class="g__clubAvatar blue">
                        <img :src="vsIcon" class="vs_icon">
                        <img :src="(this.matchInfo.teams.team2.club.clubImage == null) ? 'https://images.vexels.com/media/users/3/134780/isolated/lists/f48f7caf77c310742b788d18b2743fa8-silhouette-emblem-shield.png' : this.matchInfo.teams.team2.club.clubImage" class="g__clubAvatar red">
                    </div>
                    <!-- END Team Logos -->

                </div>

            </div>
            <!-- END Match Status -->

        </div>
        <!-- END Nav Top -->

        <!-- BEGIN Match Content -->
        <div class="mv__matchContent">

            <!-- BEGIN Overall Score View -->
            <div class="mv__scoreBox overall">

                <div class="mv__scoreBox_inner">
                    <div class="title">
                        <span class="mv__contentLabel">Overall Score</span>
                    </div>

                    <v-row class="mt-2 mb-2">

                        <v-col cols=6 class="mv__teamScore" @click="redirect(`/team/${this.matchInfo.teams.team1.teamId}?from=${this.matchId}`)">
                            
                            <div class="mv__score" :key="this.matchInfo.match.team1.score">
                                <span class="g__gradientText blue">{{ this.matchInfo.match.team1.score }}</span>
                                <v-icon icon="mdi-crown" class="mv__leadingIndicator ml-3" v-if="this.matchInfo.match.team1.overallScore > this.matchInfo.match.team2.overallScore"></v-icon>
                            </div>

                            <v-chip class="mv__pkScore blue mb-3" v-if="this.matchInfo.match.team1.penaltyKickScore > 0 || this.matchInfo.match.team2.penaltyKickScore > 0">{{ this.matchInfo.match.team1.penaltyKickScore }}</v-chip>
                            <br v-if="this.matchInfo.match.team1.penaltyKickScore > 0 || this.matchInfo.match.team2.penaltyKickScore > 0">

                            <span class="g__gradientText blue mv__teamName ">{{ this.matchInfo.teams.team1.club.clubName }}<br>{{ this.matchInfo.teams.team1.league.leagueName }} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.ageDivision.toString().substr(2) : null }}</span>
                            <span class="mv__coachName">{{ (this.matchInfo.teams.team1.coach != null) ? this.matchInfo.teams.team1.coach.lastName : "" }}</span>

                        </v-col>    

                        <v-col cols=6 class="mv__teamScore" @click="redirect(`/team/${this.matchInfo.teams.team2.teamId}?from=${this.matchId}`)">

                            <div class="mv__score" :key="this.matchInfo.match.team2.score">
                                <span class="g__gradientText red">{{ this.matchInfo.match.team2.score }}</span>
                                <v-icon icon="mdi-crown" class="mv__leadingIndicator ml-3" v-if="this.matchInfo.match.team1.overallScore < this.matchInfo.match.team2.overallScore"></v-icon>
                            </div>

                            <v-chip class="mv__pkScore red mb-3" v-if="this.matchInfo.match.team1.penaltyKickScore > 0 || this.matchInfo.match.team2.penaltyKickScore > 0">{{ this.matchInfo.match.team2.penaltyKickScore }}</v-chip>
                            <br v-if="this.matchInfo.match.team1.penaltyKickScore > 0 || this.matchInfo.match.team2.penaltyKickScore > 0">

                            <span class="g__gradientText red mv__teamName ">{{ this.matchInfo.teams.team2.club.clubName }}<br>{{ this.matchInfo.teams.team2.league.leagueName }} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.ageDivision.toString().substr(2) : null }}</span>
                            <span class="mv__coachName">{{ (this.matchInfo.teams.team2.coach != null) ? this.matchInfo.teams.team2.coach.lastName : "" }}</span>

                        </v-col>

                    </v-row>
                </div>

            </div>
            <!-- END Ovearll Score View -->

            <div style="width: 100%" class="d-flex justify-content-between">
                <div class="mv__contentLabel events">Match Events</div>
            </div>

            <!-- BEGIN Match Events -->
            <div class="mv__eventBox" id="eventBox">

                <ul class="mt-1" v-if="this.loadEvents">

                    <!-- BEGIN Game Kickoff Event -->
                    <li>
                        <div class="mv__timeline">
                            <span class="circle main"></span>
                            <span class="line"></span>
                        </div>

                        <div class="mv__timeline content gameStart">
                            <span class="eventTitle">Game Kickoff</span>
                            <span class="eventTime">{{ this.momentUnix(this.matchInfo.gameTime.startTime).format("h:mm A") }}</span>
                        </div>
                    </li>
                    <!-- END Game Kickoff Event -->

                    <!-- BEGIN No Events Alert -->
                    <li v-if="this.matchInfo.match.events == null || this.matchInfo.match.events.length == 0">
                        <div class="mv__timeline">
                            <span class="circle"></span>
                            <span class="line"></span>
                        </div>

                        <div class="mv__timeline content noEvents">
                            <strong> <span style="font-size: 45px;">No Events Yet</span> </strong>
                            <span style="font-size: 35px;">Events will show up here when score keepers log them.</span>
                        </div>
                    </li>
                    <!-- END No Events Alert -->

                    <!-- BEGIN Events List -->
                    <li v-for="event in this.matchInfo.match.events" :id="event.eventID" @click="openOverview(event)">
                        <div class="mv__timeline">
                            <span :class="{'circle': true, 'blue':(event.team == 0), 'red':(event.team == 1), 'main':(event.eventType == 'PENALTY_KICK_PERIOD_INITIATED')}"></span>
                            <span class="line"></span>
                        </div>

                        <div class="mv__timeline content" :id="`${event.eventID}content`" v-if="event.eventType != 'PENALTY_KICK_PERIOD_INITIATED'">
                            <v-row class="content_container">
                                <v-col cols="2" class="player_image my-auto">
                                    <img :src="getPlayerInfo(event.team, event.playerId).userImage" class="g__playerAvatar">
                                </v-col>

                                <v-col cols="7" class="my-auto">
                                    <span class="mv__playerName">{{ getPlayerInfo(event.team, event.playerId).firstName }} {{ getPlayerInfo(event.team, event.playerId).lastName }}</span>
                                    <span class="mv__eventLabel">{{ getEventLabel(event.eventType) }}</span>
                                </v-col>

                                <v-col cols="3" class="pull_right my-auto">
                                    <span class="mv__gameTimeLabel">{{ event.gameTime }}</span>
                                </v-col>
                            </v-row>
                        </div>

                        <div class="mv__timeline content gameStart" :id="`${event.eventID}content`" v-if="event.eventType == 'PENALTY_KICK_PERIOD_INITIATED'">
                            <span class="eventTitle dmSans">Match has entered <span class="poppins">Penalty Kicks</span></span>
                            <span class="eventTime">{{ this.momentUnix(this.matchInfo.gameTime.startTime + (event.second*1e3)).format("h:mm A") }}</span>
                        </div>

                        <v-row v-if="event.eventType == 'GOAL' || event.eventType == 'OWN_GOAL' || event.eventType == 'PENALTY_KICK'">
                            <v-col cols="12" class="g__align_center my-auto">
                                <span class="mv__eventsThumbScore blue">{{ (event.gameTime == 'PK') ? event.score.team1PenaltyKicks : event.score.team1 }}</span> <span class="mv__eventsThumbScore red">{{ (event.gameTime == 'PK') ? event.score.team2PenaltyKicks : event.score.team2 }}</span>
                            </v-col>
                        </v-row>
                    </li>
                    <!-- END Events List -->

                </ul>

                <div class="mv__tip d-flex justify-space-between my-4" v-if="this.matchInfo.match.events.length > 0 && this.showTip && this.$cookies.get('showTip') != 'false'">
                    <div class="d-flex align-start">
                        <v-chip color="#6847ED" class="mv__tipChip mr-3">Tip</v-chip> 
                        <p class="my-auto">Tap an event to view that player's statistics!</p>
                    </div>
                    <v-icon icon="mdi-close" class="close_button my-auto" @click="this.$cookies.set('showTip', false, '30d'); this.showTip = false"></v-icon>
                </div>

                <center>
                    <p class="mv__eventsEnd mt-1">You have reached the end of match events.</p>
                </center>

            </div>
            <!-- END Match Events -->

        </div>
        <!-- END Match Content-->

        <!-- BEGIN Footer -->
        <div class="mv__footer">
            <v-row class="rowContainer">

                <v-col cols="6" class="pull_left my-auto">
                    <v-chip
                        class="mv__statusIndicator ml-2 mt-0"
                        :color="getMatchStatus('color')">
                        <div :class="{'mv__statusPulse':true, 'spinner-grow': true, 'text-success': (this.connectionState == 0), 'text-danger': (this.connectionState == 2 || this.connectionState == 3), 'text-warning': (this.connectionState == 1), 'mr-4':true}" role="status" v-if="this.matchInfo.gameTime.period < 4"></div>
                        {{ getMatchStatus('message') }}
                    </v-chip>

                    <v-chip
                        class="mv__statusIndicator ml-3"
                        color="#a6a6a6"
                        v-if="this.matchInfo.gameTime.period != 4">
                        <v-icon icon="mdi-eye" class="mr-3"></v-icon>
                        {{ this.viewerCount }}
                    </v-chip>
                </v-col>

                <v-col cols="6" class="my-auto">
                    <button class="e__action small gray" @click="copyLink()" style="padding: 10px 40px 10px 40px !important; font-size: 33px !important; width: 350px !important;">Copy Link</button>
                </v-col>

            </v-row>
        </div>
        <!-- END Footer -->

    </div>
    <!-- END Main Container -->

</template>

<script>
import '../../assets/match.css';
import logo from '../../assets/images/playmaker.svg';
import logoGray from '../../assets/images/playmaker-gray.svg';
import vsIcon from '../../assets/images/vs.svg';
import unknownProfile from '../../assets/images/user.jpg';
import { useAuth0 } from '@auth0/auth0-vue';

export default {
    data() {
        const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();
        return {
            loading: true,
            loadEvents: false,
            matchId: location.pathname.substring(7).replace("/", ""),
            rootingTeam: null,
            connectionIssueDialog: false,
            teamSurveyDialog: false,
            playerInfoDialog: false,
            hostRatingDialog: false,
            hostRatingAlert: false,
            hostRatingSubmitted: false,
            hostRating: 0,
            overview: {
                event: null,
                stats: null
            },
            game: {
                gameTimer: "00:00",
                gameSubTimer: "00",
                addlTime: "",
                progress: 0,
                periodName: "1st Half",
                firstHalfLength: "",
                secondHalfLength: ""
            },
            team1Scores: {
                'YELLOW_CARD': 0,
                'RED_CARD': 0,
            },
            team2Scores: {
                'YELLOW_CARD': 0,
                'RED_CARD': 0,
            },
            gameWaiting: false,
            statusMessage: "Initializing...",
            loadingMessage: "Fetching game data...",
            matchInfo: null,
            showTip: true,
            showMenu: false,
            connectionState: 0,
            viewerCount: 0,
            logo,
            logoGray,
            unknownProfile,
            vsIcon,
            user,
            isAuthenticated,
            isLoading,
            login: () => {
                loginWithRedirect();
            },
            logout: () => {
                logout({ returnTo: window.location.origin });
            }
        }
    },
    async mounted() {
        Pusher.logToConsole = true;
        this.rootingTeam = this.$cookies.get(`rootingTeam-${this.matchId}`);
        this.matchInfo = await this.$store.dispatch('match/getMatchById', {
            matchId: this.matchId
        });
        this.initPlayerList();
        this.initPusherConnection();
        setTimeout(() => { 
            this.initGame(); 
            this.teamSurveyDialog = (this.matchInfo.state > 2 && this.matchInfo.gameTime.period < 4 && this.rootingTeam == null);
            setTimeout(() => { 
                $("#eventBox").css("max-height", `${Math.floor($("#eventBox").outerHeight())}px`);
                this.loadEvents = true;
            }, 100);
            setTimeout(() => { this.updateEvents(); }, 150);
        }, 500);
        this.loading = false;
    },
    created() {
        document.addEventListener("visibilitychange", this.handleVisibilityChange);
    },
    methods: {
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        pad(num) {
            return ("0" + parseInt(num)).substr(-2);
        },
        setRootingTeam(team) {
            this.rootingTeam = team;
            this.$cookies.set(`rootingTeam-${this.matchId}`, team, '30d');
            this.teamSurveyDialog = false;
        },
        initGame() {
            let now = new Date();
            let start = new Date(this.matchInfo.gameTime.startTime);
            if(now < start) {
                this.initCountdown();
            } else {
                if( this.matchInfo.match.team1 == null || !("score" in this.matchInfo.match.team1)) {
                    this.matchInfo.match.team1 = { score: 0 };
                }
                if( this.matchInfo.match.team2 == null || !("score" in this.matchInfo.match.team2)) {
                    this.matchInfo.match.team2 = { score: 0 };
                }
                this.gameWaiting = false;
                $("#initialLoader").addClass("mv__slideout");
                this.initGameTimer();
                this.calcEventTypes();
                this.updateEvents();
            }
        },
        initCountdown() {
            let now = new Date();
            let start = new Date(this.matchInfo.gameTime.startTime);
            if(now < start) {
                let remain = ((start - now) / 1000);
                this.game.gameTimer = `${this.pad(Math.trunc( (remain / 60) / 60 ) % 60)}:${this.pad(Math.trunc(remain / 60) % 60)}:${this.pad(remain % 60)}`;
                this.loadingMessage = "Match will begin in";
                this.gameWaiting = true;
                setTimeout(() => { this.initCountdown() }, 1000);
            } else {
                $("#initialLoader").addClass("mv__slideout");
                this.initGame();
            }
        },
        initGameTimer() {
            let now = new Date();
            let start = new Date(this.matchInfo.gameTime.startTime);
            let remain = ((now - start) / 1000);
            let gmm = null;
            let addl = null;
            if(now > start) {
                this.teamSurveyDialog = (this.matchInfo.state > 2 && this.matchInfo.gameTime.period < 4 && this.rootingTeam == null);
                switch(this.matchInfo.gameTime.period) {
                    // First half
                    case 0:
                        this.game.gameTimer = `${Math.trunc(remain / 60)}:${this.pad(remain % 60)}`;
                        this.game.progress = Math.floor((remain/this.matchInfo.gameTime.halfLength) * 100);
                        this.game.periodName = "1st Half";
                        if(remain >= this.matchInfo.gameTime.halfLength) {
                            addl = Math.floor( (remain / 60) - (this.matchInfo.gameTime.halfLength/60) ) ;
                            gmm = this.matchInfo.gameTime.halfLength/60;
                            this.game.gameSubTimer = `${gmm}'+${addl}`;
                            this.game.addlTime = `+${addl}`;
                        } else {      
                            gmm = Math.floor(remain / 60);
                            this.game.gameSubTimer = `${gmm}'`;
                            this.game.addlTime = "";
                        }
                        break;
                    // Halftime
                    case 1:
                        this.game.gameTimer = `${Math.trunc( (remain-this.matchInfo.gameTime.firstHalfLength) / 60)}:${this.pad( (remain-this.matchInfo.gameTime.firstHalfLength) % 60)}`;
                        this.game.progress = Math.floor(( (remain-this.matchInfo.gameTime.firstHalfLength)/this.matchInfo.gameTime.halftimeLength) * 100);
                        this.game.periodName = "Halftime";
                        this.game.gameSubTimer = "";
                        this.game.addlTime = "";
                        break;
                    // Second Half
                    case 2:
                        this.game.gameTimer = `${Math.trunc( ((remain-(this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength)) + this.matchInfo.gameTime.halfLength) / 60)}:${this.pad(  ((remain-(this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength)) + this.matchInfo.gameTime.halfLength) % 60)}`;
                        this.game.progress = Math.floor(( (remain-(this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength))/this.matchInfo.gameTime.halfLength) * 100);
                        this.game.periodName = "2nd Half";
                        if(remain >= (this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.halfLength )) {
                            addl = Math.floor( (remain / 60) - ((this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.halfLength)/60) ) ;
                            gmm = Math.floor( (this.matchInfo.gameTime.halfLength*2)/60);
                            this.game.gameSubTimer = `${gmm}'+${addl}`;
                            this.game.addlTime = `+${addl}`;
                        } else {
                            gmm = Math.floor( ((remain - this.matchInfo.gameTime.actualHalftimeLength - this.matchInfo.gameTime.firstHalfLength)+this.matchInfo.gameTime.halfLength) / 60);
                            this.game.gameSubTimer = `${gmm}'`;
                            this.game.addlTime = "";
                        }
                        break;
                    // Penalty Kicks
                    case 3: 
                        this.game.periodName = "";
                        this.game.gameSubTimer = "";
                        this.game.addlTime = "";
                        this.game.gameTimer = "Penalty Kicks";
                        this.game.progress = 100;
                        break;
                    // Game Finished
                    case 4: 
                        this.game.gameFinished = true;
                        this.game.periodName = "";
                        this.game.gameSubTimer = "";
                        this.game.addlTime = "";
                        this.game.gameTimer = "Final Score";
                        this.game.progress = 100;
                        break;
                }
                if(this.matchInfo.gameTime.period > 0) {
                    if(this.matchInfo.gameTime.firstHalfLength > this.matchInfo.gameTime.halfLength) {
                        this.game.firstHalfLength = `${this.matchInfo.gameTime.halfLength/60}'+${Math.floor( (this.matchInfo.gameTime.firstHalfLength / 60) - (this.matchInfo.gameTime.halfLength/60) )}`;
                    } else {
                        this.game.firstHalfLength = `${this.matchInfo.gameTime.halfLength/60}'`;
                    }
                }
                if(this.matchInfo.gameTime.period > 2) {
                    if(this.matchInfo.gameTime.secondHalfLength > this.matchInfo.gameTime.halfLength) {
                        this.game.secondHalfLength = `${this.matchInfo.gameTime.halfLength/60}'+${Math.floor( (this.matchInfo.gameTime.secondHalfLength / 60) - (this.matchInfo.gameTime.halfLength/60) )}`;
                    } else {
                        this.game.secondHalfLength = `${this.matchInfo.gameTime.halfLength/60}'`;
                    }
                }
            }
            setTimeout(() => { this.initGameTimer(); }, 1000);
        },
        calcEventTypes() {
            this.team1Scores = {
                'YELLOW_CARD': 0,
                'RED_CARD': 0,
            };
            this.team2Scores = {
                'YELLOW_CARD': 0,
                'RED_CARD': 0,
            }
            this.matchInfo.match.events.forEach( (event) => {
                if(event.team == 0) {
                    try { this.team1Scores[event.eventType] += 1 } catch(e) {}
                } else {
                    try { this.team2Scores[event.eventType] += 1 } catch(e) {}
                }
            });
        },
        updateEvents() {
            this.matchInfo.match.events.forEach( (event) => {
                $(`#${event.eventID}`).removeClass("fade-in");
                $(`#${event.eventID}content`).removeClass("mv__ripple");
            });     
            try {
                var latest = this.matchInfo.match.events[this.matchInfo.match.events.length-1];
                $(`#${latest.eventID}`)[0].scrollIntoView({behavior: 'smooth'});
                $(`#${latest.eventID}`).removeClass("fade-in");
                if(latest.eventType != 'PENALTY_KICK_PERIOD_INITIATED') 
                    $(`#${latest.eventID}content`).addClass("mv__ripple");
            } catch(e) { }
        },
        handleVisibilityChange(e) {
            if(this.matchInfo.gameTime.period != 4 && !document.hidden)                    
                location.reload();
        },
        async openOverview(event) {
            if(event.playerId != undefined && event.playerId != null) {
                this.overview.stats = await this.$store.dispatch('player/getPlayerStatsById', {
                    playerId: event.playerId
                });
                this.overview.event = event;
                this.playerInfoDialog = true;
            }
        },
        getPlayerInfo(team, id) {
            return this.matchInfo.teams[`team${team+1}`].players.find(p => ('playerId' in p) ? (p.playerId == id) : (p.userId == id));
        },
        getEventLabel(eventType) {
            return (eventType == "GOAL") ? "scored a goal" : (eventType == "FOUL") ? "received a foul" : (eventType == "YELLOW_CARD") ? "received a Yellow Card" : (eventType == "RED_CARD") ? "received a Red Card" : (eventType == "EJECTION") ? "was ejected from the game" : (eventType == "PENALTY_KICK") ? "scored a goal, penalty kick" : (eventType == "OWN_GOAL") ? "scored an own goal" : (eventType == "HEADER_GOAL") ? "scored a goal, header goal" : "";
        },
        getMatchStatus(type) {
            return (type == 'color') ? ((this.matchInfo.gameTime.period == 4) ? '#6847ed' : (this.connectionState == 0) ? 'green' : (this.connectionState == 1) ? '#f2b90d' : 'red') : ((this.matchInfo.gameTime.period < 4) ? this.statusMessage : 'Completed Match');
        },
        initPlayerList() {
            if(this.matchInfo.teams.team1.coach != null) { this.matchInfo.teams.team1.players.push(this.matchInfo.teams.team1.coach); }
            if(this.matchInfo.teams.team1.assistantCoaches != null) { this.matchInfo.teams.team1.assistantCoaches.forEach( (coach) => this.matchInfo.teams.team1.players.push(coach) ); }
            if(this.matchInfo.teams.team2.coach != null) { this.matchInfo.teams.team2.players.push(this.matchInfo.teams.team2.coach); } 
            if(this.matchInfo.teams.team2.assistantCoaches) { this.matchInfo.teams.team2.assistantCoaches.forEach( (coach) => this.matchInfo.teams.team2.assistantCoaches.push(coach) ); }
            if(!Array.isArray(this.matchInfo.match.events)) { this.matchInfo.match.events = []; }
            if(this.matchInfo.match.team1 == null || !("score" in this.matchInfo.match.team1)) {
                this.matchInfo.match.team1 = { score: 0 }
            }
            if(this.matchInfo.match.team2 == null || !("score" in this.matchInfo.match.team2)) {
                this.matchInfo.match.team2 = { score: 0 }
            }
        },
        convertEventObj(event) {
            var data = {
                eventID: event.EventID,
                eventType: event.EventType,
                gameTime: event.GameTime,
                second: event.Second,
                team: event.Team,
                playerId: event.PlayerId
            };
            if('Score' in event && event.Score != null) {
                data['score'] = {
                    team1: event.Score.Team1,
                    team2: event.Score.Team2,
                    team1Overall: event.Score.Team1Overall,
                    team2Overall: event.Score.Team2Overall,
                    team1PenaltyKicks: event.Score.Team1PenaltyKicks,
                    team2PenaltyKicks: event.Score.Team2PenaltyKicks
                };
            }
            return data;
        },
        initPusherConnection() {
            if(this.matchInfo.gameTime.period < 4) {
                var pusher = new Pusher('68ee48eaf887ec8b4684', {
                    cluster: 'us3'
                });
                var channel = pusher.subscribe(this.matchId);
                pusher.connection.bind("initialized", () => {
                    this.connectionState = 0;
                    this.statusMessage = "Initializing...";
                    this.loadingMessage = "Initializing real-time connection...";
                });
                pusher.connection.bind("connecting", () => {
                    this.connectionState = 1;
                    this.statusMessage = "Connecting...";
                    this.loadingMessage = "Connecting...";
                });
                pusher.connection.bind("connected", () => {
                    this.connectionState = 2;
                    this.statusMessage = "Live Match";
                    this.loadingMessage = "Connection established";
                });
                pusher.connection.bind("unavailable", () => {
                    this.connectionState = 3;
                    this.statusMessage = "Disconnected";
                    this.loadingMessage = "Unable to connect";
                    this.connectionIssueDialog = true;
                });
                channel.bind('pusher:subscription_count', (data) => {
                    this.viewerCount = data.subscription_count;
                });
                channel.bind('GameStart', (data) => {
                    location.reload();
                });
                channel.bind('ResetGame', (data) => {
                    location.reload();
                });
                channel.bind('Event', (data) => {
                    let eventData = this.convertEventObj(data.Event);

                    if(this.matchInfo.match.events == null)
                        this.matchInfo.match.events = [];

                    let eventExists = this.matchInfo.match.events.find(item => item.eventID == data.Event.EventID) !== undefined;

                    if(!eventExists) 
                        this.matchInfo.match.events.push(eventData);
            
                    if(data.Event.Score != undefined && data.Event.Score != null) {
                        this.matchInfo.match.team1.score = data.Event.Score.Team1;
                        this.matchInfo.match.team2.score = data.Event.Score.Team2;
                        this.matchInfo.match.team1.overallScore = data.Event.Score.Team1Overall;
                        this.matchInfo.match.team2.overallScore = data.Event.Score.Team2Overall;
                        this.matchInfo.match.team1.penaltyKickScore = data.Event.Score.Team1PenaltyKicks;
                        this.matchInfo.match.team2.penaltyKickScore = data.Event.Score.Team2PenaltyKicks;
                    }
                    this.calcEventTypes();
                    setTimeout(() => { this.updateEvents(); }, 50);
                });
                channel.bind('HalfLength', (data) => {
                    this.matchInfo.gameTime.halfLength = data.HalfLength;
                });
                channel.bind('HalftimeLength', (data) => {
                    this.matchInfo.gameTime.halftimeLength = data.HalftimeLength;
                });
                channel.bind('PeriodChange', (data) => {
                    this.matchInfo.gameTime.period = data.Period;
                    switch(data.Period) {
                        case 1:
                            this.game.periodName = "Halftime";
                            break;
                        case 2:
                            this.game.periodName = "2nd Half";
                            break;
                        case 3:
                            this.game.gameTimer = "Penalty Kicks";
                            this.game.gameSubTimer = "PK";
                            this.game.periodName = "";
                            this.game.addlTime = "";
                            break;
                        case 4:
                            this.game.gameTimer = "Final Score";
                            this.game.gameFinished = true;
                            this.game.gameSubTimer = "";
                            this.game.periodName = "";
                            break;
                    }
                });
                channel.bind('FirstHalfLength', (data) => {
                    this.matchInfo.gameTime.firstHalfLength = data.FirstHalfLength;
                });
                channel.bind('SecondHalfLength', (data) => {
                    this.matchInfo.gameTime.secondHalfLength = data.SecondHalfLength;
                });
                channel.bind('ActualHalftimeLength', (data) => {
                    this.matchInfo.gameTime.actualHalftimeLength = data.ActualHalftimeLength;
                });
                channel.bind('GameEnd', (data) => {
                    this.game.gameFinished = true;
                    this.game.periodName = "";
                    this.game.gameSubTimer = "";
                    this.game.gameTimer = "Final Score";
                    this.hostRatingDialog = true;
                });
                channel.bind('UpdateEvent', (data) => {
                    this.matchInfo.match.events = [];
                    data.Event.Events.forEach( (matchEvent) => {
                        this.matchInfo.match.events.push(this.convertEventObj(matchEvent));
                    });
                    this.matchInfo.match.team1.score = data.Event.Team1.Score;
                    this.matchInfo.match.team2.score = data.Event.Team2.Score;
                    this.matchInfo.match.team1.overallScore = data.Event.Team1.OverallScore;
                    this.matchInfo.match.team2.overallScore = data.Event.Team2.OverallScore;
                    this.matchInfo.match.team1.penaltyKickScore = data.Event.Team1.PenaltyKickScore;
                    this.matchInfo.match.team2.penaltyKickScore = data.Event.Team2.PenaltyKickScore;
                    this.calcEventTypes();
                });
                channel.bind('DeleteEvent', (data) => {
                    this.matchInfo.match.events = [];
                    data.Event.Events.forEach( (matchEvent) => {
                        this.matchInfo.match.events.push(this.convertEventObj(matchEvent));
                    });
                    this.matchInfo.match.team1.score = data.Event.Team1.Score;
                    this.matchInfo.match.team2.score = data.Event.Team2.Score;
                    this.matchInfo.match.team1.overallScore = data.Event.Team1.OverallScore;
                    this.matchInfo.match.team2.overallScore = data.Event.Team2.OverallScore;
                    this.matchInfo.match.team1.penaltyKickScore = data.Event.Team1.PenaltyKickScore;
                    this.matchInfo.match.team2.penaltyKickScore = data.Event.Team2.PenaltyKickScore;
                    this.calcEventTypes();
                });
            }
        },
        async submitHostRating() {
            if(this.hostRating > 0) {
                var response = await this.$store.dispatch('user/submitHostRating', {
                    hostId: this.matchInfo.owner.userID,
                    matchId: this.matchId,
                    rating: this.hostRating
                });
                if(response)
                    this.hostRatingSubmitted = true;
                else    
                    this.hostRatingDialog = false;
            } else { this.hostRatingAlert = true; }
        },
        copyLink() {
            navigator.clipboard.writeText(`https://alviva.live/${this.matchId}`);
        },
        redirect(location) {
            window.location.href = location;
        }
    }
}
</script>