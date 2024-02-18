<template>

    <head>
        <meta name="viewport" content="width=device-width,height=device-height,initial-scale=0.4,user-scalable=no">
    </head>

    <v-progress-linear
        class="g__loader"
        indeterminate
        v-if="this.loading"
    ></v-progress-linear>

    <!-- BEGIN Player Card Dialog -->
    <v-dialog v-model="this.playerCardDialog" width="90%">
        <div class="m__playerCards">
            <div v-for="playerCard in this.checkIn.playerCards" >
                <v-card class="m__playerCard mb-5" elevation="0" v-if="this.checkIn.cardView == 'all' || (this.checkIn.cardView == 'single' && playerCard.playerId == this.checkIn.targetCard)">
                    <v-row class="inner">   
                        <v-col cols="4" class="left my-auto">
                            <img class="g__playerAvatar inline playerCard mb-15" :src="playerCard.userImage">
                            <h1 class="playerName">{{ `${playerCard.firstName} ${playerCard.lastName}` }}</h1>
                            <h2>{{ getTeamName(this.currentTeam) }}</h2>
                            <h2 class="mt-10">{{ playerCard.coachName }}</h2>
                            <div class="mt-10"># <span class="playerNumber">{{ playerCard.playerNumber }}</span></div>
                        </v-col>
                        <v-col cols="8" class="right">
                            <strong>Card Information</strong>
                            <hr>
                            <v-row class="m__cardInfoRow mt-5">
                                <v-col cols="6">
                                    <strong>Term</strong>
                                    <h1 class="mt-1">SUMMER 2023</h1>
                                </v-col>
                                <v-col cols="6">
                                    <strong>Team Identifier</strong>
                                    <h1 class="mt-1">{{ playerCard.teamIdentifier }}</h1>
                                </v-col>
                            </v-row>
                            <v-row class="m__cardInfoRow mt-5">
                                <v-col cols="6">
                                    <strong>Club Identifier</strong>
                                    <h1 class="mt-1">{{ playerCard.clubIdentifier }}</h1>
                                </v-col>
                                <v-col cols="6">
                                    <strong>Association Identifier</strong>
                                    <h1 class="mt-1">{{ playerCard.associationIdentifier }}</h1>
                                </v-col>
                            </v-row>
                            <strong>Player Information</strong>
                            <hr>
                            <v-row class="m__cardInfoRow mt-5">
                                <v-col cols="6">
                                    <strong>Date of Birth</strong>
                                    <h1 class="mt-1">{{playerCard.dob.substring(0, playerCard.dob.indexOf(" "))}}</h1>
                                </v-col>
                                <v-col cols="6">
                                    <strong>Player Identifier</strong>
                                    <h1 class="mt-1">{{ `ALVA-${playerCard.playerId}` }}</h1>
                                </v-col>
                            </v-row>
                            <v-img :src="logoGray" width="175" class="mt-15"></v-img>
                        </v-col>
                    </v-row>
                </v-card>
            </div>
        </div>
        <div class="m__playerCard_alert">
            <img :src="rotate">
            <p class="text">Please rotate your device horizontally in order to view player card(s).</p>
            <button class="button mt-10" @click="this.playerCardDialog = false">Close</button>
        </div>
    </v-dialog>
    <!-- END Player Card Dialog -->

    <!-- BEGIN Delay Game Dialog -->
    <v-dialog v-model="this.delayGame.dialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Update Kickoff Time</h3>
            <p class="subtitle">Choose a new kickoff time</p>
            <v-row class="mt-5">
                <v-col cols="4" class="my-auto">
                    <input type="text" class="m__timeInput" placeholder="Hour" v-model="this.delayGame.hour" />
                </v-col>
                <v-col cols="4" class="my-auto">
                    <input type="text" class="m__timeInput" placeholder="Minute" v-model="this.delayGame.minute" />
                </v-col>
                <v-col cols="4">
                    <select class="m__ampm" v-model="this.delayGame.ampm">
                        <option value="am">AM</option>
                        <option value="pm">PM</option>
                    </select>
                </v-col>
            </v-row>
            <p class="error mt-5" v-if="this.delayGame.error">Please enter a valid time</p>
            <v-row class="mt-10">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.delayGame.dialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="updateStartTime(1)">Update</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Delay Game Dialog -->

    <!-- BEGIN Reset Game Dialog -->
    <v-dialog v-model="this.resetGame.dialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Reset Match</h3>
            <p class="subtitle">Choose a new kickoff time</p>
            <p style="font-size: 30px"><strong>Select Date</strong></p>
            <input type="date" v-model="this.resetGame.date" class="m__timeInput block" />
            <p style="font-size: 30px" class="mt-5"><strong>Select Time</strong></p>
            <v-row>
                <v-col cols="4" class="my-auto">
                    <input type="text" class="m__timeInput" placeholder="Hour" v-model="this.resetGame.hour" />
                </v-col>
                <v-col cols="4" class="my-auto">
                    <input type="text" class="m__timeInput" placeholder="Minute" v-model="this.resetGame.minute" />
                </v-col>
                <v-col cols="4">
                    <select class="m__ampm" v-model="this.resetGame.ampm">
                        <option value="am">AM</option>
                        <option value="pm">PM</option>
                    </select>
                </v-col>
            </v-row>
            <p class="error mt-5" v-if="this.resetGame.error">Please enter all required fields</p>
            <p class="error mt-5" v-if="this.resetGame.valid">Please enter a valid time</p>
            <v-row class="mt-10">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.resetGame.dialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="resetMatch()">Reset</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Reset Game Dialog -->
    
    <!-- BEGIN Confirmation Dialog -->
    <v-dialog v-model="this.confirm.dialog" width="80%">
        <div class="m__dialog">
            <h3 class="title">Heads Up</h3>
            <p class="subtitle">{{ this.confirm.text }}</p>
            <v-row class="mt-5">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.confirm.dialog = false">No</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="confirmOption()">Yes</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Confirmation Dialog -->

    <!-- BEGIN Add Goal Dialog -->
    <v-dialog v-model="this.addGoal.dialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Add Goal</h3>
            <p class="subtitle">Please select the player who scored</p>
            <v-row class="mt-5">
                <v-col cols="8">
                    <p class="g__label">Team</p>
                    <div class="d-flex align-start">
                        <img :src="(this.addGoal.team == 0) ? this.matchInfo.teams.team1.club.clubImage : this.matchInfo.teams.team2.club.clubImage" :class="{'g__clubAvatar':true, 'my-auto':true, 'blue':(this.addGoal.team == 0), 'red':(this.addGoal.team == 1)}" />
                        <h1 class="ml-4 my-auto">{{ (this.addGoal.team == 0) ? getTeamName(this.matchInfo.teams.team1) : getTeamName(this.matchInfo.teams.team2) }}</h1>
                    </div>
                </v-col>
                <v-col cols="4">
                    <p class="g__label">Game Time</p>
                    <h1 class="g__label m__gameTime">{{ this.game.gameSubTimer }}</h1>
                </v-col>
            </v-row>
            <p class="g__label mt-10">Scoring Player</p>
            <v-autocomplete
                v-model="this.addGoal.player"
                :items="this.addGoal.players"   
                :item-title="getPlayerTitle" item-value="playerId"
                :menu-props="{ maxHeight: 500 }"
                class="m__select mt-3 mb-3"
                chips filled>
                <template v-slot:chip="{ props, item }">
                    <v-chip v-bind="props" class="m__selectChip">
                        <v-avatar left class="g__playerAvatar chip mr-4">
                            <v-img :src="item.raw.userImage"></v-img>
                        </v-avatar>
                        {{ `${item.raw.firstName} ${item.raw.lastName}` }}
                    </v-chip>
                </template>
                <template v-slot:item="{ props, item }">
                    <v-row v-bind="props" class="m__selectItem">
                        <v-col cols="2">
                            <v-avatar class="g__playerAvatar select">
                                <v-img :src="item.raw.userImage"></v-img>
                            </v-avatar>
                        </v-col>
                        <v-col cols="7" class="my-auto pl-3">
                            <h2 class="m-0">{{ `${item.raw.firstName} ${item.raw.lastName}` }}</h2>
                        </v-col>
                        <v-col class="m__selectNumber_container my-auto">
                            # <span class="m__selectNumber">{{ item.raw.playerNumber }}</span>
                        </v-col>
                    </v-row>
                </template>
            </v-autocomplete>
            <v-radio-group class="mt-8" v-model="this.addGoal.type" v-if="this.matchInfo.gameTime.period != 3">
                <v-radio class="m__radioLabel" value="OWN_GOAL">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Own Goal</div>
                    </template>
                </v-radio>
                <v-radio class="m__radioLabel mt-5" value="PENALTY_KICK">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Penalty Kick</div>
                    </template>
                </v-radio>
                <v-radio class="m__radioLabel mt-5" value="HEADER_GOAL">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Header Goal</div>
                    </template>
                </v-radio>
            </v-radio-group>
            <v-row class="mt-10">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.addGoal.dialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="pushGoal()" :disabled="!this.addGoal.enabled">Add Goal</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Add Goal Dialog -->

    <!-- BEGIN Add Event Dialog -->
    <v-dialog v-model="this.addEvent.dialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Add Event</h3>
            <p class="subtitle">Please enter the event which occurred</p>
            <v-row class="mt-3">
                <v-col cols="8">
                    <p class="g__label">Team</p>
                    <v-autocomplete
                        v-model="this.addEvent.team"
                        class="m__select mt-3"
                        :items="[{ name: getTeamName(this.matchInfo.teams.team1), id: 0 }, { name: getTeamName(this.matchInfo.teams.team2), id: 1 }]"
                        item-title="name" item-value="id"
                        @update:modelValue="setEventTeam(false)"
                        :menu-props="{ maxHeight: 500, 'font-size': '30px !important'}"
                        chips>
                            <template v-slot:chip="{ props, item }">
                                <h2 v-bind="props">{{ item.raw.name }}</h2>
                            </template>
                            <template v-slot:item="{ props, item }">
                                <div class="pa-10" v-bind="props">
                                    <h2>{{ item.raw.name }}</h2>
                                </div>
                            </template>
                    </v-autocomplete>
                </v-col>
                <v-col cols="4">
                    <p class="g__label">Game Time</p>
                    <h1 class="g__label m__gameTime">{{ this.game.gameSubTimer }}</h1>
                </v-col>
            </v-row>
            <p class="g__label mt-5">Player / Coach Involved</p>
            <v-autocomplete
                v-model="this.addEvent.player"
                :items="this.addEvent.players"   
                :item-title="getPlayerTitle" :item-value="getItemValue"
                :menu-props="{ maxHeight: 500 }"
                class="m__select mt-3 mb-3"
                chips filled>
                <template v-slot:chip="{ props, item }">
                    <v-chip v-bind="props" class="m__selectChip">
                        <v-avatar left class="g__playerAvatar chip mr-4">
                            <v-img :src="item.raw.userImage"></v-img>
                        </v-avatar>
                        {{ `${item.raw.firstName} ${item.raw.lastName}` }}
                    </v-chip>
                </template>
                <template v-slot:item="{ props, item }">
                    <v-row v-bind="props" class="m__selectItem">
                        <v-col cols="2">
                            <v-avatar class="g__playerAvatar select">
                                <v-img :src="item.raw.userImage"></v-img>
                            </v-avatar>
                        </v-col>
                        <v-col cols="7" class="my-auto pl-3">
                            <h2 class="m-0">{{ `${item.raw.firstName} ${item.raw.lastName}` }}</h2>
                        </v-col>
                        <v-col class="m__selectNumber_container my-auto" v-if="'playerId' in item.raw">
                            # <span class="m__selectNumber">{{ item.raw.playerNumber }}</span>
                        </v-col>
                    </v-row>
                </template>
            </v-autocomplete>
            <p class="g__label mt-5">Event Type</p>
            <v-autocomplete 
              v-model="this.addEvent.type"
              class="m__select mt-3"
              :items="[ { event: 'Yellow Card', id: 'YELLOW_CARD' }, { event: 'Red Card', id: 'RED_CARD' }, { event: 'Ejection', id: 'EJECTION' }]"
              item-title="event" item-value="id"
              :menu-props="{ maxHeight: 500, 'font-size':'30px !important' }"
              chips>
                <template v-slot:chip="{ props, item }">
                    <h2 v-bind="props">{{item.raw.event}}</h2>
                </template>
                <template v-slot:item="{ props, item }">
                  <div style="padding: 25px;" v-bind="props">
                    <h2>{{item.raw.event}}</h2>
                  </div>
                </template>
            </v-autocomplete>
            <v-row class="mt-10">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.addEvent.dialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="pushEvent()" :disabled="!this.addEvent.enabled">Add Event</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Add Event Dialog -->

    <!-- BEGIN Edit Event Dialog -->
    <v-dialog v-model="this.editEvent.dialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Edit Event</h3>
            <p class="subtitle">Review event details</p>
            <p class="g__label mt-3">Team</p>
            <v-autocomplete
                v-model="this.editEvent.team"
                class="m__select mt-3"
                :items="[{ name: getTeamName(this.matchInfo.teams.team1), id: 0 }, { name: getTeamName(this.matchInfo.teams.team2), id: 1 }]"
                item-title="name" item-value="id"
                @update:modelValue="setEventTeam(true)"
                :menu-props="{ maxHeight: 500, 'font-size': '30px !important'}"
                chips>
                    <template v-slot:chip="{ props, item }">
                        <h2 v-bind="props">{{ item.raw.name }}</h2>
                    </template>
                    <template v-slot:item="{ props, item }">
                        <div class="pa-10" v-bind="props">
                            <h2>{{ item.raw.name }}</h2>
                        </div>
                    </template>
            </v-autocomplete>
            <p class="g__label mt-8">Game Time</p>
            <div class="m__editGameTime mt-3">
                <h1>
                    <v-icon icon="mdi-minus" color="red" class="mr-3" @click="changeEventTime(0)"></v-icon> {{ this.editEvent.gameTime }} <v-icon icon="mdi-plus" color="green" class="mr-3" @click="changeEventTime(1)"></v-icon>
                </h1>
                <p class="half mt-2">{{ this.editEvent.half }}</p>
                <p class="error">{{ this.editEvent.errorMessage }}</p>
            </div>
            <p class="g__label mt-8">Event Type</p>
            <v-autocomplete 
              v-model="this.editEvent.type"
              class="m__select mt-3"
              :items="[ { event: 'Yellow Card', eventType: 'YELLOW_CARD' }, { event: 'Red Card', eventType: 'RED_CARD' }, { event: 'Ejection', eventType: 'EJECTION' }, { event: 'Goal', eventType: 'GOAL'}]"
              item-title="event" item-value="eventType"
              :menu-props="{ maxHeight: 500, 'font-size':'30px !important' }"
              @update:modelValue="this.editEvent.goalType = this.editEvent.type"
              chips>
                <template v-slot:chip="{ props, item }">
                    <h2 v-bind="props">{{item.raw.event}}</h2>
                </template>
                <template v-slot:item="{ props, item }">
                  <div style="padding: 25px;" v-bind="props">
                    <h2>{{item.raw.event}}</h2>
                  </div>
                </template>
            </v-autocomplete>
            <p class="g__label mt-8">Player / Coach Involved</p>
            <v-autocomplete
                v-model="this.editEvent.player"
                :items="this.editEvent.players"   
                :item-title="getPlayerTitle" :item-value="getItemValue"
                :menu-props="{ maxHeight: 500 }"
                class="m__select mt-3 mb-3"
                chips filled>
                <template v-slot:chip="{ props, item }">
                    <v-chip v-bind="props" class="m__selectChip">
                        <v-avatar left class="g__playerAvatar chip mr-4">
                            <v-img :src="item.raw.userImage"></v-img>
                        </v-avatar>
                        {{ `${item.raw.firstName} ${item.raw.lastName}` }}
                    </v-chip>
                </template>
                <template v-slot:item="{ props, item }">
                    <v-row v-bind="props" class="m__selectItem">
                        <v-col cols="2">
                            <v-avatar class="g__playerAvatar select">
                                <v-img :src="item.raw.userImage"></v-img>
                            </v-avatar>
                        </v-col>
                        <v-col cols="7" class="my-auto pl-3">
                            <h2 class="m-0">{{ `${item.raw.firstName} ${item.raw.lastName}` }}</h2>
                        </v-col>
                        <v-col class="m__selectNumber_container my-auto" v-if="'playerId' in item.raw">
                            # <span class="m__selectNumber">{{ item.raw.playerNumber }}</span>
                        </v-col>
                    </v-row>
                </template>
            </v-autocomplete>
            <v-radio-group class="mt-8" v-model="this.editEvent.goalType" v-if="['OWN_GOAL', 'PENALTY_KICK', 'HEADER_GOAL', 'GOAL'].includes(this.editEvent.goalType)">
                <v-radio class="m__radioLabel" value="OWN_GOAL">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Own Goal</div>
                    </template>
                </v-radio>
                <v-radio class="m__radioLabel mt-5" value="PENALTY_KICK">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Penalty Kick</div>
                    </template>
                </v-radio>
                <v-radio class="m__radioLabel mt-5" value="HEADER_GOAL">
                    <template v-slot:label>
                        <div class="m__radioLabel ml-3">Header Goal</div>
                    </template>
                </v-radio>
            </v-radio-group>
            <v-row class="mt-10">
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.editEvent.dialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="pushEventUpdate()" :disabled="!this.editEvent.enabled">Update Event</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Edit Event Dialog -->

    <!-- BEGIN Time Confirmation Dialog -->
    <v-dialog v-model="this.timeConfirmationDialog" width="85%">
        <div class="m__dialog">
            <h3 class="title">Confirm Game Time</h3>
            <p class="subtitle">Verify details are correct</p>

            <v-row class="my-10">
                <v-col cols="6">
                    <center>
                        <p style="font-size: 35px">Half Length</p>
                        <h1 class="time" style="font-size: 70px"><strong>{{ getTimeValue('half') }}</strong></h1>
                        <p class="label" style="font-size: 40px;"><strong>min</strong></p>
                    </center>
                </v-col>
                <v-col cols="6">
                    <center>
                        <p style="font-size: 35px">Halftime Length</p>
                        <h1 class="time" style="font-size: 70px"><strong>{{ getTimeValue('halftime') }}</strong></h1>
                        <p class="label" style="font-size: 40px;"><strong>min</strong></p>
                    </center>
                </v-col>
            </v-row>
            
            <v-row>
                <v-col cols="6">
                    <button class="m__primary_button red" @click="this.timeConfirmationDialog = false">Cancel</button>
                </v-col>
                <v-col>
                    <button class="m__primary_button" @click="(this.matchInfo.state < 3) ? step() : updateSettings()">Confirm</button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END Time Confirmation Dialog -->

    <!-- BEGIN Main Container -->
    <div class="m__container" v-if="!this.loading && (this.matchInfo != false)">

        <!-- BEGIN Nav Top -->
        <div class="g__navTop m">
            <div class="g__topGradient"></div>

            <div class="g__navHead m">

                <div class="d-flex justify-content-between mb-8" style="width: 100%;">
                    <div class="my-auto">
                        <v-img :src="logo" @click="redirect('/')" width="275"></v-img>
                    </div>
                    <div class="e__signIn d-flex justify-content-between my-auto" @click="this.isAuthenticated ? redirect('/?t=myMatches') : login()">
                        <v-img :src="this.isAuthenticated ? this.user.picture : unknownProfileImg" class="g__userAvatar avatar mr-3"></v-img>
                        <a style="font-size: 35px" class="my-auto">{{ this.isAuthenticated ? `${this.user.given_name} ${this.user.family_name}` : "Sign In" }}</a>
                    </div>
                </div>

                <v-progress-linear 
                    :indeterminate="this.matchInfo.state != 3"
                    v-model="this.game.progress"
                    color="#6847ED" class="g__gameProgressBar mt-7"
                ></v-progress-linear>
                <v-row no-gutters class="py-2">
                    <v-col cols="8" class="g__statusMessage" v-if="this.matchInfo.state != 3">
                        <p class="m__stepLabel">STEP {{ this.matchInfo.state + 1 }}</p>
                        <p class="m__stepInstruction" v-if="this.matchInfo.state != 2">Check in <strong>{{ getTeamName(this.currentTeam) }}</strong></p>
                        <p class="m__stepInstruction" v-if="this.matchInfo.state == 2">Configure match settings</p>
                    </v-col>
                    <v-col cols="8" class="g__statusMessage" v-if="this.matchInfo.state == 3">
                        <div class="g__gameTimer">{{ this.game.gameTimer }}</div>
                        <div class="g__gameSubTimer" v-if="!this.gameWaiting && (this.matchInfo.gameTime.period == 0 || this.matchInfo.gameTime.period == 2)">{{ this.game.addlTime }}</div>
                        <span class="m__statusText" v-if="this.gameWaiting">until kickoff</span>
                        <div class="d-flex align-start mt-2" v-if="this.gameWaiting">
                            <v-progress-circular
                                size=50
                                indeterminate
                                color="primary"
                                class="my-auto"
                            ></v-progress-circular>
                            <p class="m__statusText ml-7 my-auto">Waiting for match to start...</p>
                        </div>
                        <div class="d-flex align-start mt-2" v-if="!this.gameWaiting">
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
                    </v-col>
                    <v-col cols="4" class="m__teams my-auto">
                        <img :src="this.matchInfo.teams.team1.club.clubImage" :class="{'g__clubAvatar':true, 'inline':true, 'active':(this.matchInfo.state == 0), 'blue':(this.matchInfo.state >= 2)}">
                        <img :src="vsIcon" class="vs_icon">
                        <img :src="this.matchInfo.teams.team2.club.clubImage" :class="{'g__clubAvatar':true, 'inline':true, 'active':(this.matchInfo.state == 1), 'red':(this.matchInfo.state >= 2)}">
                    </v-col>
                </v-row>
            </div>
        </div>
        <!-- END Nav Top -->

        <!-- BEGIN Nav Controls -->
        <div class="m__mainControls">
            <v-row class="px-10">
                <v-col cols="7" class="my-auto d-flex" v-if="this.matchInfo.state != 3">
                    <v-chip class="m__labelChip pa-7 mr-4">Next</v-chip>
                    <span class="m__instruction">{{ (this.matchInfo.state == 0) ? 'Check in Team 2' : (this.matchInfo.state == 1) ? 'Configure settings' : 'Enter events' }}</span>
                </v-col>
                <v-col cols="5" v-if="this.matchInfo.state != 3">
                    <button class="m__primary_button" @click="step()">Continue</button>
                </v-col>
                <v-col cols="2" v-if="this.matchInfo.state == 3">
                    <button class="btn btn-light" @click="this.toggleSettings = !this.toggleSettings; this.toggleEvents = false;"><v-icon class="m__settingsIcon">{{ (this.toggleSettings) ? 'mdi-close' : 'mdi-cog' }}</v-icon></button>
                </v-col>
                <v-col :cols="(this.finishGame) ? 5 : 10" v-if="this.matchInfo.state == 3">
                    <button class="btn btn-light" @click="this.toggleEvents = !this.toggleEvents; this.toggleSettings = false;">{{ (this.toggleEvents) ? 'Controls' : 'Events' }}</button>
                </v-col>
                <v-col cols="5" v-if="this.matchInfo.state == 3 && this.finishGame">
                    <button class="m__primary_button" @click="openConfirmation(4)" :disabled="!this.finishGame">Finish Game</button>
                </v-col>
            </v-row>
        </div>
        <!-- END Nav Controls -->

        <!-- BEGIN Team Check-in -->
        <div class="m__content step teamCheckIn active pa-8 pt-10" v-if="this.matchInfo.state == 0 || this.matchInfo.state == 1" id="teamCheckIn">
            <h1 class="m__teamName">{{ getTeamName(this.currentTeam) }}</h1>
            <p class="m__clubName">{{ (this.currentTeam.coach != null) ? this.currentTeam.coach.lastName : "" }}</p>
            
            <button class="m__viewCards_button mt-10" @click="openAllCards()" elevation=0 depressed outlined>View All Player Cards <v-icon icon="mdi-cards" class="ml-3 mb-2" color="#6847ED"></v-icon></button>
            <hr class="mt-10 mb-5">
            
            <p class="g__label">Manager</p>
            <v-row class="mb-10 mt-3">
                <v-col cols="2" class="my-auto">
                    <v-img :src="this.currentTeam.manager.userImage" class="m__managerAvatar"></v-img>
                </v-col>
                <v-col cols="10" class="my-auto">
                    <h1 class="m__managerName">{{ `${this.currentTeam.manager.firstName} ${this.currentTeam.manager.lastName}` }}</h1>
                </v-col>
            </v-row>
            
            <div class="d-flex justify-space-between mb-8">
                <p class="g__label my-auto">Players</p>
                <button class="m__markAll_button my-auto" @click="markAll()" elevation=0>Mark All Present</button>
            </div>
            
            <div v-for="player in this.currentTeam.players" v-if="this.loadPlayers">
                <div class="m__playerThumb" v-if="!player.isCoach" :id="`player${player.playerId}`">
                    <v-row>
                        <v-col cols="2" class="my-auto">
                            <v-img :src="player.userImage" class="g__playerAvatar"></v-img>
                        </v-col>
                        <v-col cols="8" class="m__playerThumb_info my-auto">
                            <h1>{{ `${player.firstName} ${player.lastName}` }}</h1>
                            <p class="dob"><strong>DOB</strong> {{ player.dob.substring(0, player.dob.indexOf(' ')) }}</p>
                        </v-col>
                        <v-col cols="2" class="m__playerThumb_number my-auto">
                            # <span class="number">{{ player.playerNumber }}</span>
                        </v-col>
                    </v-row>
                    <p class="g__alert mt-3 mb-7" :id="`playerAlert${player.playerId}`"><v-chip class="g__alertChip mr-2">Heads Up</v-chip> Please mark {{ player.firstName }}'s attendance status.</p>                  
                    <hr>
                    <v-row class="pa-3">
                        <v-col cols="6 my-auto">
                            <v-radio-group v-model="this.checkIn.teamAttendance[player.playerId]" inline>
                                <v-radio class="m__presentRadio" value="present">
                                    <template v-slot:label>
                                        <div class="m__radioLabel ml-3">Present</div>
                                    </template>
                                </v-radio>
                                <v-radio class="m__absentRadio ml-10" value="absent">
                                    <template v-slot:label>
                                        <div class="m__radioLabel ml-3">Absent</div>
                                    </template>
                                </v-radio>
                            </v-radio-group>
                        </v-col>
                        <v-col cols="6">
                            <button class="m__viewCard_button" @click="openCard(player.playerId)">View Player Card</button>
                        </v-col>
                    </v-row>
                </div>
            </div>

            <center>
                <div class="e__footerBox">
                    <v-img :src="logoGray" width="250" class="mb-3"></v-img>
                    <p class=e__footerText>&copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.</p>
                </div>
            </center>

        </div>
        <!-- END Team Check-in -->

        <!-- BEGIN Match Settings -->
        <div :class="{'m__content':true, 'step':true, 'gameSettings':true, 'active':(this.matchInfo.state == 2 || this.toggleSettings), 'pa-10':true, 'pt-10':true}" v-if="(this.matchInfo.state == 2 || this.toggleSettings) && !this.toggleEvents">
            <h1 class="g__label ms mt-0">Match Settings</h1>
            
            <div v-if="this.matchInfo.gameTime.period < 2">
                <p class="g__label mt-3">Half Length</p>
                <v-row class="mt-3">
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">30</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halfLength" class="mt-2" value="1800" :checked="this.matchInfo.gameTime.halfLength == 1800" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">35</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halfLength" class="mt-2" value="2100" :checked="this.matchInfo.gameTime.halfLength == 2100" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">40</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halfLength" class="mt-2" value="2400" :checked="this.matchInfo.gameTime.halfLength == 2400" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">45</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halfLength" class="mt-2" value="2700" :checked="this.matchInfo.gameTime.halfLength == 2700" />
                        </label>
                    </v-col>
                </v-row>
                <label class="m__timeopt custom d-flex mt-5">
                    <input type="radio" name="halfLength" class="my-auto" value="custom" :checked="this.matchInfo.gameTime.halfLength != null && ![2700, 2400, 2100, 1800].includes(this.matchInfo.gameTime.halfLength)" />
                    <input type="text" class="ml-5" placeholder="Custom Length (minutes)" id="customHalfLength" :value="(this.matchInfo.gameTime.halfLength != null && ![2700, 2400, 2100, 1800].includes(this.matchInfo.gameTime.halfLength)) ? this.matchInfo.gameTime.halfLength/60 : null"/>
                </label>

                <p class="g__alert mt-8" id="halfLengthAlert"><v-chip color="red" class="g__alertChip mr-2">Heads Up</v-chip> Please select a value for half length.</p>
                <p class="g__alert mt-8" id="halfLengthAlertCustom"><v-chip color="red" class="g__alertChip mr-2">Heads Up</v-chip> Please enter a valid numerical value for half length.</p>

                <p class="g__label mt-8">Halftime Length</p>
                <v-row class="mt-3">
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">5</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halftimeLength" class="mt-2" value="300" :checked="this.matchInfo.gameTime.halftimeLength == 300" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">10</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halftimeLength" class="mt-2" value="600" :checked="this.matchInfo.gameTime.halftimeLength == 600" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">15</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halftimeLength" class="mt-2" value="900" :checked="this.matchInfo.gameTime.halftimeLength == 900" />
                        </label>
                    </v-col>
                    <v-col cols="3">
                        <label class="m__timeopt">
                            <h1 class="time">20</h1>
                            <p class="label">min</p>
                            <input type="radio" name="halftimeLength" class="mt-2" value="1200" :checked="this.matchInfo.gameTime.halftimeLength == 1200" />
                        </label>
                    </v-col>
                </v-row>
                <label class="m__timeopt custom d-flex mt-5">
                    <input type="radio" name="halftimeLength" class="my-auto" value="custom" :checked="this.matchInfo.gameTime.halftimeLength != null && ![300, 600, 900, 1200].includes(this.matchInfo.gameTime.halftimeLength)" />
                    <input type="text" class="ml-5" placeholder="Custom Length (minutes)" id="customHalftimeLength" :value="(this.matchInfo.gameTime.halftimeLength != null && ![300, 600, 900, 1200].includes(this.matchInfo.gameTime.halftimeLength)) ? this.matchInfo.gameTime.halftimeLength/60 : null"/>
                </label>

                <p class="g__alert mt-8" id="halftimeLengthAlert"><v-chip color="red" class="g__alertChip mr-2">Heads Up</v-chip> Please select a value for halftime length.</p>
                <p class="g__alert mt-8" id="halftimeLengthAlertCustom"><v-chip color="red" class="g__alertChip mr-2">Heads Up</v-chip> Please enter a valid numerical value for halftime length.</p>

                <button class="e__action block mt-12" @click="updateSettings()" v-if="this.matchInfo.state == 3">Update Settings</button>
            </div>

            <v-row class="mt-1" v-if="this.matchInfo.gameTime.period < 2">
                <v-col cols="6">
                    <button class="e__action block gray mt-5" @click="this.delayGame.dialog = true" v-if="this.matchInfo.state == 3">Update Kickoff</button>
                </v-col>
                <v-col cols="6">
                    <button class="e__action block red mt-5" @click="this.resetGame.dialog = true" v-if="this.matchInfo.state == 3">Reset Match</button>
                </v-col>
            </v-row>

            <button class="e__action block red mt-5" @click="this.resetGame.dialog = true" v-if="this.matchInfo.gameTime.period >= 2">Reset Match</button>

            <center>
                <div class="e__footerBox">
                    <v-img :src="logoGray" width="250" class="mb-3"></v-img>
                    <p class=e__footerText>&copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.</p>
                </div>
            </center>

        </div>
        <!-- END Match Settings -->

        <!-- BEGIN Game Controls -->
        <div :class="{'m__content':true, 'step':true, 'controls':true, 'active':(this.matchInfo.state == 3)}" v-if="this.matchInfo.state == 3 && !(this.toggleEvents || this.toggleSettings)">
            
            <!-- BEGIN Overlay -->
            <div class="m__overlay" v-if="this.gameWaiting || this.inHalftime || this.gameFinished">   
                <v-row class="h-100">
                    <v-col cols="12" class="my-auto">
                        
                        <div v-if="this.gameWaiting">
                            <v-progress-circular
                                size=100
                                indeterminate
                                color="primary"
                                class="mb-8"
                            ></v-progress-circular>
                            <p class="m__overlayText mb-10">Waiting for match to start...</p>
                            <button class="m__primary_button control" @click="openConfirmation(0)">Start Game</button>
                            <button class="m__primary_button control red ml-5" @click="this.delayGame.dialog = true;">Delay Game</button>
                        </div>

                        <div v-if="this.inHalftime">
                            <v-progress-circular
                                size=100
                                indeterminate
                                color="primary"
                                class="mb-8"
                            ></v-progress-circular>
                            <p class="m__overlayText halftime"><strong>Halftime</strong></p>
                            <p class="m__overlayText length" v-if="this.showHalftimeAlert">Halftime length reached. You may let halftime continue or resume the game.</p>
                            <button class="m__primary_button control mt-10" @click="openConfirmation('resume')">Resume Game</button>
                        </div>

                        <div v-if="this.gameFinished">
                            <p class="m__overlayText halftime"><strong>Game Over</strong></p>
                            <p class="m__overlayText length">This match has finished. You cannot add any new goals or events. You may edit existing events below.</p>
                        </div>
                        
                    </v-col>
                </v-row>
            </div>
            <!-- END Overlay -->

            <!-- BEGIN Game Alert Banner -->
            <div class="m__gameAlert mb-5" v-if="this.showAlert">
                <div class="d-flex align-start">
                    <v-chip class="g__alertChip mr-5 my-auto" color="primary" v-if="this.matchInfo.gameTime.period != 3">Half Length Reached</v-chip> 
                    <p class="my-auto">{{ this.gameAlert }}</p>
                </div>
                <button class="m__primary_button small mt-6" @click="openConfirmation(1)" v-if="this.matchInfo.gameTime.period == 0">Initiate Halftime</button>
                <button class="m__primary_button small mt-6" @click="openConfirmation(4)" v-if="this.matchInfo.gameTime.period == 3">Finish Game</button>
                <v-row class="mt-6" v-if="this.matchInfo.gameTime.period == 2">
                    <v-col cols="6">
                        <button class="m__primary_button small" @click="openConfirmation(4)">Finish Game</button>
                    </v-col>
                    <v-col cols="6">
                        <button class="m__primary_button small" @click="openConfirmation(3)">Go to Penalty Kicks</button>
                    </v-col>
                </v-row>
            </div>
            <!-- END Game Alert Banenr -->

            <!-- BEGIN Controls -->
            <div class="m__controls pa-8">
                <v-row class="mb-5">
                    <v-col cols="6">
                        <button class="m__goalButton blue" @click="openGoal(0)">
                            <img :src="this.matchInfo.teams.team1.club.clubImage" class="g__clubAvatar large blue inline">
                            <div class="m__goalText blue">
                                Add goal for
                                <div class="m__teamName blue">
                                    <p class="header">{{this.matchInfo.teams.team1.club.clubName}}</p>
                                    {{this.matchInfo.teams.team1.league.leagueName}} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team1.ageDivision.toString().substr(2) : null }}
                                </div>
                                <div class="m__teamScore blue">{{ this.matchInfo.match.team1.overallScore }}</div>
                            </div>
                        </button>
                    </v-col>
                    <v-col cols="6">
                        <button class="m__goalButton red" @click="openGoal(1)">
                            <img :src="this.matchInfo.teams.team2.club.clubImage" class="g__clubAvatar large red inline">
                            <div class="m__goalText red">
                                Add goal for
                                <div class="m__teamName red">
                                    <p class="header">{{this.matchInfo.teams.team2.club.clubName}}</p>
                                    {{this.matchInfo.teams.team2.league.leagueName}} {{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.gender : null }}{{ (this.matchInfo.teams.team1.league.leagueId != 2) ? this.matchInfo.teams.team2.ageDivision.toString().substr(2) : null }}
                                </div>
                                <div class="m__teamScore red">{{ this.matchInfo.match.team2.overallScore }}</div>
                            </div>
                        </button>
                    </v-col>
                </v-row>
                <button class="m__eventButton py-15" @click="openEvent()" v-if="this.matchInfo.gameTime.period != 3">
                    Log an
                    <div class="m__eventText">Event</div>
                </button>
            </div>
            <!-- END Controls -->

        </div>
        <!-- END Game Controls -->

        <!-- BEGIN Event View -->
        <div class="m__content step events active pa-10 pt-10" v-if="this.toggleEvents && !this.toggleSettings">
            <h1 class="g__label ms mt-0">Match Events</h1>
            <ul class="mt-6">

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
                        <span style="font-size: 35px;">Return to controls to record game events</span>
                        <button class="btn btn-light mt-5" @click="this.toggleEvents = !this.toggleEvents; this.toggleSettings = false;">Go to Controls</button>
                    </div>
                </li>
                <!-- END No Events Alert -->

                <!-- BEGIN Events List -->
                <li v-for="event in this.matchInfo.match.events" :id="event.eventID">
                    <div class="mv__timeline">
                        <span :class="{'circle': true, 'blue':(event.team == 0), 'red':(event.team == 1), 'main':(event.eventType == 'PENALTY_KICK_PERIOD_INITIATED')}"></span>
                        <span class="line"></span>
                    </div>

                    <div class="mv__timeline content" :id="`${event.eventID}content`" v-if="event.eventType != 'PENALTY_KICK_PERIOD_INITIATED'">
                        <v-row class="content_container sk">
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

                        <v-row class="mt-5 pa-8 pt-0">
                            <v-col cols="9" v-if="event.gameTime != 'PK'">
                                <button class="m__eventControl" @click="openEditEvent(event.eventID)">Edit Event</button>
                            </v-col>
                            <v-col :cols="(event.gameTime != 'PK') ? 3 : 12">
                                <button class="m__eventControl delete" @click="this.deleteEventId = event.eventID; openConfirmation('delete');"><v-icon icon="mdi-delete"></v-icon></button>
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
        </div>
        <!-- END Event View -->
    
    </div>
    <!-- END Main Container -->

    <div class="g__topGradient" v-if="!this.loading && (this.matchInfo == false)"></div>
    <div class="m__container" style="align-items: center !important; justify-content: center !important;" v-if="!this.loading && (this.matchInfo == false)">
            <center>
                <v-img :src="logo" @click="redirect('/')" width="275"></v-img>
                <div style="max-width: 800px; font-size: 54px;">
                    <v-icon icon="mdi-badge-account" style="font-size: 120px" color="red" class="my-15"></v-icon> <br>
                    <strong>Unauthorized</strong> <br>
                    You do not have permission to score this match.
                </div>
                <a href="/"><button class="e__action mt-15">Back to All Matches</button></a>
            </center>
    </div>

