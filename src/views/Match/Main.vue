<template>

    <head>
        <meta name="viewport" content="width=device-width,height=device-height,initial-scale=0.4,maximum-scale=0.4,user-scalable=no">
    </head>

    <v-progress-linear
        class="g__loader"
        indeterminate
        v-if="this.loading"
    ></v-progress-linear>

    <!-- BEGIN Main Container -->
    <div class="e__container" v-if="!this.loading">

        <!-- BEGIN Nav Top -->
        <div class="g__navTop">

            <div class="g__topGradient"></div>

            <!-- BEGIN Global Navigation -->
            <div class="g__navHead">
                <div class="d-flex justify-content-between" style="width: 100%;">
                    <div class="my-auto">
                        <v-img :src="logo" width="275"></v-img>
                    </div>
                    <div class="e__signIn d-flex justify-content-between my-auto" @click="this.isAuthenticated ? changeView('myMatches') : login()">
                        <v-img :src="this.isAuthenticated ? this.user.picture : unknownProfile" class="g__userAvatar avatar mr-3"></v-img>
                        <a style="font-size: 35px" class="my-auto">{{ this.isAuthenticated ? `${this.user.given_name} ${this.user.family_name}` : "Sign In" }}</a>
                    </div>
                </div>
            </div>
            <!-- END Global Navigation -->

            <!-- BEGIN Nav Pills -->
            <div class="d-flex justify-content-between" style="padding: 25px; padding-top: 0px;">
                <div>
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'matches'), 'mt-5':false}" @click="changeView('matches')" tonal color="#6847ED">Matches</v-chip> 
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'leader'), 'mt-5':false, 'ml-5':true}" @click="changeView('leader')" tonal color="#6847ED">Leaderboards</v-chip>
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'teams'), 'mt-5':false, 'ml-5':true}" @click="changeView('teams')" tonal color="#6847ED">Teams</v-chip>
                </div>
                <v-icon :icon="(!this.showMenu) ? 'mdi-menu' : 'mdi-close'" style="font-size: 50px" class="my-auto" @click="this.showMenu = !this.showMenu"></v-icon>
            </div>
            <!-- END Nav Pills -->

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
                            <div :class="{'e__menuOption':true, 'active':(this.viewOption == 'myMatches')}" @click="changeView('myMatches'); this.showMenu = false;">
                                <v-icon icon="mdi-soccer"></v-icon> My Matches
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </div>
            <!-- END User Menu -->

        </div>
        <!-- END Nav Top -->

        <div id="top"></div>

        <!-- BEGIN Matches Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'matches')}" v-if="this.viewOption == 'matches'">
            
            <!-- BEGIN Featured Matches-->
            <div class="e__featured mb-5">
                <h1 class="e__label mb-5">Featured Matches</h1>
                <div class="e__matchScroll">
                    <div class="e__featuredBox mr-5" v-for="match in ((this.upcoming.results.length > 0) ? this.upcoming.results[0].matches : this.completed.results[0].matches)" @click="openMatch(match.matchID)">
                        
                        <div class=flex>
                            <div class="container">
                                <p class="f__live" v-if="match.state == 3 && match.period < 4 && Date.now() > match.startTime">LIVE</p>
                                <p class="f__spacer" v-if="match.state != 3">.</p>

                                <h5 class="f__date">{{ momentUnix(match.startTime).format("MMMM Do") }}</h5>
                                <h1 class="f__time">{{ getMatchTime(match) }}</h1>

                                <img class="g__clubAvatar inline blue" :src="match.teams.team1.clubImage">
                                <img class="vs_icon" :src="vsIcon">
                                <img class="g__clubAvatar inline red" :src="match.teams.team2.clubImage">

                                <div class="e__statusBubble mt-8">
                                    {{ getMatchStatus(match, 'featured') }}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <!-- END Featured Matches -->

            <!-- BEGIN Announcement Box -->
            <div class="e__announcement" v-if="this.showAlert && this.$cookies.get('leaderboardAlert') != 'false'">

                <div class="d-flex justify-space-between">
                    <h2 class="header_text my-auto">Interested in leading players?</h2>
                    <v-icon icon="mdi-close" class="close_button my-auto" @click="this.$cookies.set('leaderboardAlert', false, '30d'); this.showAlert = false"></v-icon>
                </div>

                <p class="body_text mt-2">View league-wide leading players in the new Player Leaderboard section.</p>
                <button class="e__action mt-3" @click="changeView('leader')">Show Me</button>

            </div>
            <!-- END Announcement Box -->

            <!-- BEGIN Recaps -->
            <div>
                <h1 class="e__label mb-5 mt-8">Recaps <span style="color: #d3d3d3; font-weight: 200;">&bull; {{ this.recaps.results.length - this.viewed.length }} unseen</span></h1>
                <div class="e__matchScroll">
                    <div v-for="recap in this.recaps.results" :class="{'my-auto':true, 'e__recap':true, 'live': (recap.period < 4), 'empty':(this.viewed.includes(recap.recapID)), 'mr-5':true}">
                        <img :src="(recap.thumbImage == null) ? 'https://images.vexels.com/media/users/3/134780/isolated/lists/f48f7caf77c310742b788d18b2743fa8-silhouette-emblem-shield.png' : recap.thumbImage" class="e__recapAvatar" @click="redirect(`/recap/${recap.recapID}`)">
                    </div>                    
                </div>
                <!-- <hr class="my-8" style="background-color: #d3d3d3; height: 3px;"> -->
            </div>
            <!-- END Recaps -->

            <!-- BEGIN Matches List View -->
            <div class="e__matchesContainer">
                
                <!-- BEGIN Search -->
                <p class="s__title mt-5">Search by Team(s)</p>
                <v-combobox
                    class="s__box pa-2"
                    :items="this.teams.results"
                    item-title="teamName" item-value="teamID"
                    v-model="searchTeams"
                    @update:modelValue="performSearch()"
                    :menu-props="{'maxHeight': 500}"
                    multiple chips>

                    <template v-slot:chip="{ props, item }">
                        <v-chip class="s__chip mr-3 mb-3" v-bind="props" tonal>
                            <v-avatar class="s__avatar mr-4" left>
                                <v-img :src="item.raw.clubImage"></v-img>
                            </v-avatar>
                            {{ item.raw.teamName }}
                        </v-chip>
                    </template>

                    <template v-slot:item="{ props, item }">
                        <div class="s__item d-flex" v-bind="props">
                            <v-avatar class="s__item_avatar mr-4" left>
                                <v-img :src="item.raw.clubImage"></v-img>
                            </v-avatar>
                            <h2 class="my-auto">{{ item.raw.teamName }}</h2>
                        </div>
                    </template>

                </v-combobox>
                <div class="s__footer mt-3">Filter by a maximum of 2 teams.</div>
                <!-- END Search -->

                <!-- BEGIN View Tabs -->
                <v-row class="mt-10 mb-5" style="position: sticky !important; background: white; top: 265px !important; z-index: 981 !important;">
                    <v-col cols="6" class="g__nomp">
                        <div :class="{'e__matchTab':true, 'active':(this.sortOption == 'upcoming')}" @click="changeTabs(0)">
                            Live Matches
                        </div>
                    </v-col>
                    <v-col cols="6" class="g__nomp">
                        <div :class="{'e__matchTab':true, 'active':(this.sortOption == 'completed')}" @click="changeTabs(1)">
                            Completed Matches
                        </div>
                    </v-col>
                </v-row>
                <!-- END View Tabs -->

                <!-- BEGIN List -->
                <div class="e__matchList" v-for="day, index in this.displayMatches.results">

                    <!-- BEGIN Create Match Announcement -->
                    <div class="e__matchesContainer" v-if="index % 2 == 0 && index > 0">

                        <h1 class="mt-15" style="font-size: 52px; font-weight: 800;">Share the Excitement</h1>
                        <h2 class="mb-5" style="font-size: 48px;">Host a match and let friends & family <br> tune in to the action <strong style="color: red;"> <div class="spinner-grow text-danger mb-1"></div> live</strong>!</h2>

                        <button class="e__action block mt-3 mb-15" @click="changeView('myMatches')">Host a Match <v-progress-circular class="ml-3 mb-2" indeterminate v-if="this.loadingUserMatches"></v-progress-circular> </button> 

                    </div>
                    <!-- END Create Match Announcement -->

                    <!-- BEGIN Date -->
                    <div class="e__matchDate_container">
                        <h1 class="e__matchDate">{{ day.date }}</h1>
                    </div>
                    <!-- END Date -->

                    <!-- BEGIN Matches -->
                    <div v-for="match, index in day.matches">

                        <div class="e__match" @click="openMatch(match.matchID)">
                            <div class="d-flex justify-content-between">
                                <div class="team1 my-auto">
                                    <p :class="{'teamName':true, 'e__highlight_blue':(this.teamArray.includes(match.teams.team1.teamId))}">{{ match.teams.team1.teamName }}</p>
                                    <p class="coachName">{{ match.teams.team1.coachLastName }}</p>
                                </div>
                                <div class="e__score" v-if="match.state >= 3 && match.startTime < new Date()" :key="match.teams.team1.score"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore > match.teams.team2.overallScore || match.teams.team1.score > match.teams.team2.score"></v-icon>{{ match.teams.team1.score }} <v-chip class="mv__pkScore blue mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team1.penaltyKickScore }}</v-chip></div>
                            </div>
                            <div class="d-flex justify-content-between mt-3">
                                <div class="team2 my-auto">
                                    <p :class="{'teamName':true, 'e__highlight_red':(this.teamArray.includes(match.teams.team2.teamId))}">{{ match.teams.team2.teamName }}</p>
                                    <p class="coachName">{{ match.teams.team2.coachLastName }}</p>
                                </div>
                                <div class="e__score" v-if="match.state >= 3 && match.startTime < new Date()" :key="match.teams.team2.score"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore < match.teams.team2.overallScore || match.teams.team1.score < match.teams.team2.score"></v-icon>{{ match.teams.team2.score }} <v-chip class="mv__pkScore red mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team2.penaltyKickScore }}</v-chip></div>
                            </div>
                            <div class="mt-5">
                                <v-row>
                                    <v-col cols="1">
                                        <div :class="{'g__indicator':true, 'period':(getMatchStatus(match, 'list') == 'Waiting to Start')}"></div>
                                    </v-col>
                                    <v-col cols="4">
                                        <div :class="{'g__indicator':true, 'half':(getMatchStatus(match, 'list') == 'In First Half')}"></div>
                                    </v-col>
                                    <v-col cols="1">
                                        <div :class="{'g__indicator':true, 'halftime':(getMatchStatus(match, 'list') == 'In Halftime')}"></div>
                                    </v-col>
                                    <v-col cols="4">
                                        <div :class="{'g__indicator':true, 'half':(getMatchStatus(match, 'list') == 'In Second Half')}"></div>
                                    </v-col>
                                    <v-col cols="1">
                                        <div :class="{'g__indicator':true, 'pk':(getMatchStatus(match, 'list') == 'In Penalty Kicks')}"></div>
                                    </v-col>
                                    <v-col cols="1">
                                        <div :class="{'g__indicator':true, 'period':(getMatchStatus(match, 'list') == 'Game Finished')}"></div>
                                    </v-col>
                                </v-row>
                                <div class="d-flex justify-content-between mt-3">
                                    <div class="my-auto">
                                        <p class="e__matchLocation" style="margin: 0;"><strong>{{ (match.venueName) ? match.venueName : "Unknown Venue" }}</strong></p>
                                        <p class="e__matchLocation" style="margin: 0;">{{ (match.venueNumber) ? match.venueNumber : "Unknown Field" }} &bull; {{ getMatchTime(match) }}</p>
                                    </div>
                                    <p style="margin: 0px; font-weight: 600; font-size: 38px; color: #808080 !important;" class="my-auto"><div class="spinner-grow text-danger mr-2" v-if="!['Waiting to Start', 'Game Finished'].includes(getMatchStatus(match, 'list'))"></div> {{ getMatchStatus(match, 'list') }}</p>
                                </div>
                            </div>
                            
                        </div>

                        <div class="e__matchInfo d-flex justify-content-between">
                            <div>
                                <div class="d-flex justify-content-start">
                                    <v-img :src="match.owner.userImage" class="g__matchAvatar my-auto"></v-img>
                                    <div class="ml-5 my-auto">
                                        <p class="m-0" style="font-size: 35px; font-weight: 600;">{{ match.owner.firstName}} {{ match.owner.lastName }}</p>
                                        <div class="d-flex justify-content-start">
                                            <v-icon icon="mdi-octagram" :color="(match.owner.hostRating != null) ? '#6847ed' : '#d7d7d7'" style="font-size: 40px" class="my-auto mr-2"></v-icon>
                                            <div class="my-auto" style="font-size: 30px; ">
                                                <p style="margin: 0 !important; font-weight: 600; display: inline-block">{{ (match.owner.hostRating != null) ? match.owner.hostRating : "Unrated" }}</p> 
                                                <a href="#" class="ml-2">What's this?</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <v-menu>
                                <template v-slot:activator="{ props }">
                                    <v-icon class="e__dots my-auto" icon="mdi-dots-vertical" v-bind="props"></v-icon>
                                </template>
                                <div class="e__matchMenu">
                                    <div class="d-flex justify-content-between" @click="copyLink(`https://alviva.live/${match.matchID}`)">
                                        <span>Copy Shareable Link</span>
                                        <v-icon icon="mdi-link-variant" class="mr-2" color="#AC97FF"></v-icon>
                                    </div>
                                    <small class="e__menuFooter">Match ID: {{ match.matchID }}</small>
                                </div>
                            </v-menu>
                        </div>

                        <hr style="border: 2px solid #b3b3b3; margin-top: 25px;" v-if="day.matches.length > 1 && index != day.matches.length - 1">

                    </div>
                    <!-- END Matches -->

                </div>
                <!-- END List -->

                <!-- BEGIN Indicators -->
                <div class="e__center">
                    
                    <!-- BEGIN List Loading -->
                    <v-progress-circular
                        size=75
                        color="primary"
                        class="e__centered mt-5"
                        indeterminate
                        v-if="Object.keys(this.displayMatches).length == 0"
                    ></v-progress-circular>
                    <!-- END List Loading -->

                    <!-- BEGIN No Results -->
                    <div class="e__centered e__noResult" v-if="Object.keys(this.displayMatches).length > 0 && this.displayMatches.results.length == 0">
                        <v-icon icon="mdi-creation" style="font-size: 100px" color="gray" class="mb-8"></v-icon> <br>
                        <div style="width: 600px">
                            No upcoming matches available to display.
                        </div>
                    </div>
                    <!-- END No Results -->

                    <!-- BEGIN Load More -->
                    <button class="e__centered e__loadMore mt-15" v-if="this.displayMatches.hasMore" @click="loadMore(0, this.sortOption)">Load More</button>
                    <!-- END Load More -->

                </div>
                <!-- END Indicators -->

            </div>
            <!-- END Matches List View -->

        </div>
        <!-- END Matches Section -->

        <!-- BEGIN Leaderboard Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'leader')}" v-if="this.viewOption == 'leader'">

            <!-- BEGIN Leaderboard Header -->
            <div class="e__leaderboardHeader mb-7">
                <h1 class="e__leaderTitle">Player Leaderboard</h1>
                <p class="e__leaderSubTitle">Leading players by metric type</p>

                <v-autocomplete
                    class="s__box pa-2 mt-5"
                    v-model="playerLeaderOption"
                    :items="[ {option: 'Goals', value: 'Goals'}, {option: 'Penalty Kicks', value: 'PenaltyKicks'} ]"
                    item-title="option" item-value="value"
                    @update:modelValue="updateLeaderboard()"
                    :menu-props="{'maxHeight': 500, 'font-size': '30px !important'}"
                    chips>

                    <template v-slot:chip="{ props, item }">
                        <h2 v-bind="props">{{item.raw.option}}</h2>
                    </template>

                    <template v-slot:item="{ props, item }">
                        <div class="s__option" v-bind="props">
                            <h2>{{item.raw.option}}</h2>
                        </div>
                    </template>

                </v-autocomplete>
            </div>
            <!-- END Leaderboard Header -->

            <div class="mb-7" v-if="Object.keys(this.playerLeaderboard).length > 0" v-for="player in this.playerLeaderboard.results">
                <v-row class="e__leaderboardItem mb-3">

                    <v-col cols="1" class="position my-auto">
                        <h1 :class="{'positionText': true, 'smaller':(player.position > 99)}">
                            <v-icon icon="mdi-crown" class="e__leaderCrown" v-if="player.position == 1"></v-icon>
                            <span v-if="player.position > 1">{{ player.position }}</span>
                        </h1>
                    </v-col>

                    <v-col cols="9" class="player my-auto">
                        <v-row>
                            <v-col cols="3" class="my-auto">
                                <v-img :src="player.playerImage" class="g__playerAvatar avatar"></v-img>
                            </v-col>
                            <v-col cols="9" class="my-auto">
                                <h1 class="playerName">{{ player.firstName }} {{ player.lastName }}</h1>
                                <h1 class="playerTeam">{{ player.teamName }}</h1>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="2" class="stat my-auto">
                        <h1 class="statValue">{{ (this.playerLeaderOption == "Goals") ? player.statistics.goals : player.statistics.penaltyKicks }}</h1>
                        <p class="statLabel">{{ (this.playerLeaderOption == "Goals") ? "goal(s)" : "PK(s)" }}</p>
                    </v-col>
                </v-row>
            </div>

            <!-- BEGIN Indicators -->
            <div class="e__center">
                
                <!-- BEGIN List Loading -->
                <v-progress-circular
                    size=75
                    color="primary"
                    class="e__centered mt-5"
                    indeterminate
                    v-if="Object.keys(this.playerLeaderboard).length == 0"
                ></v-progress-circular>
                <!-- END List Loading -->

                <!-- BEGIN No Results -->
                <div class="e__centered e__noResult" v-if="Object.keys(this.playerLeaderboard).length > 0 && this.playerLeaderboard.results.length == 0">
                    <v-icon icon="mdi-creation" style="font-size: 100px" color="gray" class="mb-8"></v-icon> <br>
                    <div style="width: 600px">
                        No leaderboard results found.
                    </div>
                </div>
                <!-- END No Results -->

                <!-- BEGIN Load More -->
                <button class="e__centered e__loadMore mt-10 mb-10" v-if="this.playerLeaderboard.hasMore" @click="loadMore(1)">Load More</button>
                <!-- END Load More -->

            </div>
            <!-- END Indicators -->

        </div>
        <!-- END Leaderboard Section -->

        <!-- BEGIN Teams Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'teams')}" v-if="this.viewOption == 'teams'">

            <div v-for="team in this.teams.results" class="e__bubble d-flex justify-content-start mb-7" @click="redirect(`/team/${team.teamID}`)">

                <v-row>
                    <v-col cols="9" class="d-flex justify-content-start">
                        <img :src="team.clubImage" class="g__avatar my-auto" />
                        <div class="ml-7 my-auto">
                            <h1><strong>{{ team.teamName }}</strong></h1>
                            <p style="font-size: 35px; margin: 0;">{{ team.coach }}</p>
                        </div>
                    </v-col>
                    <v-col cols="3" class="my-auto m__playerThumb_number">
                        <center>
                            <h3 style="font-size: 45px; margin: 0;"><strong>{{ team.playerCount }}</strong></h3>
                            <p style="margin: 0; font-size: 25px">players</p>
                        </center>
                    </v-col>
                </v-row>

            </div>

            <!-- BEGIN Indicators -->
            <div class="e__center">
                    
                <!-- BEGIN List Loading -->
                <v-progress-circular
                    size=75
                    color="primary"
                    class="e__centered mt-5"
                    indeterminate
                    v-if="Object.keys(this.teams).length == 0"
                ></v-progress-circular>
                <!-- END List Loading -->

                <!-- BEGIN No Results -->
                <div class="e__centered e__noResult myMatches" v-if="Object.keys(this.teams).length > 0 && this.teams.results.length == 0">
                    <v-icon icon="mdi-creation" style="font-size: 100px" color="gray" class="mb-8"></v-icon> <br>
                    <div style="width: 600px">
                        No results found.
                    </div>
                </div>
                <!-- END No Results -->

                <!-- BEGIN Load More -->
                <button class="e__centered e__loadMore mt-15" v-if="this.teams.hasMore" @click="loadMore(3)">Load More</button>
                <!-- END Load More -->

            </div>
            <!-- END Indicators -->

        </div>
        <!-- END Teams Section -->

        <!-- BEGIN My Matches Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'myMatches')}" v-if="this.viewOption == 'myMatches'">

            <h1 class="mb-8" style="font-size: 65px !important; font-weight: 800 !important;">My Matches</h1>

            <!-- TODO: Add banner to notify user they haven't created a match yet and give them the option to create one with a tutorial. -->

            <div class="e__bubble">
                <h1 class="e__label mb-5">Latest Upcoming Matches</h1>

                <!-- BEGIN No Matches Display -->
                <div class="e__matchScroll" style="overflow-x: hidden !important;" v-if="this.upcomingUserMatches.total == null">
                    <div class="e__featuredBox skeleton mr-5" @click="openCreateMatch()">
                        <div style="width: 100%; height: 100%;" class="d-flex">
                            <div class="my-auto mx-auto" style="text-align: center;">
                                <v-icon icon="mdi-plus-circle-outline" class="mb-4" style="font-size: 90px !important; color: #b7b7b7;"></v-icon>
                                <h3 style="font-size: 40px !important; font-weight: 500; color: #b7b7b7;">Create New <br>Match</h3>
                            </div>
                        </div> 
                    </div>
                    <div class="e__featuredBox skeleton mr-5">
                        
                    </div>
                    <div class="e__featuredBox skeleton mr-5">
                        
                    </div>
                </div>
                <!-- END No Matches Display -->

                <!-- BEGIN Recent Matches -->
                <div class="e__matchScroll" style="overflow-x: scroll !important;" v-if="this.upcomingUserMatches.total > 0">
                    <div class="e__featuredBox mr-5" v-for="match in this.upcomingUserMatches.results[0].matches">
                        <div class=flex>
                            <div class="container">
                                <p class="f__live" v-if="match.state == 3 && match.period < 4 && Date.now() > match.startTime">LIVE</p>
                                <p class="f__spacer" v-if="match.state != 3">.</p>

                                <h5 class="f__date">{{ momentUnix(match.startTime).format("MMMM Do") }}</h5>
                                <h1 class="f__time">{{ getMatchTime(match) }}</h1>

                                <img class="g__clubAvatar inline blue" :src="match.teams.team1.clubImage">
                                <img class="vs_icon" :src="vsIcon">
                                <img class="g__clubAvatar inline red" :src="match.teams.team2.clubImage">

                                <div class="e__statusBubble mt-8">
                                    {{ getMatchStatus(match, 'featured') }}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="e__featuredBox skeleton mr-5" @click="openCreateMatch()">
                        <div style="width: 100%; height: 100%;" class="d-flex">
                            <div class="my-auto mx-auto" style="text-align: center;">
                                <v-icon icon="mdi-plus-circle-outline" class="mb-4" style="font-size: 90px !important; color: #b7b7b7;"></v-icon>
                                <h3 style="font-size: 40px !important; font-weight: 500; color: #b7b7b7;">Create New <br>Match</h3>
                            </div>
                        </div> 
                    </div>
                </div>
                <!-- END Recent Matches -->

                <button class="e__action block mt-5" @click="openCreateMatch()" :disabled="this.userRating != null && this.userRating < 2.5">Create New Match</button>

            </div>

            <!--
            <div class="e__bubble mt-8">
                <h1 class="e__label mb-5">Match Impressions</h1>
                <v-row>
                    <v-col cols=4>
                        <h1 style="font-size: 55px; margin: 0;">-- <v-icon icon="mdi-chevron-up" color="green"></v-icon></h1>
                        <p style="font-size: 30px">Overall Views</p>
                    </v-col>
                    <v-col cols=4>
                        <h1 style="font-size: 55px; margin: 0;">-- <v-icon icon="mdi-chevron-down" color="red"></v-icon></h1>
                        <p style="font-size: 30px">Link Shares</p>
                    </v-col>
                    <v-col cols=4>
                        <h1 style="font-size: 55px; margin: 0;">-- <v-icon icon="mdi-chevron-up" color="green"></v-icon></h1>
                        <p style="font-size: 30px">Ad Impressions</p>
                    </v-col>
                </v-row>
            </div>
            -->

            <div class="e__bubble mt-8">
                <h1 class="e__label mb-5">Host Rating</h1>
                <div class="d-flex justify-content-start">
                    <v-icon icon="mdi-octagram" style="font-size: 70px" :color="(this.userRating >= 1) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 70px" :color="(this.userRating >= 2) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 70px" :color="(this.userRating >= 3) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 70px" :color="(this.userRating >= 4) ? '#6847ED' : '#d7d7d7'"></v-icon> 
                    <v-icon icon="mdi-octagram" style="font-size: 70px" :color="(this.userRating >= 5) ? '#6847ED' : '#d7d7d7'"></v-icon>
                </div>
                <p style="font-size: 30px;" class="mt-5" v-if="this.userRating >= 3 && this.userRating != null"> <v-icon icon="mdi-check-circle-outline" color="green" class="mb-1 mr-1"></v-icon> <strong>Good standing ({{ this.userRating }})</strong> Approved for future hosting.</p>
                <p style="font-size: 30px;" class="mt-5" v-if="this.userRating >= 2.5 && this.userRating < 3 && this.userRating != null"> <v-icon icon="mdi-minus-circle-outline" color="#ffd700" class="mb-1 mr-1"></v-icon> <strong>OK standing ({{ this.userRating }})</strong> Improve rating to continue hosting.</p>
                <p style="font-size: 30px;" class="mt-5" v-if="this.userRating < 2.5 && this.userRating != null"> <v-icon icon="mdi-alert-circle-outline" color="red" class="mb-1 mr-1"></v-icon> <strong>Poor standing ({{ this.userRating }})</strong> Appeal to continue hosting.</p>
                <p style="font-size: 30px;" class="mt-5" v-if="this.userRating == null"> <v-icon icon="mdi-help-circle-outline" color="grey" class="mb-1 mr-1"></v-icon> <strong>Unrated</strong> Host some matches to get started!</p>
            </div>

            <v-row class="mt-5 mb-8">
                <v-col cols="6" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.matchesTab == 'upcoming')}" @click="changeTabs(3)">
                        Upcoming Matches
                    </div>
                </v-col>
                <v-col cols="6" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.matchesTab == 'completed')}" @click="changeTabs(4)">
                        Completed Matches
                    </div>
                </v-col>
            </v-row>

            <!-- BEGIN List -->
            <div class="e__matchList" v-for="day in this.displayUserMatches.results">

                <!-- BEGIN Date -->
                <div class="e__matchDate_container">
                    <h1 class="e__matchDate">{{ day.date }}</h1>
                </div>
                <!-- END Date -->

                <!-- BEGIN Matches -->
                <div v-for="match in day.matches">

                    <div class="e__match">
                        <div class="d-flex justify-content-between">
                            <div class="team1 my-auto">
                                <p class="teamName">{{ match.teams.team1.teamName }}</p>
                                <p class="coachName">{{ match.teams.team1.coachLastName }}</p>
                            </div>
                            <span class="e__score" v-if="match.state >= 3 && match.startTime < new Date()"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore > match.teams.team2.overallScore"></v-icon>{{ match.teams.team1.score }} <v-chip class="mv__pkScore blue mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team1.penaltyKickScore }}</v-chip></span>
                        </div>
                        <div class="d-flex justify-content-between mt-3">
                            <div class="team2 my-auto">
                                <p class="teamName">{{ match.teams.team2.teamName }}</p>
                                <p class="coachName">{{ match.teams.team2.coachLastName }}</p>
                            </div>
                            <span class="e__score" v-if="match.state >= 3 && match.startTime < new Date()"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore < match.teams.team2.overallScore"></v-icon>{{ match.teams.team2.score }} <v-chip class="mv__pkScore red mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team2.penaltyKickScore }}</v-chip></span>
                        </div>
                        <div class="mt-5">
                            <v-row>
                                <v-col cols="1">
                                    <div :class="{'g__indicator':true, 'period':(getMatchStatus(match, 'list') == 'Waiting to Start')}"></div>
                                </v-col>
                                <v-col cols="4">
                                    <div :class="{'g__indicator':true, 'half':(getMatchStatus(match, 'list') == 'In First Half')}"></div>
                                </v-col>
                                <v-col cols="1">
                                    <div :class="{'g__indicator':true, 'halftime':(getMatchStatus(match, 'list') == 'In Halftime')}"></div>
                                </v-col>
                                <v-col cols="4">
                                    <div :class="{'g__indicator':true, 'half':(getMatchStatus(match, 'list') == 'In Second Half')}"></div>
                                </v-col>
                                <v-col cols="1">
                                    <div :class="{'g__indicator':true, 'pk':(getMatchStatus(match, 'list') == 'In Penalty Kicks')}"></div>
                                </v-col>
                                <v-col cols="1">
                                    <div :class="{'g__indicator':true, 'period':(getMatchStatus(match, 'list') == 'Game Finished')}"></div>
                                </v-col>
                            </v-row>
                            <div class="d-flex justify-content-between mt-3">
                                <div class="my-auto">
                                    <p class="e__matchLocation" style="margin: 0;"><strong>{{ match.venueName }}</strong></p>
                                    <p class="e__matchLocation" style="margin: 0;">{{ match.venueNumber }} &bull; {{ getMatchTime(match) }}</p>
                                </div>
                                <p style="margin: 0px; font-weight: 600; font-size: 38px;" class="my-auto">{{ getMatchStatus(match, 'list') }}</p>
                            </div>
                        </div>

                        <v-row class="mt-2">

                            <v-col :cols="(this.moment().utc().valueOf() < match.startTime) ? 6 : 8" v-if="this.matchesTab == 'upcoming'">
                                <button class="e__action small" @click="openMatchScorekeeper(match.matchID)">Open Match</button>
                            </v-col>

                            <v-col cols="8" v-if="this.matchesTab == 'completed'">
                                <button class="e__action small gray" v-if="this.matchesTab == 'completed'" @click="openMatchScorekeeper(match.matchID)">Edit Events</button>
                            </v-col>

                            <v-col cols="2" v-if="this.matchesTab == 'upcoming' && this.moment().utc().valueOf() < match.startTime">
                                <button class="e__action small gray" @click="openEditMatch(match)"><v-icon icon="mdi-pencil"></v-icon></button>
                            </v-col>

                            <v-col cols="2">

                                <v-menu>
                                    <template v-slot:activator="{ props }">
                                        <button class="e__action small gray" v-bind="props"><v-icon icon="mdi-link"></v-icon></button>
                                    </template>
                                    <div class="e__matchMenu">

                                        <div class="d-flex justify-content-between e__dropdownOption" @click="copyLink(`https://alviva.live/${match.matchID}`)">
                                            <span>Copy Viewer Link</span>
                                            <v-icon icon="mdi-eye" class="mr-2" color="#AC97FF"></v-icon>
                                        </div>

                                        <hr>

                                        <div class="d-flex justify-content-between e__dropdownOption" @click="copyLink(`https://alviva.live/s/${match.matchID}`)">
                                            <span>Copy Scoring Link</span>
                                            <v-icon icon="mdi-notebook" class="mr-2" color="#AC97FF"></v-icon>
                                        </div>


                                        <small class="e__menuFooter">Match ID: {{ match.matchID }}</small>
                                    </div>
                                </v-menu>

                            </v-col>

                            <v-col cols="2">
                                <button class="e__action small red" @click="deleteMatch(match.matchID, this.viewOption, this.matchesTab)"><v-icon icon="mdi-delete"></v-icon></button>
                            </v-col>

                        </v-row>

                    </div>

                    <hr style="border: 2px solid #b3b3b3; margin-top: 25px;" v-if="day.matches.length > 1 && index != day.matches.length - 1">

                </div>
                <!-- END Matches -->

            </div>
            <!-- END List -->

            <!-- BEGIN Indicators -->
            <div class="e__center">
                    
                <!-- BEGIN List Loading -->
                <v-progress-circular
                    size=75
                    color="primary"
                    class="e__centered mt-5"
                    indeterminate
                    v-if="Object.keys(this.displayUserMatches).length == 0"
                ></v-progress-circular>
                <!-- END List Loading -->

                <!-- BEGIN No Results -->
                <div class="e__centered e__noResult myMatches" v-if="Object.keys(this.displayUserMatches).length > 0 && this.displayUserMatches.results.length == 0">
                    <v-icon icon="mdi-creation" style="font-size: 100px" color="gray" class="mb-8"></v-icon> <br>
                    <div style="width: 600px">
                        No results found. {{ (this.matchesTab == 'upcoming') ? 'Upcoming' : 'Completed' }} matches you've created will show up here.
                    </div>
                </div>
                <!-- END No Results -->

                <!-- BEGIN Load More -->
                <button class="e__centered e__loadMore mt-15" v-if="this.displayUserMatches.hasMore" @click="loadMore(2, this.matchesTab)">Load More</button>
                <!-- END Load More -->

            </div>
            <!-- END Indicators -->

        </div>
        <!-- END My Matches Section -->

        <!-- BEGIN Match Wizard -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'matchWizard')}" v-if="this.viewOption == 'matchWizard'">
            
            <!-- BEGIN Progress Indicators -->
            <h1 class="e__label mb-5" style="font-size: 65px !important;">{{ (this.matchWizard.mode == 'create') ? "Create a New Match" : "Edit Match" }}</h1>
            <div style="margin: 0; font-size: 35px;" class="d-flex mb-8" v-if="this.matchWizard.state != 3"> <v-chip style="font-size: 35px; padding: 25px" color="#6847ed">Step {{ this.matchWizard.state + 1 }}</v-chip> <p class="my-auto ml-4">{{ (this.matchWizard.state == 0) ? 'Enter location details' : 'Enter team details'}}</p> </div>
            <v-progress-linear style="height: 20px; border-radius: 20px;" class="mt-5" :model-value="33.33 * (this.matchWizard.state+1)" color="#6847ed" v-if="this.matchWizard.state != 3"></v-progress-linear>
            <!-- END Progress Indicators -->

            <!-- BEGIN Location Info -->
            <div :class="{'e__subsection':true, 'active':(this.matchWizard.state == 0)}" v-if="this.matchWizard.state == 0">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Venue</h1>
                    <p class="e__subLabel m-0">Where is your match located?</p>
                    <input v-model="this.matchWizard.venueName" class="mt-5 mb-3" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Venue Name" />
                    <input v-model="this.matchWizard.venueAddress" class="mt-5 mb-3" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Street Address" />
                    <a style="font-size: 35px" href="#">Use my current location</a>
                </div>

                <div class="e__bubble mt-5">
                    <h1 class="e__label large">Field Name / Number</h1>
                    <p class="e__subLabel m-0">At which field is your game happening?</p>
                    <input v-model="this.matchWizard.venueNumber" class="mt-5" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Field Name / Number" />
                </div>
            </div>
            <!-- END Location Info -->

            <!-- BEGIN Team Info -->
            <div :class="{'e__subsection':true, 'active':(this.matchWizard.state == 1)}" v-if="this.matchWizard.state == 1">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Team One</h1>
                    <p class="e__subLabel m-0 mb-5">Select or create the first team playing.</p>
                    <v-combobox
                        v-model="this.matchWizard.team1"
                        class="my-2"
                        style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important; color: black !important; border: 5px solid blue;"
                        :items="this.teams.results"
                        item-title="teamName" item-value="teamID"
                        placeholder="Search team catalog" 
                        :menu-props="{'maxHeight': 500}"
                        chips>

                        <template v-slot:chip="{ props, item }">
                            <div class="d-flex mr-3 mb-3" v-bind="props" tonal>
                                <v-avatar class="s__avatar large mr-4" left>
                                    <v-img :src="item.raw.clubImage"></v-img>
                                </v-avatar>
                                <h1 class="my-auto">{{ item.raw.teamName }}</h1>
                            </div>
                        </template>

                        <template v-slot:item="{ props, item }">
                            <div class="s__item d-flex" v-bind="props">
                                <v-avatar class="s__item_avatar mr-4" left>
                                    <v-img :src="item.raw.clubImage"></v-img>
                                </v-avatar>
                                <h2 class="my-auto">{{ item.raw.teamName }}</h2>
                            </div>
                        </template>

                    </v-combobox>
                    <p style="margin: 0; font-size: 35px" class="mt-5">Don't see your team? <a href="#">Let us know <v-icon icon="mdi-chevron-right"></v-icon></a></p>
                </div>
                <div class="mt-8" style="font-size: 50px; font-weight: 900; color: gray;"><center>vs</center></div>
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Team Two</h1>
                    <p class="e__subLabel m-0 mb-5">Select or create the second team playing.</p>
                    <v-combobox
                        v-model="this.matchWizard.team2"
                        class="my-2"
                        style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important; color: black !important; border: 5px solid red;"
                        :items="this.teams.results"
                        item-title="teamName" item-value="teamID"
                        placeholder="Search team catalog" 
                        :menu-props="{'maxHeight': 500}"
                        chips>

                        <template v-slot:chip="{ props, item }">
                            <div class="d-flex mr-3 mb-3" v-bind="props" tonal>
                                <v-avatar class="s__avatar large mr-4" left>
                                    <v-img :src="item.raw.clubImage"></v-img>
                                </v-avatar>
                                <h1 class="my-auto">{{ item.raw.teamName }}</h1>
                            </div>
                        </template>

                        <template v-slot:item="{ props, item }">
                            <div class="s__item d-flex" v-bind="props">
                                <v-avatar class="s__item_avatar mr-4" left>
                                    <v-img :src="item.raw.clubImage"></v-img>
                                </v-avatar>
                                <h2 class="my-auto">{{ item.raw.teamName }}</h2>
                            </div>
                        </template>

                    </v-combobox>
                    <p style="margin: 0; font-size: 35px" class="mt-5">Don't see your team? <a href="#">Let us know <v-icon icon="mdi-chevron-right"></v-icon></a></p>
                </div>
            </div>
            <!-- END Team Info -->

            <!-- BEGIN Date/Time Info -->
            <div :class="{'e__subsection':true, 'active':(this.matchWizard.state == 2)}" v-if="this.matchWizard.state == 2">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Event Time</h1>
                    <p class="e__subLabel m-0">When is your match occuring?</p>
                    <v-row class="mt-5 mb-3">
                        <v-col cols="6">
                            <p style="font-size: 30px"><strong>Select Date</strong></p>
                            <input type="date" v-model="this.matchWizard.startDate" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 30px" />
                        </v-col>
                        <v-col cols="6">
                            <p style="font-size: 30px"><strong>Select Time</strong></p>
                            <input type="time" v-model="this.matchWizard.startTime" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 30px" />
                        </v-col>
                    </v-row>
                    <a style="font-size: 35px" href="#">It's happening right now</a>
                </div>
            </div>
            <!-- END Date/Time Info -->

            <!-- BEGIN Confirmation Screen -->
            <div :class="{'e__subsection':true, 'active':(this.matchWizard.state == 3)}" v-if="this.matchWizard.state == 3">
                <center>
                    <v-icon color="green" style="font-size: 120px; margin-top: 125px;" icon="mdi-check-circle-outline"></v-icon>
                    <h1 class="mt-5" style="font-size: 75px; color: #4CAF50">Match Created</h1>
                    
                    <p class="my-10" style="font-size: 45px; max-width: 700px">Your match featuring <strong>{{ this.matchWizard.team1.name }}</strong> against <strong>{{ this.matchWizard.team2.name }}</strong> is scheduled for <strong>{{ this.moment(`${this.matchWizard.startDate} ${this.matchWizard.startTime}`).format("MMMM Do, YYYY") }}</strong> at <strong>{{ this.moment(`${this.matchWizard.startDate} ${this.matchWizard.startTime}`).format("HH:mm A") }}</strong> </p>
                    <p style="font-size: 45px; color: #d7d7d7; margin-bottom: 100px;">Match ID {{ this.matchWizard.createdMatch.matchID }}</p>

                    <button class="e__action gray mt-6 px-15 mr-5" @click="copyLink(this.matchWizard.createdMatch.links.viewer)">Copy Public Viewer Link</button>
                    <button class="e__action gray mt-6 px-15 mr-5" @click="copyLink(this.matchWizard.createdMatch.links.scorekeeper)">Copy Private Scorekeeper Link</button>
                </center> 
            </div>
            <!-- END Confirmation Screen -->

            <!-- BEGIN Nav Buttons -->
            <button class="e__action mt-8 px-15" @click="(this.matchWizard.state == 2) ? submitWizard() : (this.matchWizard.state == 3) ? changeTabs(3, true) : this.matchWizard.state += 1">{{ (this.matchWizard.state == 2) ? (this.matchWizard.mode == 'create') ? 'Create Match' : 'Update Match' : (this.matchWizard.state == 3) ? 'Back to My Matches' : 'Continue' }} <v-progress-circular class="ml-3 mb-2" indeterminate v-if="this.matchWizard.loading"></v-progress-circular> </button>
            <button class="e__action gray mt-6 px-15 mr-5" @click="(this.matchWizard.state == 0) ? changeView('myMatches') : this.matchWizard.state -= 1" v-if="this.matchWizard.state != 3">{{ (this.matchWizard.state == 0) ? 'Cancel' : 'Go Back' }}</button>
            <!-- END Nav Buttons -->

        </div>
        <!-- END Match Wizard -->  

        <!-- BEGIN Footer -->
        <center>
             <div class="e__footerBox">
                <v-img :src="logoGray" width="250" class="mb-3"></v-img>
                <p class=e__footerText>&copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.</p>
             </div>
        </center>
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
            showAlert: true,
            showMenu: false,
            viewOption: 'matches',
            searchTeams: [],
            teamArray: [],
            displayMatches: [],
            teams: [],
            upcoming: {},
            completed: {},
            displayUserMatches: [],
            upcomingUserMatches: {},
            completedUserMatches: {},
            userRating: -1,
            playerLeaderboard: {},
            recaps: {},
            viewed: (this.$cookies.get('viewedRecaps') == null) ? [] : this.$cookies.get('viewedRecaps'),
            sortOption: "upcoming",
            matchesTab: "upcoming",
            playerLeaderOption: "Goals",
            matchWizard: {
                state: 0,
                loading: false,
                mode: "create",
                editMatchId: null,
                createdMatch: {},
                venueName: null,
                venueAddress: null,
                venueNumber: null,
                team1: null,
                team2: null,
                startDate: null,
                startTime: null
            },
            loadingUserMatches: false,
            userMatches: {},
            logo,
            logoGray,
            vsIcon,
            unknownProfile,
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
        await this.loadTeams();
        await this.loadMatches();
        await this.loadRecapList();
        this.initPusherConnection();
        this.loading = this.isLoading;
    },
    watch: {
        searchTeams(val) {
            if (val.length > 2) {
                this.$nextTick(() => this.searchTeams.pop())
            }
        },
        async isLoading(val) {
            this.loading = val;
        }
    },
    methods: {
        async loadRecapList() {
            var recaps = await this.$store.dispatch('recap/listRecaps', {
                offset: 0
            });
            var viewedList = [];
            if(this.viewed != null) {
                this.viewed.forEach( (viewedID) => {
                    var idx = recaps.results.findIndex(recap => recap.recapID == viewedID);
                    if(idx >= 0) {
                        var temp = recaps.results[idx];
                        recaps.results.splice(idx, 1);
                        viewedList.push(temp);
                    }
                });
                viewedList.sort(function(a, b) { return b.startTime-a.startTime });
                recaps.results.push(...viewedList);
            }
            this.recaps = recaps;
        },
        async changeTabs(state, refresh=false) {
            if(state == 0 || state == 1) {
                this.displayMatches = [];
                this.sortOption = (state == 0) ? "upcoming" : "completed";
                this.teams = (Object.keys(this.teams).length > 0) ? this.teams : await this.$store.dispatch('team/getAllTeams');
                this.upcoming = (Object.keys(this.upcoming).length > 0) ? this.upcoming : await this.$store.dispatch('match/listMatches', {
                    offset: 0,
                    type: "upcoming"
                });
                this.completed = (Object.keys(this.completed).length > 0) ? this.completed : await this.$store.dispatch('match/listMatches', {
                    offset: 0,
                    type: "completed"
                });
                if(this.searchTeams.length > 0) { this.performSearch(); } else { this.displayMatches = (state === 0) ? this.upcoming : this.completed; }
                this.viewOption = 'matches';
            } else if(state == 3 || state == 4) {
                this.displayUserMatches = [];
                this.matchesTab = (state == 3) ? "upcoming" : "completed";
                if(refresh) {
                    this.upcomingUserMatches = {};
                    this.completedUserMatches = {};
                }
                this.upcomingUserMatches = (Object.keys(this.upcomingUserMatches).length > 0) ? this.upcomingUserMatches : await this.$store.dispatch('match/getUserMatches', {
                    offset: 0,
                    type: "upcoming",
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });
                this.completedUserMatches = (Object.keys(this.completedUserMatches).length > 0) ? this.completedUserMatches : await this.$store.dispatch('match/getUserMatches', {
                    offset: 0,
                    type: "completed",
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });
                this.displayUserMatches = (state === 3) ? this.upcomingUserMatches : this.completedUserMatches;
                this.viewOption = 'myMatches';
            }
        },
        async performSearch() {
            this.teamArray = this.searchTeams.map(item => item.teamID);
            if(this.searchTeams.length > 0) {
                this.displayMatches = [];
                this.displayMatches = await this.$store.dispatch('match/listMatches', {
                        offset: 0,
                        type: this.sortOption,
                        searchTeams: this.teamArray
                });
            } else {
                this.displayMatches = (this.sortOption == "upcoming") ? this.upcoming : this.completed;
            }
        },
        async changeView(state) {
            var redirect = true;
            if(state == 'matches') 
                await this.loadMatches();
            if(state == 'leader' && Object.keys(this.playerLeaderboard).length === 0) 
                await this.updateLeaderboard();
            if(state == 'myMatches') {
                if(!this.isAuthenticated) {
                    redirect = false;
                    this.login();
                } else {
                    this.loadingUserMatches = true;
                    this.upcomingUserMatches = (Object.keys(this.upcomingUserMatches).length > 0) ? this.upcomingUserMatches : await this.$store.dispatch('match/getUserMatches', {
                        offset: 0,
                        type: 'upcoming',
                        accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    this.displayUserMatches = this.upcomingUserMatches;
                    this.userRating = (this.userRating != -1) ? this.userRating : await this.$store.dispatch('match/getRating', {
                        accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    this.loadingUserMatches = false;
                }
            }
            if(redirect) {
                this.viewOption = state;
                $('#top')[0].scrollIntoView(false);
            }
        },
        async updateLeaderboard() {
            var x = 1;
            this.playerLeaderboard = await this.$store.dispatch('player/getPlayerLeaderboard', {
                offset: 0,
                type: this.playerLeaderOption
            });
            this.playerLeaderboard.results.forEach( (player) => { player.position = x++ });
        },
        async loadMatches() {
            this.upcoming = await this.$store.dispatch('match/listMatches', {
                offset: 0,
                type: "upcoming"
            });
            if(this.upcoming.results.length == 0) {
                this.completed = await this.$store.dispatch('match/listMatches', {
                    offset: 0,
                    type: "completed"
                });
                this.displayMatches = this.completed;
                this.sortOption = "completed";
            } else {
                this.displayMatches = this.upcoming;
                this.sortOption = "upcoming";
            }
        },
        async loadMore(type, option) {
            switch(type) {
                case 0:
                    // List matches
                    if(this.searchTeams.length > 0) {
                        this.teamArray = this.searchTeams.map(item => item.teamId);
                        var matches = await this.$store.dispatch('match/listMatches', {
                            offset: this.displayMatches.offset,
                            type: this.sortOption,
                            searchTeams: this.teamArray
                        });
                        matches.results.forEach((day) => {
                            var existing = this.displayMatches.results.find((item) => item.date == day.date);
                            if(existing) {
                                existing.matches.push(...day.matches);
                            } else {
                                this.displayMatches.results.push(day);
                            }
                        });
                        this.displayMatches.hasMore = matches.hasMore;
                        this.displayMatches.offset = matches.offset;
                    } else {
                        var target = (option == "upcoming") ? this.upcoming : this.completed;
                        var matches = await this.$store.dispatch('match/listMatches', {
                            offset: target.offset,
                            type: option
                        });
                        matches.results.forEach((day) => {
                            var existing = target.results.find((item) => item.date == day.date);
                            if(existing) {
                                existing.matches.push(...day.matches);
                            } else {
                                target.results.push(day);
                            }
                        });
                        target.hasMore = matches.hasMore;
                        target.offset = matches.offset;
                        this.displayMatches = target;
                    }
                    break;
                case 1:
                    // Leaderboard
                    var players = await this.$store.dispatch('player/getPlayerLeaderboard', {
                        offset: this.playerLeaderboard.offset,
                        type: this.playerLeaderOption
                    });
                    var x = this.playerLeaderboard.offset + 1;
                    players.results.forEach((player) => { 
                        player.position = x++;
                        this.playerLeaderboard.results.push(player);
                    });
                    this.playerLeaderboard.hasMore = players.hasMore;
                    this.playerLeaderboard.offset = players.offset;
                    break;
                case 2:
                    // User matches
                    var target = (option == "upcoming") ? this.upcomingUserMatches : this.completedUserMatches;
                    var matches = await this.$store.dispatch('match/getUserMatches', {
                        offset: target.offset,
                        type: option,
                        accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    matches.results.forEach((day) => {
                        var existing = target.results.find((item) => item.date == day.date);
                        if(existing) {
                            existing.matches.push(...day.matches);
                        } else {
                            target.results.push(day);
                        }
                    });
                    target.hasMore = matches.hasMore;
                    target.offset = matches.offset;
                    this.displayUserMatches = target;
                    break;
                case 3:
                    // Teams
                    var teams = await this.$store.dispatch('team/getAllTeams', {
                        offset: this.teams.offset
                    });
                    this.teams.results.push(...teams.results);
                    this.teams.hasMore = teams.hasMore;
                    this.teams.offset = teams.offset;
                    break;
            }
        },
        async loadTeams() {
            this.teams = await this.$store.dispatch('team/getAllTeams');
            while(this.teams.hasMore) {
                let temp = await this.$store.dispatch('team/getAllTeams', {
                    offset: this.teams.offset
                });
                this.teams.results.push(...temp.results);
                this.teams.hasMore = temp.hasMore;
                this.teams.offset = temp.offset;
            }
        },
        openCreateMatch() {
            this.matchWizard = {
                state: 0,
                loading: false,
                mode: "create",
                editMatchId: null,
                createdMatch: {},
                venueName: null,
                venueAddress: null,
                venueNumber: null,
                team1: null,
                team2: null,
                startDate: null,
                startTime: null
            };
            this.viewOption = 'matchWizard';
            $('#top')[0].scrollIntoView(false);
        },
        openEditMatch(match) {
            this.matchWizard = {
                state: 0,
                loading: false,
                mode: "edit",
                editMatchId: match.matchID,
                createdMatch: {},
                venueName: match.venueName,
                venueAddress: match.venueAddress,
                venueNumber: match.venueNumber,
                team1: match.teams.team1,
                team2: match.teams.team2,
                startDate: this.momentUnix(match.startTime-300000).format("YYYY-MM-DD"),
                startTime: this.momentUnix(match.startTime-300000).format("HH:mm")
            };
            this.viewOption = 'matchWizard';
        },
        async submitWizard() {
            this.matchWizard.loading = true;
            if(this.matchWizard.mode == "edit") {
                var response = await this.$store.dispatch('match/updateMatchById', {
                    matchId: this.matchWizard.editMatchId,
                    startTime: moment(`${this.matchWizard.startDate} ${this.matchWizard.startTime}`).utc().valueOf(),
                    team1ID: this.matchWizard.team1.teamID,
                    team2ID: this.matchWizard.team2.teamID,
                    venueName: this.matchWizard.venueName,
                    venueAddress: this.matchWizard.venueAddress,
                    venueNumber: this.matchWizard.venueNumber,
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });

                if(response) {
                    this.matchWizard.loading = false;
                    this.changeTabs(3, true);
                } else { alert("Error updating match, please try again later."); }
            
            } else {
                this.matchWizard.createdMatch = await this.$store.dispatch('match/createMatch', {
                    startTime: moment(`${this.matchWizard.startDate} ${this.matchWizard.startTime}`).utc().valueOf(),
                    team1ID: this.matchWizard.team1.teamID,
                    team2ID: this.matchWizard.team2.teamID,
                    venueName: this.matchWizard.venueName,
                    venueAddress: this.matchWizard.venueAddress,
                    venueNumber: this.matchWizard.venueNumber,
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });
                this.matchWizard.loading = false;
                this.matchWizard.state = 3;
            }
        },
        async deleteMatch(id, view, tab) {
            var response = await this.$store.dispatch('match/deleteMatchById', {
                matchId: id,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response) {
                if(view == 'myMatches' && tab == 'upcoming')
                    this.changeTabs(3, true);
                if(view == 'myMatches' && tab == 'completed')
                    this.changeTabs(4, true);
            } else {
                alert("Error deleting match. Please try again later.");
            }
        },
        initPusherConnection() {
            var pusher = new Pusher('68ee48eaf887ec8b4684', {
                cluster: 'us3'
            });
            var channel = pusher.subscribe("global-matches");
            channel.bind('EventUpdate', (data) => {
                this.displayMatches.results.forEach(day => {
                    var target = day.matches.find(match => match.matchID == data.MatchID);
                    if(target != undefined) {
                        if(target.teams.team1 == null || target.teams.team2 == null) {
                            target.teams.team1 = {
                                score: data.Team1.Score,
                                overallScore: data.Team1.OverallScore,
                                penaltyKickScore: data.Team1.PenaltyKickScore
                            };
                            target.teams.team2 = {
                                score: data.Team2.Score,
                                overallScore: data.Team2.OverallScore,
                                penaltyKickScore: data.Team2.PenaltyKickScore
                            };
                        } else {
                            target.teams.team1.score = data.Team1.Score;
                            target.teams.team1.overallScore = data.Team1.OverallScore;
                            target.teams.team1.penaltyKickScore = data.Team1.PenaltyKickScore;
                            target.teams.team2.score = data.Team2.Score;
                            target.teams.team2.overallScore = data.Team2.OverallScore;
                            target.teams.team2.penaltyKickScore = data.Team2.PenaltyKickScore;
                        }
                    }
                });
            });
            channel.bind('StateUpdate', (data) => {
                this.displayMatches.results.forEach(day => {
                    var target = day.matches.find(match => match.matchID == data.MatchID);
                    if(target != undefined) {
                        if(data.State != null)
                            target.state = data.State;
                        if(data.Period != null)
                            target.period = data.Period;
                        if(data.StartTime != null)
                            target.startTime = data.StartTime;
                    }
                }); 
            });
        },
        openMatch(id) {
            window.location.href = `/match/${id}`;
        },
        openMatchScorekeeper(id) {
            window.location.href = `/match/${id}/score`;
        },
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        moment: function (value) {
            return moment(value);
        },
        getItemText(item) {
            return `${item.club.clubName} ${item.league.leagueName} ${item.gender}${item.ageDivision.toString().substr(2)}`;
        },
        getMatchTime(match) {
            return (match.startTime < new Date()) ? this.momentUnix(match.startTime).format("h:mm A") : this.momentUnix(match.startTime-(300_000)).format("h:mm A");
        },
        getMatchStatus(match, type) {
            return (match.startTime > new Date() || match.state < 3) ? (type == 'featured') ? "Waiting" : "Waiting to Start" : (match.period == 0) ? "In First Half" : (match.period == 1) ? "In Halftime" : (match.period == 2) ? "In Second Half" : (match.period == 3) ? "In Penalty Kicks" : "Game Finished";
        },
        copyLink(link) {
            navigator.clipboard.writeText(link);
            alert("Copied link to clipboard")
        },
        redirect(location) {
            window.location.href = location;
        }
    }
}
</script>