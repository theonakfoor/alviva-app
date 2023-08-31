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
                        <v-img :src="logo" width="420"></v-img>
                    </div>
                    <div class="e__signIn d-flex justify-content-between my-auto" @click="this.isAuthenticated ? changeTab('account') : login()">
                        <v-img :src="this.isAuthenticated ? this.user.picture : unknownUser" class="g__userAvatar avatar mr-3"></v-img>
                        <a href="login" style="font-size: 35px" class="my-auto">{{ this.isAuthenticated ? `${this.user.given_name} ${this.user.family_name}` : "Sign In" }}</a>
                    </div>
                </div>
            </div>
            <!-- END Global Navigation -->

        </div>
        <!-- END Nav Top -->

        <!-- BEGIN Nav Pills -->
        <div class="d-flex justify-content-between" style="padding: 25px; padding-top: 0px;">
            <div>
                <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'feed'), 'mt-5':false}" @click="changeTab('feed')" tonal color="#6847ED">Feed</v-chip> 
                <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'matches'), 'mt-5':false, 'ml-5': true}" @click="changeTab('matches')" tonal color="#6847ED">Matches</v-chip> 
                <v-chip size="x-large" :class="{'g__navChip':true, 'active':(this.viewOption == 'leader'), 'mt-5':false, 'ml-5':true}" @click="changeTab('leader')" tonal color="#6847ED">Leaderboards</v-chip>
            </div>
            <v-icon :icon="(!this.showMenu) ? 'mdi-menu' : 'mdi-close'" style="font-size: 50px" class="my-auto" @click="this.showMenu = !this.showMenu"></v-icon>
        </div>
        <!-- END Nav Pills -->

        <!-- BEGIN User Menu -->
        <div :class="{'e__section':true, 'noTop':true, 'active':(this.showMenu)}" v-if="this.showMenu">
            <!-- TODO: Possibly add extra pills here if other navigation items are needed -->
            <div class="e__bubble">
                <div class="d-flex justify-content-between">
                    <h3 style="font-size: 40px; font-weight: 900;" class="my-auto">Welcome{{ this.isAuthenticated ? `, ${this.user.given_name} ${this.user.family_name}!` : "!" }}</h3>
                    <a style="font-size: 35px !important;" class="my-auto" @click="logout()" v-if="this.isAuthenticated">Sign Out</a>
                </div>
                <v-row class="mt-3">
                    <v-col cols="6">
                        <div class="e__menuOption">
                            <v-icon icon="mdi-account-supervisor"></v-icon> My Account
                        </div>
                    </v-col>
                    <v-col cols="6">
                        <div class="e__menuOption">
                            <v-icon icon="mdi-soccer"></v-icon> My Matches
                        </div>
                    </v-col>
                </v-row>
            </div>
        </div>
        <!-- END User Menu -->

        <!-- BEGIN Feed Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'feed')}" v-if="this.viewOption == 'feed'">

            <!-- BEGIN Create Match Announcement -->
            <div class="e__matchesContainer">

                <h1 class="mt-5" style="font-size: 52px; font-weight: 800;">Share the Excitement</h1>
                <h2 class="mb-5" style="font-size: 48px;">Host a match and let friends & family <br> tune in to the action <strong style="color: red;"> <div class="spinner-grow text-danger mb-1"></div> live</strong>!</h2>

                <button class="e__action block mt-3" @click="changeTab('myMatches')">Host a Match</button>

            </div>
            <!-- END Create Match Announcement -->

        </div>
        <!-- END Feed Section -->
        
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
                <button class="action_button mt-3" @click="changeTab('leader')">Show Me</button>

            </div>
            <!-- END Announcement Box -->

            <!-- BEGIN Create Match Announcement -->
            <div class="e__matchesContainer">

                <h1 class="mt-10" style="font-size: 52px; font-weight: 800;">Share the Excitement</h1>
                <h2 class="mb-5" style="font-size: 48px;">Host a match and let friends & family <br> tune in to the action <strong style="color: red;"> <div class="spinner-grow text-danger mb-1"></div> live</strong>!</h2>

                <button class="e__action block mt-3" @click="changeTab('myMatches')">Host a Match</button>

            </div>
            <!-- END Create Match Announcement -->

            <!-- BEGIN Matches List View -->
            <div class="e__matchesContainer">
                
                <!-- BEGIN Search -->
                <p class="s__title mt-10">Search by Team(s)</p>
                <v-combobox
                    class="s__box pa-2"
                    :items="this.teams"
                    item-title="teamName" item-value="teamId"
                    v-model="searchTeams"
                    @update:modelValue="performSearch()"
                    :menu-props="{'maxHeight': 500}"
                    multiple chips>

                    <template v-slot:chip="{ props, item }">
                        <v-chip class="s__chip mr-3 mb-3" v-bind="props" tonal>
                            <v-avatar class="s__avatar mr-4" left>
                                <v-img :src="item.raw.clubImg"></v-img>
                            </v-avatar>
                            {{ item.raw.teamName }}
                        </v-chip>
                    </template>

                    <template v-slot:item="{ props, item }">
                        <div class="s__item d-flex" v-bind="props">
                            <v-avatar class="s__item_avatar mr-4" left>
                                <v-img :src="item.raw.clubImg"></v-img>
                            </v-avatar>
                            <h2 class="my-auto">{{ item.raw.teamName }}</h2>
                        </div>
                    </template>

                </v-combobox>
                <div class="s__footer mt-3">Filter by maximum 2 teams.</div>
                <!-- END Search -->

                <!-- BEGIN View Tabs -->
                <v-row class="mt-10 mb-5">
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
                <div class="e__matchList" v-for="day in this.displayMatches.results">

                    <!-- BEGIN Date -->
                    <div class="e__matchDate_container">
                        <h1 class="e__matchDate">{{ day.date }}</h1>
                    </div>
                    <!-- END Date -->

                    <!-- BEGIN Matches -->
                    <div v-for="match in day.matches">

                        <div class="e__match" @click="openMatch(match.matchID)">
                            <div class="d-flex justify-content-between">
                                <div class="team1 my-auto">
                                    <p :class="{'teamName':true, 'e__highlight_blue':(this.teamArray.includes(match.teams.team1.teamId))}">{{ match.teams.team1.teamName }}</p>
                                    <p class="coachName">{{ match.teams.team1.coachLastName }}</p>
                                </div>
                                <span class="e__score" v-if="match.state >= 3 && match.startTime < new Date()"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore > match.teams.team2.overallScore"></v-icon>{{ match.teams.team1.score }} <v-chip class="mv__pkScore blue mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team1.penaltyKickScore }}</v-chip></span>
                            </div>
                            <div class="d-flex justify-content-between mt-3">
                                <div class="team2 my-auto">
                                    <p :class="{'teamName':true, 'e__highlight_red':(this.teamArray.includes(match.teams.team2.teamId))}">{{ match.teams.team2.teamName }}</p>
                                    <p class="coachName">{{ match.teams.team2.coachLastName }}</p>
                                </div>
                                <span class="e__score" v-if="match.state >= 3 && match.startTime < new Date()"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore < match.teams.team2.overallScore"></v-icon>{{ match.teams.team2.score }} <v-chip class="mv__pkScore red mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team2.penaltyKickScore }}</v-chip></span>
                            </div>
                            <div class="e__statusBubble mt-5" v-if="match.state >= 3">
                                {{ getMatchStatus(match, 'list') }}
                            </div>
                        </div>

                        <div class="e__matchInfo d-flex justify-content-between">
                            <div class="d-flex">
                                <v-chip class="e__matchTime my-auto">{{ getMatchTime(match) }}</v-chip>
                                <span class="e__matchLocation my-auto">{{ match.location }}</span>
                            </div>
                            <v-menu>
                                <template v-slot:activator="{ props }">
                                    <v-icon class="e__dots my-auto" icon="mdi-dots-vertical" v-bind="props"></v-icon>
                                </template>
                                <div class="e__matchMenu">
                                    <div class="d-flex justify-content-between" @click="copyLink(match.matchID)">
                                        <span>Copy Shareable Link</span>
                                        <v-icon icon="mdi-link-variant" class="mr-2" color="#AC97FF"></v-icon>
                                    </div>
                                    <small class="e__menuFooter">Match ID: {{ match.matchID }}</small>
                                </div>
                            </v-menu>
                        </div>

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
                        <v-icon icon="mdi-alert-circle-outline" style="font-size: 100px;" class="mb-5"></v-icon>
                        <br>
                        No results found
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
                                <v-img :src="player.userImg" class="g__playerAvatar avatar"></v-img>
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
                    <v-icon icon="mdi-alert-circle-outline" style="font-size: 100px;" class="mb-5"></v-icon>
                    <br>
                    No results found
                </div>
                <!-- END No Results -->

                <!-- BEGIN Load More -->
                <button class="e__centered e__loadMore mt-10 mb-10" v-if="this.playerLeaderboard.hasMore" @click="loadMore(1)">Load More</button>
                <!-- END Load More -->

            </div>
            <!-- END Indicators -->

        </div>
        <!-- END Leaderboard Section -->

        <!-- BEGIN My Matches Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'myMatches')}" v-if="this.viewOption == 'myMatches'">

            <div class="e__bubble">
                <h1 class="e__label mb-5">My Recent Matches</h1>
                <div class="e__matchScroll" style="overflow-x: hidden !important;">
                    <div class="e__featuredBox mr-5" @click="createMatch()">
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
            </div>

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

            <div class="e__bubble mt-8">
                <h1 class="e__label mb-5">Host Rating</h1>
                <v-icon icon="mdi-octagram" style="font-size: 70px" color="#3011AD"></v-icon> 
                <v-icon icon="mdi-octagram" style="font-size: 70px" color="#3011AD"></v-icon> 
                <v-icon icon="mdi-octagram" style="font-size: 70px" color="#3011AD"></v-icon> 
                <v-icon icon="mdi-octagram" style="font-size: 70px" color="#3011AD"></v-icon> 
                <v-icon icon="mdi-octagram" style="font-size: 70px" color="#d7d7d7"></v-icon>
                <p style="font-size: 30px;" class="mt-5"> <v-icon icon="mdi-check-circle-outline" color="green"></v-icon> <strong>Good standing.</strong> Approved for future hosting.</p>
            </div>

            <h1 class="e__label mt-8">Past Matches</h1>

            <center>
                <div style="color: #b3b3b3; font-size: 40px; padding: 40px">
                    <v-icon icon="mdi-creation" style="font-size: 100px" color="gray" class="mb-8"></v-icon> <br>
                    <div style="width: 600px">
                        You haven't created any matches yet. Completed matches you've created will show up here.
                    </div>
                </div>
            </center>

        </div>
        <!-- END My Matches Section -->

        <!-- BEGIN Create Match Section -->
        <div :class="{'e__section':true, 'active':(this.viewOption == 'createMatch')}" v-if="this.viewOption == 'createMatch'">
            
            <h1 class="e__label mb-3" style="font-size: 55px !important;">Create a New Match</h1>
            <div style="margin: 0; font-size: 35px;" class="d-flex mb-5"> <v-chip style="font-size: 35px; padding: 25px" color="primary">Step {{ this.createMatchState + 1 }}</v-chip> <p class="my-auto ml-4">{{ (this.createMatchState == 0) ? 'Enter location details' : 'Enter team details'}}</p> </div>
            <v-progress-linear :model-value="33.33 * (this.createMatchState+1)" color="primary" style="height: 20px; border-radius: 20px;"></v-progress-linear>
            
            <div :class="{'e__subsection':true, 'active':(this.createMatchState == 0)}" v-if="this.createMatchState == 0">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Venue</h1>
                    <p class="e__subLabel m-0">Where is your match located?</p>
                    <input class="mt-5 mb-3" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Street Address" />
                    <a style="font-size: 35px">Use my Current Location</a>
                    <v-radio-group class="mt-6">
                        <v-radio style="font-size: 35px" value="1" class="mb-3">
                            <template v-slot:label>
                                <p class="ml-3 my-auto" style="font-size: 35px; font-family: 'DM Sans'; color: black; font-weight: 700;">Outdoor Venue</p>
                            </template>
                        </v-radio>
                        <v-radio style="font-size: 35px" value="2">
                            <template v-slot:label>
                                <p class="ml-3 my-auto" style="font-size: 35px; font-family: 'DM Sans'; color: black; font-weight: 700;">Indoor Venue</p>
                            </template>
                        </v-radio>
                    </v-radio-group>
                </div>

                <div class="e__bubble mt-5">
                    <h1 class="e__label large">Field Name / Number</h1>
                    <p class="e__subLabel m-0">At which field is your game happening?</p>
                    <input class="mt-5" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Name / Number" />
                </div>
            </div>

            <div :class="{'e__subsection':true, 'active':(this.createMatchState == 1)}" v-if="this.createMatchState == 1">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Team One</h1>
                    <p class="e__subLabel m-0">Select or create the first team playing.</p>
                    <input class="mt-5 mb-3" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Search playmaker&reg; team catalog" />
                    <a style="font-size: 35px">Use my Default Team</a>
                </div>
                <div class="mt-8" style="font-size: 50px; font-weight: 900; color: gray;"><center>vs</center></div>
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Team Two</h1>
                    <p class="e__subLabel m-0">Select or create the second team playing.</p>
                    <input class="mt-5 mb-3" type="text" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 40px !important;" placeholder="Search playmaker&reg; team catalog" />
                    <a style="font-size: 35px">Use my Default Team</a>
                </div>
            </div>

            <div :class="{'e__subsection':true, 'active':(this.createMatchState == 2)}" v-if="this.createMatchState == 2">
                <div class="e__bubble mt-8">
                    <h1 class="e__label large">Event Time</h1>
                    <p class="e__subLabel m-0">When is your match occuring?</p>
                    <v-row class="mt-5 mb-3">
                        <v-col cols="6">
                            <p style="font-size: 30px"><strong>Select Date</strong></p>
                            <input type="date" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 30px" />
                        </v-col>
                        <v-col cols="6">
                            <p style="font-size: 30px"><strong>Select Time</strong></p>
                            <input type="time" style="width: 100%; padding: 20px; background: white; border-radius: 20px; font-size: 30px" />
                        </v-col>
                    </v-row>
                    <a style="font-size: 35px">It's happening right now</a>
                </div>
            </div>

            <button class="e__action gray mt-8 px-15 mr-5" @click="stepCreateMatch(this.createMatchState, false)" v-if="this.createMatchState > 0">Go Back</button>
            <button class="e__action mt-8 px-15" @click="stepCreateMatch(this.createMatchState, true)">{{ (this.createMatchState == 2) ? 'Create Match' : 'Continue' }}</button>

        </div>
        <!-- END Create Match Section -->

        <!-- BEGIN Footer -->
        <div class="e__center">
             <div class="e__footerBox">
                <v-img :src="logoGray" width="300" class="d-inline-block mt-10 mb-1"></v-img>
                <p class=e__footerText>&copy; {{ new Date().getFullYear() }} Alviva, LLC.</p>
             </div>
        </div>
        <!-- END Footer -->

        <!-- BEGIN Bottom Spacer -->
        <div class="e__bottomSpacer"></div>
        <!-- END Bottom Spacer -->

    </div>
    <!-- END Main Container -->