</template>

<script>
import '../../assets/match.css';
import logo from '../../assets/images/playmaker.svg';
import logoGray from '../../assets/images/playmaker-gray.svg';
import vsIcon from '../../assets/images/vs.svg';
import unknownProfile from '../../assets/images/user.jpg';
import rotate from '../../assets/images/rotateDevice.jpg';
import { useAuth0 } from '@auth0/auth0-vue';

export default {
    data() {
        const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();
        return {
            loading: true,
            matchId: location.pathname.substring(7, 15),
            matchInfo: null,
            currentTeam: null,
            loadPlayers: false,
            checkIn: {
                teamAttendance: {},
                playerCards: [],
                cardView: "all",
                targetCard: null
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
            confirm: {
                dialog: false,
                text: "",
                state: 0
            },
            addGoal: {
                dialog: false,
                enabled: false,
                type: null,
                player: null,
                team: null,
                players: []
            },
            addEvent: {
                dialog: false,
                enabled: false,
                team: null,
                type: null,
                players: [],
                player: null
            },
            editEvent: {
                dialog: false,
                enabled: false,
                team: null,
                gameTime: "",
                errorMessage: "",
                half: "",
                type: null,
                players: [],
                player: null,
                goalType: null,
                eventId: null,
                second: null
            },
            delayGame: {
                dialog: false,
                error: false,
                hour: "",
                minute: "",
                ampm: "am"
            },
            resetGame: {
                dialog: false,
                error: false,
                valid: false,
                date: null,
                hour: "",
                minute: "",
                ampm: "am"
            },
            selectedHalfLength: null,
            selectedHalftimeLength: null,
            timeConfirmationDialog: false,
            deleteEventId: null,
            toggleSettings: false,
            toggleEvents: false,
            gameWaiting: true,
            inHalftime: false,
            gameFinished: false,
            finishGame: false,
            playerCardDialog: false,
            showAlert: false,
            showHalftimeAlert: false,
            gameAlert: "",
            logo,
            logoGray,
            unknownProfile,
            vsIcon,
            rotate,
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
        await this.loadMatchData();
        await this.init();
        this.loading = false;
    },
    methods: {
        async loadMatchData() {
            this.matchInfo = await this.$store.dispatch('match/getScorekeeperMatchById', {
                matchId: this.matchId,
                //accessToken: await this.$auth0.getAccessTokenSilently()
            });
        },
        async init() {
            switch(this.matchInfo.state) {
                case 0:
                    this.currentTeam = this.matchInfo.teams.team1;
                    this.loadPlayers = false;
                    setTimeout(() => { 
                        $("#teamCheckIn").css("max-height", `${Math.floor($("#teamCheckIn").outerHeight())}px`);
                        this.loadPlayers = true;
                    }, 100);
                    break;
                case 1:
                    this.currentTeam = this.matchInfo.teams.team2;
                    this.loadPlayers = false;
                    setTimeout(() => { 
                        $("#teamCheckIn").css("max-height", `${Math.floor($("#teamCheckIn").outerHeight())}px`);
                        this.loadPlayers = true;
                    }, 100);
                    break;
                case 3:
                    this.initPlayerList();
                    this.initGame();
                    break;
            }
            this.checkIn.playerCards = (this.matchInfo.state == 0 || this.matchInfo.state == 1) ? await this.$store.dispatch('team/getTeamCards', {
                teamId: this.currentTeam.teamId
            }) : null;
        },
        async step() {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            switch(this.matchInfo.state) {
                case 0:
                case 1:
                    if(this.validateAttendance() && await this.processAttendance()) {
                        this.matchInfo.state += 1;
                        this.checkIn.teamAttendance = {};
                        this.init();
                        $("#teamCheckIn").removeClass("active");
                        setTimeout(function() {
                            $("#teamCheckIn").addClass("active");
                        }, 100);
                        document.body.scrollTop = document.documentElement.scrollTop = 0;
                    }
                    break;
                case 2:
                    if(this.validateSettings() && !this.timeConfirmationDialog) {
                        this.selectedHalfLength = ($('input[name="halfLength"]:checked').val() == 'custom') ? parseInt($("#customHalfLength").val())*60 : parseInt($('input[name="halfLength"]:checked').val());
                        this.selectedHalftimeLength = ($('input[name="halftimeLength"]:checked').val() == 'custom') ? parseInt($("#customHalftimeLength").val())*60 : parseInt($('input[name="halftimeLength"]:checked').val());
                        this.timeConfirmationDialog = true;
                    } else if(await this.processSettings()) {
                        this.timeConfirmationDialog = false;
                        await this.loadMatchData();
                        this.matchInfo.state = 3;
                        if(now > start)
                            location.reload();
                        this.init();
                    } 
                    break;
            }
        },
        async processAttendance() {
            return await this.$store.dispatch('match/processAttendance', {
                matchId: this.matchId,
                team: this.matchInfo.state,
                attendance: Object.entries(this.checkIn.teamAttendance).map(([key, value]) => {
                    return {
                        playerId: parseInt(key),
                        attendanceStatus: value
                    }
                }),
                //accessToken: await this.$auth0.getAccessTokenSilently()
            });
        },
        async processSettings() {
            return await this.$store.dispatch('match/updateMatchById', {
                matchId: this.matchId,
                halfLength: this.selectedHalfLength,
                halftimeLength: this.selectedHalftimeLength,
                state: 3,
                //accessToken: await this.$auth0.getAccessTokenSilently()
            });
        },
        async processResetMatch() {
            var newTime = new Date(`${this.resetGame.date}`);

            if( (!isNaN(this.resetGame.hour) && (parseInt(this.resetGame.hour) > 0 && parseInt(this.resetGame.hour) <= 12)) && (!isNaN(this.resetGame.minute) && (parseInt(this.resetGame.minute) >= 0 && parseInt(this.resetGame.minute) < 60)) ) {
                var hour = parseInt(this.resetGame.hour);
                var minute = parseInt(this.resetGame.minute);
                if(this.resetGame.ampm == "pm" && hour != 12)
                    hour += 12
                if(this.resetGame.ampm == "am" && hour == 12)
                    hour = 0
                newTime.setHours(hour, minute, 0, 0);
                this.resetGame.valid = false;
            } else { 
                this.resetGame.valid = true;
                return false;
            }

            return await this.$store.dispatch('match/resetMatchById', {
                matchId: this.matchId,
                startTime: newTime.getTime()+86700000,
                //accessToken: await this.$auth0.getAccessTokenSilently()
            });
        },
        async changePeriod(state) {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            const second = Math.floor((now-start)/1000);
            switch(state) {
                case 0:
                    // Initiate Halftime
                    this.matchInfo.gameTime.firstHalfLength = second;
                    await this.$store.dispatch('match/updateMatchById', {
                        matchId: this.matchId,
                        firstHalfLength: second,
                        period: 1,
                        //accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    this.matchInfo.gameTime.period = 1;
                    this.inHalftime = true;
                    break;
                case 1:
                    // Resume Game
                    this.matchInfo.gameTime.actualHalftimeLength = second - this.matchInfo.gameTime.firstHalfLength;
                    this.game.gameSubTimer = "";
                    await this.$store.dispatch('match/updateMatchById', {
                        matchId: this.matchId,
                        actualHalftimeLength: second - this.matchInfo.gameTime.firstHalfLength,
                        period: 2,
                        //accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    this.matchInfo.gameTime.period = 2;
                    break;
                case 2:
                    // Enter Penalty Kicks
                    this.matchInfo.gameTime.secondHalfLength = second - (this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength);
                    await this.$store.dispatch('match/updateMatchById', {
                        matchId: this.matchId,
                        secondHalfLength: second - (this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength),
                        period: 3,
                        second: second,
                        endTime: Date.now(),
                        //accessToken: await this.$auth0.getAccessTokenSilently()
                    });
                    this.matchInfo.gameTime.period = 3;
                    this.matchInfo.match.events.push({
                        eventID: "PK_PERIOD_INITIATED",
                        eventType: "PENALTY_KICK_PERIOD_INITIATED",
                        second: second
                    });
                    this.showAlert = true;
                    break;
                case 3:
                    // Finish Game
                    var body = {
                        matchId: this.matchId,
                        period: 4,
                        //accessToken: await this.$auth0.getAccessTokenSilently()
                    };
                    if(this.matchInfo.gameTime.period == 2) {
                        this.matchInfo.gameTime.secondHalfLength = second - (this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength);
                        body['secondHalfLength'] = second - (this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength);
                        body['endTime'] = Date.now();
                    }
                    await this.$store.dispatch('match/updateMatchById', body);
                    this.matchInfo.gameTime.period = 4;
                    this.showAlert = false;
                    this.gameFinished = true;
                    break;
            }
            this.confirm.dialog = false;
        },
        async confirmOption() {
            switch(this.confirm.state) {
                case 0:
                    await this.updateStartTime(0);
                    break;
                case 1:
                    await this.changePeriod(0);
                    break;
                case 3:
                    await this.changePeriod(2);
                    break;
                case 4:
                    await this.changePeriod(3);
                    break;
                case 'resume':
                    await this.changePeriod(1);
                    break;
                case 'delete':
                    await this.deleteEvent();
                    break;
            }
        },
        async pushGoal() {
            this.addGoal.enabled = false;
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            const second = Math.floor((now-start)/1000);
            var info = {
                team: this.addGoal.team,
                eventType: (this.addGoal.type != null) ? this.addGoal.type : "GOAL",
                playerId: parseInt(this.addGoal.player),
                gameTime: this.game.gameSubTimer,
                second: second
            };
            var response = await this.$store.dispatch('match/addMatchEvent', {
                matchId: this.matchId,
                //accessToken: await this.$auth0.getAccessTokenSilently(),
                ...info
            });
            if(response != false) {
                if(this.matchInfo.match.events == null)
                    this.matchInfo.match.events = [];
                
                if(this.addGoal.type == "OWN_GOAL" && this.game.gameSubTimer != "PK") {
                    (this.addGoal.team == 0) ? this.matchInfo.match.team2.score += 1 : this.matchInfo.match.team1.score += 1;
                    (this.addGoal.team == 0) ? this.matchInfo.match.team2.overallScore += 1 : this.matchInfo.match.team1.overallScore += 1;
                } else if(this.addGoal.type != "OWN_GOAL" && this.game.gameSubTimer != "PK") {
                    (this.addGoal.team == 0) ? this.matchInfo.match.team1.score += 1 : this.matchInfo.match.team2.score += 1;
                    (this.addGoal.team == 0) ? this.matchInfo.match.team1.overallScore += 1 : this.matchInfo.match.team2.overallScore += 1;
                } else if(this.addGoal.type == "OWN_GOAL" && this.game.gameSubTimer == "PK") {
                    (this.addGoal.team == 0) ? this.matchInfo.match.team2.penaltyKickScore += 1 : this.matchInfo.match.team1.penaltyKickScore += 1;
                    (this.addGoal.team == 0) ? this.matchInfo.match.team2.overallScore += 1 : this.matchInfo.match.team1.overallScore += 1;
                } else if(this.addGoal.type != "OWN_GOAL" && this.game.gameSubTimer == "PK") {
                    (this.addGoal.team == 0) ? this.matchInfo.match.team1.penaltyKickScore += 1 : this.matchInfo.match.team2.penaltyKickScore += 1;
                    (this.addGoal.team == 0) ? this.matchInfo.match.team1.overallScore += 1 : this.matchInfo.match.team2.overallScore += 1;
                }

                this.matchInfo.match.events.push({
                    eventID: response,
                    score: {
                        team1: this.matchInfo.match.team1.score,
                        team2: this.matchInfo.match.team2.score,
                        team1Overall: this.matchInfo.match.team1.overallScore,
                        team2Overall: this.matchInfo.match.team2.overallScore,
                        team1PenaltyKicks: this.matchInfo.match.team1.penaltyKickScore,
                        team2PenaltyKicks: this.matchInfo.match.team2.penaltyKickScore
                    },
                    ...info
                });
                this.addGoal.dialog = false;
            } else { alert("Error adding goal. Please refresh the page and try again."); }
        },
        async pushEvent() {
            this.addEvent.enabled = false;
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            const second = Math.floor((now-start)/1000);
            var info = {
                team: this.addEvent.team,
                eventType: this.addEvent.type,
                playerId: this.addEvent.player,
                gameTime: this.game.gameSubTimer,
                second: second
            };
            var response = await this.$store.dispatch('match/addMatchEvent', {
                matchId: this.matchId,
                //accessToken: await this.$auth0.getAccessTokenSilently(),
                ...info
            });
            if(response != false) {
                if(this.matchInfo.match.events == null)
                    this.matchInfo.match.events = [];

                this.matchInfo.match.events.push({
                    eventID: response,
                    score: null,
                    ...info
                });
                this.addEvent.dialog = false;
            } else { alert("Error adding event. Please refresh the page and try again."); }
        },
        async pushEventUpdate() {
            this.editEvent.enabled = false;
            var response = await this.$store.dispatch('match/updateMatchEvent', {
                matchId: this.matchId,
                eventId: this.editEvent.eventId,
                //accessToken: await this.$auth0.getAccessTokenSilently(),
                team: this.editEvent.team,
                eventType: (['PENALTY_KICK', 'OWN_GOAL', 'HEADER_GOAL'].includes(this.editEvent.goalType)) ? this.editEvent.goalType : this.editEvent.type,
                playerId: this.editEvent.player,
                gameTime: this.editEvent.gameTime,
                second: this.editEvent.second
            });
            if(response != false) {
                location.reload();
            } else { alert("Error updating event. Please refresh the page and try again."); }
        },
        async deleteEvent() {
            var response = await this.$store.dispatch('match/deleteMatchEvent', {
                matchId: this.matchId,
                eventId: this.deleteEventId,
                //accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response != false) {
                location.reload();
            } else { alert("Error deleting event. Please refresh the page and try again."); }
        },
        async updateStartTime(type) {
            
            var newTime = new Date();

            if(type == 1) {
                if( (!isNaN(this.delayGame.hour) && (parseInt(this.delayGame.hour) > 0 && parseInt(this.delayGame.hour) <= 12)) && (!isNaN(this.delayGame.minute) && (parseInt(this.delayGame.minute) >= 0 && parseInt(this.delayGame.minute) < 60)) ) {
                    var hour = parseInt(this.delayGame.hour);
                    var minute = parseInt(this.delayGame.minute);
                    if(this.delayGame.ampm == "pm" && hour != 12)
                        hour += 12
                    if(this.delayGame.ampm == "am" && hour == 12)
                        hour = 0
                    newTime.setHours(hour, minute, 0, 0);
                    this.delayGame.error = false;
                } else { 
                    this.delayGame.error = true;
                    return false;
                }
            }
            
            if(await this.$store.dispatch('match/updateMatchById', {
                matchId: this.matchId,
                startTime: newTime.getTime(),
                //accessToken: await this.$auth0.getAccessTokenSilently()
            })) {
                location.reload();
            }
        },
        async updateSettings() {
            if(this.validateSettings() && !this.timeConfirmationDialog) {
                this.selectedHalfLength = ($('input[name="halfLength"]:checked').val() == 'custom') ? parseInt($("#customHalfLength").val())*60 : parseInt($('input[name="halfLength"]:checked').val());
                this.selectedHalftimeLength = ($('input[name="halftimeLength"]:checked').val() == 'custom') ? parseInt($("#customHalftimeLength").val())*60 : parseInt($('input[name="halftimeLength"]:checked').val());
                this.timeConfirmationDialog = true;
            } else if(await this.processSettings()) {
                location.reload();
            } 
        },
        async resetMatch() {
            if(this.validateResetMatch() && this.processResetMatch()) {
               setTimeout(() => {
                location.reload();
               }, 500);
            }
        },
        validateAttendance() {
            this.currentTeam.players.forEach((player) => {
                if(!player.isCoach && !Object.keys(this.checkIn.teamAttendance).includes(player.playerId.toString())) {
                    $(`#player${player.playerId}`).addClass("flagged");
                    $(`#playerAlert${player.playerId}`).addClass("flagged");
                } else {
                    $(`#player${player.playerId}`).removeClass("flagged");
                    $(`#playerAlert${player.playerId}`).removeClass("flagged");
                }
            });
            return (this.currentTeam.players.length == Object.keys(this.checkIn.teamAttendance).length);
        },
        validateSettings() {
            if($('input[name="halfLength"]:checked').length === 0) {
                $('[name="halfLength"]').each(function() {
                    $(this).parent().addClass("flagged");
                });
                $("#halfLengthAlert").addClass("flagged");
            } else {
                if($('input[name="halfLength"]:checked').val() == 'custom' && (isNaN($("#customHalfLength").val()) || $("#customHalfLength").val() == null || $("#customHalfLength").val() == "")) { $("#halfLengthAlertCustom").addClass("flagged"); } else { $("#halfLengthAlertCustom").removeClass("flagged"); }
                $('[name="halfLength"]').each(function() {
                    $(this).parent().removeClass("flagged");
                });
                $("#halfLengthAlert").removeClass("flagged");
            }
            if($('input[name="halftimeLength"]:checked').length === 0) {
                $('[name="halftimeLength"]').each(function() {
                    $(this).parent().addClass("flagged");
                });
                $("#halftimeLengthAlert").addClass("flagged");
            } else {
                if($('input[name="halftimeLength"]:checked').val() == 'custom' && (isNaN($("#customHalftimeLength").val()) || $("#customHalftimeLength").val() == null || $("#customHalftimeLength").val() == "")) { $("#halftimeLengthAlertCustom").addClass("flagged"); } else { $("#halftimeLengthAlertCustom").removeClass("flagged"); }
                $('[name="halftimeLength"]').each(function() {
                    $(this).parent().removeClass("flagged");
                });
                $("#halftimeLengthAlert").removeClass("flagged");
            }
            return (($('input[name="halfLength"]:checked').length != 0 && (($('input[name="halfLength"]:checked').val() == 'custom') ? !(isNaN($("#customHalfLength").val()) || $("#customHalfLength").val() == null || $("#customHalfLength").val() == "") : true)) && ($('input[name="halftimeLength"]:checked').length != 0 && (($('input[name="halftimeLength"]:checked').val() == 'custom') ? !(isNaN($("#customHalftimeLength").val()) || $("#customHalftimeLength").val() == null || $("#customHalftimeLength").val() == "") : true)));
        },
        validateResetMatch() {
            this.resetGame.error = (this.resetGame.date == null || this.resetGame.hour == "" || this.resetGame.minute == "" || this.resetGame.ampm == null);
            return (this.resetGame.date != null && this.resetGame.hour != "" && this.resetGame.minute != "" && this.resetGame.ampm != null);
        },
        initGame() {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            if(now < start) {
                this.initCountdown();
            } else {
                this.initGameTimer();
                this.gameWaiting = false;
            }
        },
        initCountdown() {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            if(now < start) {
                let remain = ((start-now)/1000);
                this.game.gameTimer = `${Math.trunc(remain / 60)}:${this.pad(remain % 60)}`;
                this.game.progress = Math.floor((remain/3600) * 100);
                setTimeout(() => { this.initCountdown() }, 1000);
            } else {
                this.initGame();
            }
        },
        initGameTimer() {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            var timeOffset = null;
            var timePeriod = null;
            if(now > start) {
                let remain = ((now-start)/1000);
                switch(this.matchInfo.gameTime.period) {
                    case 0:
                        // First Half
                        this.game.periodName = "1st Half";
                        timeOffset = 0;
                        timePeriod = this.matchInfo.gameTime.halfLength;

                        if(remain >= timePeriod) {
                            let addl = Math.floor( (remain / 60) - (this.matchInfo.gameTime.halfLength/60) ) ;
                            let gmm = this.matchInfo.gameTime.halfLength/60;
                            this.showAlert = true;
                            this.gameAlert = "Continue 1st half or initiate halftime";
                            this.game.gameSubTimer = `${gmm}'+${addl}`;
                            this.game.addlTime = `+${addl}`;
                        } else {
                            this.showAlert = false;
                            this.game.gameSubTimer = `${Math.floor(remain / 60)}'`;
                            this.game.addlTime = "";
                        }
                        break;
                    case 1:
                        // Halftime
                        this.game.periodName = "Halftime";
                        timeOffset = this.matchInfo.gameTime.firstHalfLength;
                        timePeriod = this.matchInfo.gameTime.halftimeLength;

                        this.showAlert = false;
                        this.inHalftime = true;
                        this.game.gameSubTimer = "";
                        this.game.addlTime = "";
                        if(remain >= (timeOffset+timePeriod))
                            this.showHalftimeAlert = true;
                        break;
                    case 2: 
                        // Second Half
                        this.game.periodName = "2nd Half";
                        timeOffset = this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.actualHalftimeLength;
                        timePeriod = this.matchInfo.gameTime.halfLength;

                        this.showHalftimeAlert = false;
                        this.inHalftime = false;
                        if(remain >= (timeOffset+timePeriod)) {
                            let addl = Math.floor( (remain / 60) - ((timeOffset+timePeriod)/60) ) ;
                            let gmm = Math.floor( (timePeriod*2)/60);
                            this.finishGame = true;
                            this.showAlert = true;
                            this.gameAlert = "Continue 2nd half or end the game";
                            this.game.gameSubTimer = `${gmm}'+${addl}`;
                            this.game.addlTime = `+${addl}`;
                        } else {
                            this.showAlert = false;
                            this.game.gameSubTimer = `${Math.floor( ((remain - this.matchInfo.gameTime.actualHalftimeLength - this.matchInfo.gameTime.firstHalfLength)+timePeriod) / 60)}'`;
                            this.game.addlTime = "";
                        }
                        break;
                    case 3:
                        // Penalty Kicks
                        this.game.periodName = "";
                        this.game.gameSubTimer = "PK";
                        this.game.addlTime = "";
                        this.game.gameTimer = "Penalty Kicks";
                        this.gameAlert = "Please remember to finish the game once PKs have concluded";
                        this.inHalftime = false;
                        this.showAlert = true;
                        this.finishGame = true;
                        break;
                    case 4:
                        // Game Finished
                        this.game.periodName = "";
                        this.game.gameSubTimer = "";
                        this.game.addlTime = "";
                        this.game.gameTimer = "Game Over";
                        this.gameFinished = true;
                        this.inHalftime = false;
                        this.finishGame = false;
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
                if(this.matchInfo.gameTime.period < 3) {
                    this.game.gameTimer = (this.matchInfo.gameTime.period == 2) ? `${Math.trunc( ((remain-timeOffset)+timePeriod) / 60)}:${this.pad( ((remain-timeOffset)) % 60)}` : `${Math.trunc( ((remain-timeOffset)) / 60)}:${this.pad( ((remain-timeOffset)) % 60)}`;
                    this.game.progress = Math.floor(( (remain-timeOffset)/timePeriod) * 100);
                }
                setTimeout(() => { this.initGameTimer() }, 1000);
            }
        },
        initPlayerList() {
            if(this.matchInfo.teams.team1.coach != null) { this.matchInfo.teams.team1.players.push(this.matchInfo.teams.team1.coach); }
            if(this.matchInfo.teams.team1.assistantCoaches != null) { this.matchInfo.teams.team1.assistantCoaches.forEach( (coach) => this.matchInfo.teams.team1.players.push(coach) ); }
            if(this.matchInfo.teams.team2.coach != null) { this.matchInfo.teams.team2.players.push(this.matchInfo.teams.team2.coach); } 
            if(this.matchInfo.teams.team2.assistantCoaches) { this.matchInfo.teams.team2.assistantCoaches.forEach( (coach) => this.matchInfo.teams.team2.assistantCoaches.push(coach) ); }
        },
        openCard(playerId) {
            this.checkIn.cardView = "single";
            this.checkIn.targetCard = playerId;
            this.playerCardDialog = true;
        },
        openAllCards() {
            this.checkIn.cardView = "all";
            this.playerCardDialog = true;
        },
        openConfirmation(type) {
            switch(type) {
                case 0:
                    this.confirm.text = "Are you sure you want to start the game now?";
                    break;
                case 1:
                    this.confirm.text = "Are you sure you want to initiate halftime?";
                    break;
                case 3:
                    this.confirm.text = "Are you sure you want to enter penalty kicks?";
                    break;
                case 4:
                    this.confirm.text = "Are you sure you want to finish the game?";
                    break;
                case 'resume':
                    this.confirm.text = "Are you sure you want to resume the game?";
                    break;
                case 'delete':
                    this.confirm.text = "Are you sure you want to delete this event?";
                    break;
            }
            this.confirm.state = type;
            this.confirm.dialog = true;
        },
        openGoal(team) {
            this.addGoal = {
                type: null,
                player: null,
                team: team,
                players: (team == 0) ? this.matchInfo.teams.team1.players.filter((item) => { return ('playerId' in item) }) : this.matchInfo.teams.team2.players.filter((item) => { return ('playerId' in item) }),
                dialog: true,
                enabled: true
            };
        },
        openEvent() {
            this.addEvent = {
                team: null,
                type: null,
                players: [],
                player: null,
                dialog: true,
                enabled: true
            };
        },
        openEditEvent(eventId) {
            var target = this.matchInfo.match.events.find(event => event.eventID == eventId);
            this.editEvent = {
                dialog: false,
                enabled: true,
                team: target.team,
                gameTime: target.gameTime,
                errorMessage: "",
                half: "",
                type: (['OWN_GOAL', 'PENALTY_KICK', 'HEADER_GOAL'].includes(target.eventType)) ? "GOAL" : target.eventType,
                goalType: target.eventType,
                players: (target.team == 0) ? this.matchInfo.teams.team1.players : this.matchInfo.teams.team2.players,
                player: target.playerId,
                eventId: target.eventID,
                second: this.roundMinutes(target.second)
            };
            this.evaluateEditGameTime();
            this.editEvent.dialog = true;
        },
        setEventTeam(edit) {
            if(edit) {
                this.editEvent.players = (this.editEvent.team == 0) ? this.matchInfo.teams.team1.players : this.matchInfo.teams.team2.players;
                this.editEvent.player = null;
            } else {
                this.addEvent.players = (this.addEvent.team == 0) ? this.matchInfo.teams.team1.players : this.matchInfo.teams.team2.players;
                this.addEvent.player = null;
            }
        },
        evaluateEditGameTime(direction=null) {
            var gmm = null;
            var addl = null;
            switch(this.matchInfo.gameTime.period) {
                case 0:
                    if(this.editEvent.second >= this.matchInfo.gameTime.halfLength) {
                        addl = Math.floor((this.editEvent.second/60)-(this.matchInfo.gameTime.halfLength/60));
                        gmm = this.matchInfo.gameTime.halfLength/60;
                        this.editEvent.gameTime = `${gmm}'+${addl}`;
                    } else {
                        gmm = Math.floor(this.editEvent.second/60);
                        this.editEvent.gameTime = `${gmm}'`;
                    }
                    this.editEvent.half = "1st Half";
                    break;
                case 2:
                    if(this.editEvent.second > this.matchInfo.gameTime.firstHalfLength && this.editEvent.second < (this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength) && direction != null) {
                        this.editEvent.second += ((direction == 0) ? -1 : 1) * this.roundMinutes(this.matchInfo.gameTime.actualHalftimeLength);
                    }
                    if(this.editEvent.second >= (this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.halfLength )) {
                        addl = Math.floor((this.editEvent.second/60) - ((this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength + this.matchInfo.gameTime.halfLength)/60));
                        gmm = Math.floor((this.matchInfo.gameTime.halfLength*2)/60);
                        this.editEvent.gameTime = `${gmm}'+${addl}`;           
                        this.editEvent.half = "2nd Half";       
                    } else if(this.editEvent.second >= (this.matchInfo.gameTime.actualHalftimeLength + this.matchInfo.gameTime.firstHalfLength)) {
                        gmm = Math.floor(((this.editEvent.second - this.matchInfo.gameTime.actualHalftimeLength - this.matchInfo.gameTime.firstHalfLength)+this.matchInfo.gameTime.halfLength)/60);
                        this.editEvent.gameTime = `${gmm}'`;
                        this.editEvent.half = "2nd Half";
                    } else if(this.editEvent.second >= this.matchInfo.gameTime.halfLength) {
                        addl = Math.floor((this.editEvent.second/60) - (this.matchInfo.gameTime.halfLength/60)) ;
                        gmm = this.matchInfo.gameTime.halfLength/60;
                        this.editEvent.gameTime = `${gmm}'+${addl}`;
                        this.editEvent.half = "1st Half";
                    } else {   
                        gmm = Math.floor(this.editEvent.second/60);
                        this.editEvent.gameTime = `${gmm}'`;      
                        this.editEvent.half = "1st Half";
                    }
                    break;
            }
        },
        changeEventTime(direction) {
            const now = new Date();
            const start = new Date(this.matchInfo.gameTime.startTime);
            const remain = ((now - start)/1000);
            var newTime = this.editEvent.second + (((direction == 0) ? -1 : 1) * 60);
            if(newTime > remain) {
                this.editEvent.errorMessage = "Revised time cannot be in the future!";
            } else {
                this.editEvent.errorMessage = "";
                this.editEvent.second = (newTime < 0) ? 0 : newTime;
            }
            this.evaluateEditGameTime(direction);
        },
        markAll() {
            this.currentTeam.players.forEach((player) => { this.checkIn.teamAttendance[player.playerId.toString()] = "present"; });
        },
        getTimeValue(type) {
            if(type == 'half') {
                return ($('input[name="halfLength"]:checked').val() == 'custom') ? parseInt($("#customHalfLength").val()) : parseInt($('input[name="halfLength"]:checked').val())/60; 
            } else {
                return ($('input[name="halftimeLength"]:checked').val() == 'custom') ? parseInt($("#customHalftimeLength").val()) : parseInt($('input[name="halftimeLength"]:checked').val())/60;
            }
        },
        getTeamName(team) {
            return (team.league.leagueId != 2) ? `${team.club.clubName} ${team.league.leagueName} ${team.gender}${team.ageDivision.toString().substr(2)}` : `${team.club.clubName} ${team.league.leagueName}`;
        },
        getPlayerTitle(item) {
            return `${item.playerNumber} ${item.firstName} ${item.lastName}`; 
        },
        getItemValue(item) {
            return ('playerId' in item) ? item.playerId : item.userId;
        },
        getPlayerInfo(team, id) {
            return this.matchInfo.teams[`team${team+1}`].players.find(p => ('playerId' in p) ? (p.playerId == id) : (p.userId == id));
        },
        getEventLabel(eventType) {
            return (eventType == "GOAL") ? "scored a goal" : (eventType == "FOUL") ? "received a foul" : (eventType == "YELLOW_CARD") ? "received a Yellow Card" : (eventType == "RED_CARD") ? "received a Red Card" : (eventType == "EJECTION") ? "was ejected from the game" : (eventType == "PENALTY_KICK") ? "scored a goal, penalty kick" : (eventType == "OWN_GOAL") ? "scored an own goal" : (eventType == "HEADER_GOAL") ? "scored a goal, header goal" : "";
        },
        pad(num) {
            return ("0" + parseInt(num)).substr(-2);
        },
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        roundMinutes(seconds) {
            return Math.round(seconds/60) * 60;
        },
        redirect(location) {
            window.location.href = location;
        }
    }
}
</script>