</template>

<script>
import '../../assets/match.css';
import logo from '../../assets/images/playmaker.svg';
import logoGray from '../../assets/images/playmaker-gray.svg';
import vsIcon from '../../assets/images/vs.svg';
import unknownUser from '../../assets/images/user.jpg';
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
            playerLeaderboard: {},
            sortOption: "upcoming",
            playerLeaderOption: "Goals",
            createMatchState: 0,
            logo,
            logoGray,
            vsIcon,
            unknownUser,
            login: () => {
                loginWithRedirect();
            },
            logout: () => {
                logout({
                    logoutParams: {
                        returnTo: window.location.origin,
                    }
                });
            },
            user,
            isAuthenticated,
            isLoading
        }
    },
    async mounted() {
        this.teams = await this.$store.dispatch('team/getAllTeams');
        this.upcoming = await this.$store.dispatch('match/getMatches', {
            "dateOffset": -(new Date().getTimezoneOffset()),
            "offset": 0,
            "type": "upcoming"
        });
        if(this.upcoming.results.length == 0) {
            this.completed = await this.$store.dispatch('match/getMatches', {
                "dateOffset": -(new Date().getTimezoneOffset()),
                "offset": 0,
                "type": "completed"
            });
            this.displayMatches = this.completed;
            this.sortOption = "completed";
        } else {
            this.displayMatches = this.upcoming;
        }
        if(this.$route.query.t != undefined) {
            await this.changeTab(this.$route.query.t);
        }
        this.loading = this.isLoading;
    },
    watch: {
        searchTeams(val) {
            if (val.length > 2) {
                this.$nextTick(() => this.searchTeams.pop())
            }
        },
        isLoading(val) {
            this.loading = val;
        }
    },
    methods: {
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        async changeTabs(state) {
            this.displayMatches = [];
            this.sortOption = (state == 0) ? "upcoming" : "completed";
            this.teams = (this.teams.length > 0) ? this.teams : await this.$store.dispatch('team/getAllTeams');
            this.upcoming = (Object.keys(this.upcoming).length > 0) ? this.upcoming : await this.$store.dispatch('match/getMatches', {
                "dateOffset": -(new Date().getTimezoneOffset()),
                "offset": 0,
                "type": "upcoming"
            });
            this.completed = (Object.keys(this.completed).length > 0) ? this.completed : await this.$store.dispatch('match/getMatches', {
                "dateOffset": -(new Date().getTimezoneOffset()),
                "offset": 0,
                "type": "completed"
            });
            if(this.searchTeams.length > 0) { this.performSearch(); } else { this.displayMatches = (state === 0) ? this.upcoming : this.completed; }
        },
        async performSearch() {
            this.teamArray = this.searchTeams.map(item => item.teamId);
            if(this.searchTeams.length > 0) {
                this.displayMatches = [];
                this.displayMatches = await this.$store.dispatch('match/getMatches', {
                        "dateOffset": -(new Date().getTimezoneOffset()),
                        "offset": 0,
                        "type": this.sortOption,
                        "searchTeams": this.teamArray
                });
            } else {
                this.displayMatches = (this.sortOption == "upcoming") ? this.upcoming : this.completed;
            }
        },
        async changeTab(state) {
            if(state == 'leader' && Object.keys(this.playerLeaderboard).length === 0) 
                await this.updateLeaderboard();
            if(state == 'myMatches' && !this.isAuthenticated)
                this.login();
            else
                this.viewOption = state;
        },
        async updateLeaderboard() {
            var x = 1;
            this.playerLeaderboard = await this.$store.dispatch('player/getPlayerLeaderboard', {
                "statType": this.playerLeaderOption,
                "offset": 0
            });
            this.playerLeaderboard.results.forEach( (player) => { player.position = x++ });
        },
        async loadMore(type, option) {
            if(type == 0) {
                if(this.searchTeams.length > 0) {
                    this.teamArray = this.searchTeams.map(item => item.teamId);
                    var matches = await this.$store.dispatch('match/getMatches', {
                        "dateOffset": -(new Date().getTimezoneOffset()),
                        "offset": this.displayMatches.offset,
                        "type": this.sortOption,
                        "searchTeams": this.teamArray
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
                    var matches = await this.$store.dispatch('match/getMatches', {
                        "dateOffset": -(new Date().getTimezoneOffset()),
                        "offset": target.offset,
                        "type": option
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
            } else if(type == 1) {
                var players = await this.$store.dispatch('player/getPlayerLeaderboard', {
                    "statType": this.playerLeaderOption,
                    "offset": this.playerLeaderboard.offset
                });
                var x = this.playerLeaderboard.offset + 1;
                players.results.forEach((player) => { 
                    player.position = x++;
                    this.playerLeaderboard.results.push(player);
                });
                this.playerLeaderboard.hasMore = players.hasMore;
                this.playerLeaderboard.offset = players.offset;
            }
        },
        createMatch() {
            this.createMatchState = 0;
            this.viewOption = 'createMatch';
        },
        stepCreateMatch(state, forward) {
            this.createMatchState = (forward) ? state + 1 : state - 1;
        },
        openMatch(id) {
            window.location.href = `/match/${id}`;
        },
        getItemText(item) {
            return `${item.club.clubName} ${item.league.leagueName} ${item.gender}${item.ageDivision.toString().substr(2)}`;
        },
        getMatchTime(match) {
            return (match.startTime < new Date()) ? this.momentUnix(match.startTime).format("h:mm A") : this.momentUnix(match.startTime-(300_000)).format("h:mm A");
        },
        getMatchStatus(match, type) {
            return (match.startTime > new Date() || match.state < 3) ? (type == 'featured') ? "Scheduled" : "Waiting to Start" : (match.period == 0) ? "In First Half" : (match.period == 1) ? "In Halftime" : (match.period == 2) ? "In Second Half" : (match.period == 3) ? "In Penalty Kicks" : "Game Finished";
        },
        copyLink(id) {
            navigator.clipboard.writeText(`https://alviva.live/${id}`);
        }
    }
}
</script>