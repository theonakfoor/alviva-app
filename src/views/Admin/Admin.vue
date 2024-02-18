<template>

    <!-- BEGIN LOADER -->
    <v-progress-linear
      indeterminate
      style="color: #6847ED; height: 10px;"
      v-if="this.loading"
    ></v-progress-linear>
    <!-- END LOADER -->

    <!-- BEGIN EDIT PLAYER DIALOG -->
    <v-dialog
        v-model="editPlayerDialog"
        width="auto"
      > 
        <div style="background: white; padding: 20px; border-radius: 10px;">
            <h2 class="m-0"><strong>{{ (this.isCreatePlayer) ? "Create Player" : "Edit Player Information" }}</strong></h2>
            <v-row class="mt-2">
                <v-col cols="2" class="my-auto">
                    <center>
                        <img :src="this.editPlayer.userImage" class="g__avatar" style="width: 150px !important; height: 150px !important; border: 2px solid #d3d3d3;" />
                    </center>
                </v-col>
                <v-col cols="10">
                    <v-row>
                        <v-col cols="6">
                            <p style="margin: 0;" class="mb-1"><strong>First Name</strong></p>
                            <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px; width: 100%;" v-model="this.editPlayer.firstName" placeholder="First Name">
                        </v-col>
                        <v-col cols="6">
                            <p style="margin: 0;" class="mb-1"><strong>Last Name</strong></p>
                            <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px; width: 100%;" v-model="this.editPlayer.lastName" placeholder="Last Name">
                        </v-col>
                        <v-col cols="12">
                            <p style="margin: 0;" class="mb-1"><strong>Avatar URL</strong></p>
                            <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px;  width: 100%;" v-model="this.editPlayer.userImage" placeholder="Avatar URL (Must be JPG/PNG/JPEG)">
                        </v-col>
                    </v-row>
                </v-col>
                <v-col cols="4">
                    <p style="margin: 0;" class="mb-1"><strong>Player Number</strong></p>
                    <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px;  width: 100%;" v-model="this.editPlayer.playerNumber" placeholder="Player Number">
                </v-col>
                <v-col cols="4">
                    <p style="margin: 0;" class="mb-1"><strong>DOB</strong></p>
                    <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px;  width: 100%;" type="date" v-model="this.editPlayer.dob">
                </v-col>
                <v-col cols="4">
                    <p style="margin: 0;" class="mb-1"><strong>Position</strong></p>
                    <input style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px;  width: 100%;" v-model="this.editPlayer.position" placeholder="Player Position">
                </v-col>
                <v-col cols="12">
                    <p style="margin: 0;" class="mb-2">
                        <strong>Current Team</strong> <br>
                        <small>Change dropdown value to swap player's team</small>
                    </p>
                    <v-autocomplete
                        v-model="editPlayerTeam"
                        :items="this.teams.results"
                        item-title="teamName"
                        item-value="teamID"
                        label="Select Team"
                        style="border: 1px solid #d3d3d3; border-radius: 10px;"
                    ></v-autocomplete>
                </v-col>
            </v-row>
            <v-row>
                <v-col cols="6">
                    <button @click="this.editPlayerDialog = false" style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%;">Cancel</button>
                </v-col>
                <v-col cols="6">
                    <button @click="createPlayer()" v-if="this.isCreatePlayer" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;"><strong>Create Player</strong> <v-icon class="ml-1" icon="mdi-arrow-right"></v-icon></button>
                    <button @click="updatePlayer()" v-if="!this.isCreatePlayer" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;"><strong>Update Player</strong> <v-icon class="ml-1" icon="mdi-arrow-up"></v-icon></button>
                </v-col>
            </v-row>
        </div>
    </v-dialog>
    <!-- END EDIT PLAYER DIALOG -->

    <!-- BEGIN UPLOAD DIALOG -->
    <v-dialog
        v-model="uploadDialog"
        width="auto"
      > 
        <div style="background: white; padding: 20px; border-radius: 10px; min-width: 600px !important;">

            <!-- BEGIN Upload Interface -->
            <div v-if="this.uploadedTeams == null">
                <h2 class="m-0"><strong>Upload New Teams</strong></h2>

                <div class="a__dropbox my-4" id="a__dropbox" @drop="handleFileDrop" @dragover="handleDragOver">
                    <div>
                        <v-icon icon="mdi-file-upload" style="font-size: 50px"></v-icon> 
                        <p class="m-0 mt-3">Drag & drop team files to upload</p> 
                        <small>CSV uploads only</small>
                    </div>
                </div>

                <div class="mb-4" style="background: rgba(131, 102, 250, 0.3); width: 100%; padding: 20px; border-radius: 15px; color: #8366fa; max-width: 600px;">
                    <v-icon icon="mdi-alert-circle-outline"></v-icon> <strong>Heads up</strong> 
                    <p class="m-0 mt-3">
                        Double-check that your upload files are following  <a href="https://alviva-misc.s3.us-west-1.amazonaws.com/Alviva+Team+Upload+Format+Guidelines.csv" target="_blank">the correct CSV format</a>. Each individual file represents one individual team. Do <strong>NOT</strong> combine multiple teams on one file.
                        <br><br>
                        <span @click="this.showFormatRules = !this.showFormatRules;" style="cursor: pointer;">
                            <span v-if="!this.showFormatRules">Show full format guidelines <v-icon icon="mdi-chevron-down"></v-icon></span>
                            <span v-if="this.showFormatRules">Hide full format guidelines <v-icon icon="mdi-chevron-up"></v-icon></span>
                        </span>
                        <div v-if="this.showFormatRules">
                            <hr>
                            Cells must be filled out in the correct order. If a value is blank, leave that cell empty and continue to the next. For example: Do <strong>NOT</strong> place a player's Image URL in the Player Number position if the Player Number is blank.
                            <br><br>
                            The Club, Coach and Team lines and <strong>at least one</strong> Player line are <strong>required</strong>. All Image URL, Player Number and Position cells are optional. All other cells are <strong>required</strong>. Assistant Coach and Manager lines are optional.
                            <br><br>
                            Multiple Assitant Coach and Player lines may be added. Only one Club, Coach and Team line may be included.
                        </div>
                    </p>
                </div>

                <div style="max-height: 150px !important; overflow-y: scroll !important;" class="mb-4" v-if="this.uploadFiles.length > 0">
                    <div class="d-flex justify-content-between mb-4" style="width: 100%;" v-for="file in this.uploadFiles">
                        <div class="my-auto"><v-icon icon="mdi-check-all" color="green"></v-icon> <span style="font-family: monospace"><strong>{{ file.name }}</strong></span> ({{ Math.floor(file.size/1000) }}KB)</div>
                        <v-icon icon="mdi-close" color="#cc0000" @click="this.uploadFiles.splice(this.uploadFiles.findIndex((f) => f.name == file.name && f.lastModified == file.lastModified), 1)"></v-icon>
                    </div>
                </div>

                <v-row>
                    <v-col :cols="(this.uploadFiles.length > 0) ? 3 : 12">
                        <button @click="this.uploadedTeams = null; this.uploadFiles = []; this.uploadDialog = false;" style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%;">Cancel</button>
                    </v-col>
                    <v-col cols="9" v-if="this.uploadFiles.length > 0">
                        <button @click="uploadTeams()" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;"><strong>Upload {{ this.uploadFiles.length }} Team{{ (this.uploadFiles.length > 1) ? 's' : '' }}</strong> <v-icon class="ml-1" icon="mdi-arrow-right"></v-icon></button>
                    </v-col>
                </v-row>

                <div class="d-flex mt-3" v-if="this.uploadingTeams">
                    <v-progress-circular
                        class="mr-2"
                        indeterminate
                        color="#6847ED"
                    ></v-progress-circular>
                    <p class="my-auto">Creating new teams...</p>
                </div>
            </div>
            <!-- END Upload Interface -->

            <!-- BEGIN Confirmation Interface -->
            <div v-if="this.uploadedTeams != null">
                <div style="font-size: 35px; color: green; text-align: center !important;" class="my-4">
                        <v-icon icon="mdi-check-circle-outline"></v-icon>
                        <h3 class="m-0 mt-3">Created {{ this.uploadedTeams.total}} Team{{ (this.uploadedTeams.total > 1) ? "s" : "" }}</h3>
                        <p style="font-size: 20px; color: black;">Please review the created team{{ (this.uploadedTeams.total > 1) ? "s" : "" }} below.</p>
                </div>

                <div v-for="team in this.uploadedTeams.teams" class="mb-3">
                    <div :class="{'a__container':true}" @click="selectTeam(team.teamId); this.uploadDialog = false; this.uploadedTeams = null; this.uploadFiles = [];">
                        <div class="d-flex">
                            <img class="my-auto mr-3" :src="team.club.clubImage" style="width: 50px; height: 50px; border-radius: 1000px; border: 2px solid #d3d3d3;">
                            <div>
                                <h3 style="margin: 0;">{{ team.teamName }}</h3>
                                <p style="color: #d3d3d3; margin: 0;">Team ID {{ team.teamId }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <center><p style="max-width: 450px; color: #bfbfbf;">If you do not see one of your uploaded teams above, please double-check it's file format and re-upload.</p></center>
                
                <v-row>
                    <v-col cols="12">
                        <button @click="this.uploadDialog = false; this.uploadedTeams = null; this.uploadFiles = [];" style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%;">Close</button>
                    </v-col>
                </v-row>
            </div>
            <!-- END Confirmation Interface -->
        </div>
    </v-dialog>
    <!-- END UPLOAD DIALOG -->

    <!-- BEGIN Admin Panel -->
    <div v-if="!this.loading && this.authorized" style="height: 100vh; width: 100vw; margin: 0 !important; padding: 0px !important; overflow-y: scroll !important; overflow-x: hidden !important;">
        
        <!-- BEGIN Top Bar -->
        <div class="a__topbar d-flex justify-content-between">
            <div class="d-flex justify-content-start">
                <img :src="logoWhite" width="100" />
                <p class="my-auto m-0 ml-2"><strong>Admin Panel</strong></p>
            </div>

            <v-menu>
                <template v-slot:activator="{ props }">
                    <div class="d-flex justify-content-start" v-bind="props">
                        <img :src="user.picture" class="a__avatar mr-2" />
                        <p class="my-auto m-0">Welcome, <strong>{{ user.given_name }} {{ user.family_name }}</strong> <v-icon icon="mdi-chevron-down"></v-icon></p>
                    </div>
                </template>
                <v-list>
                    <v-list-item>
                        <button class="my-auto" @click="logout()" style="background: #cc0000 !important; color: white; padding: 10px; border-radius: 10px; width: 100%;">Sign Out <v-icon icon="mdi-logout"></v-icon></button>
                    </v-list-item>
                </v-list>
            </v-menu>
        </div>
        <!-- END Top Bar -->

        <!-- BEGIN Tabs -->
        <v-row class="mt-0 mb-3">
            <v-col cols="4" class="g__nomp">
                <div :class="{'a__tab':true, 'active':(this.tab == 0)}" @click="this.tab = 0">
                    Scheduler
                </div>
            </v-col>
            <v-col cols="4" class="g__nomp">
                <div :class="{'a__tab':true, 'active':(this.tab == 1)}" @click="this.tab = 1">
                    Team Editor
                </div>
            </v-col>
            <v-col cols="4" class="g__nomp">
                <div :class="{'a__tab':true, 'active':(this.tab == 2)}" @click="this.tab = 2">
                    Match Editor
                </div>
            </v-col>
        </v-row>
        <!-- END Tabs -->

        <!-- BEGIN Scheduler -->
        <div v-if="this.tab == 0" style="padding: 0px 20px;">
            <v-row class="mt-0" style="width: 100vw; height: 90vh; overflow-y: scroll !important; overflow-x: hidden !important;">

                <v-col cols="4">

                    <h5 class="mb-3"><strong>Enter Information</strong></h5>
                    <input v-model="tgsUrl" style="width: 100%; border: 2px solid #d3d3d3; border-radius: 10px; padding: 10px;" placeholder="TGS Team URL">
                    <button style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;" class="my-3" @click="fetchTeamInfo()">Fetch Info</button>
                    <a href="https://public.totalglobalsports.com/public/event/2992/schedules-standings" target="_blank">ECNL Phoenix - Fall</a> <br>
                    <a href="https://public.totalglobalsports.com/public/event/2837/schedules-standings" target="_blank">ECNL Girls Southwest 2023-24</a>

                    <!-- BEGIN LOADER -->
                    <div class="d-flex mt-3" v-if="this.fetching">
                        <v-progress-circular
                            class="mr-2"
                            indeterminate
                            color="#6847ED"
                        ></v-progress-circular>
                        <p class="my-auto">Fetching TGS information...</p>
                    </div>
                    <!-- END LOADER -->

                    <!-- BEGIN TEAM INFO -->
                    <div style="width: 100%;" class="mt-3" v-if="this.grabbed">

                        <hr>
                        
                        <div class="d-flex justify-content-between">
                            <h5 class="my-auto"><strong>Team Information</strong></h5>
                            <a class="my-auto" @click="clearTeam()">Clear Team Information</a>
                        </div>

                        <div style="border: 2px solid #d3d3d3; border-radius: 10px; padding: 20px;" class="mt-3">

                            <p style="margin: 0;">{{ this.teamInfo.teamInfo.clubName }}</p>
                            <h3 style="font-family: Poppins; margin: 0;">{{ this.teamInfo.teamInfo.registeredTeamName }}</h3>
                            
                            <v-row class="mt-1">
                                <v-col cols=4>
                                    <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Division</p>
                                    <p style="margin: 0px; font-size: 25px;"> <strong>{{ this.teamInfo.teamInfo.divisionName }}</strong> </p>
                                </v-col>
                                <v-col cols=4>
                                    <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Gender</p>
                                    <p style="margin: 0px; font-size: 25px;"> <strong>{{ (this.teamInfo.teamInfo.teamGender == "f") ? "Girls" : "Boys" }}</strong> </p>
                                </v-col>
                                <v-col cols=4>
                                    <p style="margin: 0px; font-size: 25px;"> <strong>{{ this.teamInfo.data.playerList.length }}</strong> </p>
                                    <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Players</p>
                                </v-col>
                            </v-row>

                            <p style="margin: 0;" class="mt-5"><strong>Player List</strong></p>

                            <div style="width: 100%; border: 2px solid #d3d3d3; border-radius: 10px; max-height: 300px; overflow-y: scroll; padding: 10px;" class="mt-3">
                                <div style="width: 100%; padding: 15px; border: 1px solid #d3d3d3; border-radius: 10px;" v-for="player in this.teamInfo.data.playerList" class="mb-2">                                
                                    <v-row>
                                        <v-col cols=3>
                                            <v-img :src="player.userImage" style="border-radius: 1000px; border: 2px solid #d3d3d3; width: 75px !important; height: 75px !important; align-self: start !important;"></v-img>
                                        </v-col>
                                        <v-col cols=9 class="my-auto">
                                            <p style="margin: 0;"><strong>{{ player.firstName }} {{ player.lastName }} </strong></p>
                                            <p style="margin: 0;">{{ player.position }} - #{{ player.jerseyNumber }}</p>
                                        </v-col>
                                    </v-row>
                                </div>
                            </div>

                            <p style="margin: 0;" class="mt-3"><strong>Team Staff</strong></p>

                            <div style="width: 100%; border: 2px solid #d3d3d3; border-radius: 10px; height: 130px; overflow-y: scroll; padding: 10px;" class="mt-3">                    
                                <div style="width: 100%; padding: 15px; border: 1px solid #d3d3d3; border-radius: 10px;" v-for="staff in this.teamInfo.data.staffList" class="mb-2">                                    
                                    <v-row>
                                        <v-col cols=3>
                                            <v-img :src="staff.avatar" style="border-radius: 1000px; border: 2px solid #d3d3d3; width: 75px !important; height: 75px !important; align-self: start !important;"></v-img>
                                        </v-col>
                                        <v-col cols=9 class="my-auto">
                                            <p style="margin: 0;"><strong> {{ staff.fullName.split(", ")[1] }} {{ staff.fullName.split(", ")[0] }} </strong></p>
                                            <p style="margin: 0;">{{ staff.role }}</p>
                                        </v-col>
                                    </v-row>
                                </div>
                            </div>

                            <hr>
                            
                            <v-row>
                                <v-col cols=4>
                                    <button style="width: 100%; background: red; color: white; border-radius: 5px; padding: 10px;" @click="clearTeam()" elevation="0">Cancel</button>
                                </v-col>
                                <v-col cols=8>
                                    <button style="width: 100%; background: #8366fa; color: white; border-radius: 5px; padding: 10px;" @click="createTeam()" elevation="0" :disabled="this.teamInfo.teamInfo.existingTeam != null || this.creatingTeam">Create team</button>
                                </v-col>
                            </v-row>

                            <div class="d-flex mt-3" v-if="this.creatingTeam">
                                <v-progress-circular
                                    class="mr-2"
                                    indeterminate
                                    color="#6847ED"
                                ></v-progress-circular>
                                <p class="my-auto">Creating team...</p>
                            </div>

                            <p style="margin: 0;" class="mt-3" v-if="this.teamInfo.teamInfo.existingTeam != null"> <v-icon icon="mdi-check-circle-outline" style="color: green" class="mr-1"></v-icon> Team created in Alviva (Team ID: <strong>{{ this.teamInfo.teamInfo.existingTeam }}</strong>)</p>
                            
                        </div>
                    
                    </div>
                    <!-- END TEAM INFO -->

                </v-col>

                <v-col cols="8">

                    <!-- BEGIN MATCH INFO -->
                    <div class="mr-15" v-if="this.grabbed">
                                
                        <h5><strong>Available Matches</strong></h5>
                    
                        <div style="width: 100%; padding: 15px; border: 1px solid #d3d3d3; border-radius: 10px; margin-top: 0px;" v-for="match in this.teamInfo.data.opponentList" class="mb-2">
                            
                            <h4 style="margin: 0; color: blue"> {{ this.teamInfo.teamInfo.registeredTeamName }} </h4>
                            <h4 style="margin: 0; color: red">{{ match.teamName }}</h4>
                            <hr >
                            <p style="margin: 0;">{{ match.complex }} - {{ match.venue }}</p>
                            <h6 style="margin: 0;"><strong>{{ match.eventName }}</strong></h6>
                            <p style="margin: 0; color: #6847ED">{{ new Date(match.matchDate).toLocaleString() }}</p>

                            <br>

                            <p style="margin: 0;" v-if="match.existingTeam != null && this.teamInfo.teamInfo.existingTeam != null && !match.matchExists"> <v-icon icon="mdi-check-circle-outline" style="color: green" class="mr-1"></v-icon> Opponent team exists</p>
                            <p style="margin: 0;" v-if="match.existingTeam == null && this.teamInfo.teamInfo.existingTeam != null && !match.matchExists"> <v-icon icon="mdi-alert-circle-outline" style="color: red" class="mr-1"></v-icon> Opponent team does <strong>NOT</strong> exist</p>
                            
                            <p style="margin: 0;" v-if="match.matchExists"> <v-icon icon="mdi-check-circle-outline" style="color: green" class="mr-1"></v-icon> Match created in Alviva <a :href="`https://alviva.live/s/${match.existingMatch}`" style="font-size: 15px; margin-left: 20px;">Scorekeeper Link</a> - <a :href="`https://alviva.live/${match.existingMatch}`" style="font-size: 15px">Viewer Link</a> </p>

                            <p style="margin: 0;" v-if="this.teamInfo.teamInfo.existingTeam == null"> <v-icon icon="mdi-alert-circle-outline" style="color: red" class="mr-1"></v-icon> Create <strong>{{ this.teamInfo.teamInfo.registeredTeamName }}</strong> before creating related matches.</p>
                            
                            <br>

                            <v-btn style="background: #6847ED; color: white; width: 100%; border-radius: 10px; padding: 5px; text-transform: none; letter-spacing: none;" elevation="0" v-if="match.existingTeam != null" :disabled="match.matchExists || this.teamInfo.teamInfo.existingTeam == null || this.creatingMatch[match.matchID]" @click="createTGSMatch(match.matchID)">Create Match</v-btn>
                            <v-btn style="background: #6847ED; color: white; width: 100%; border-radius: 10px; padding: 5px; text-transform: none; letter-spacing: none;" elevation="0" v-if="match.existingTeam == null" :disabled="this.teamInfo.teamInfo.existingTeam == null || this.creatingMatch[match.matchID]" @click="createTeamAndMatch(match.eventID, match.teamID, match.clubID, match.matchID)">Create Opponent Team & Match</v-btn> 
                            
                            <div class="d-flex mt-3" v-if="this.creatingMatch[match.matchID]">
                                <v-progress-circular
                                    class="mr-2"
                                    indeterminate
                                    color="#6847ED"
                                ></v-progress-circular>
                                <p class="my-auto">Creating match...</p>
                            </div>
                            
                        </div>

                        &copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.

                    </div>
                    <!-- END MATCH INFO -->

                    <!-- BEGIN Indicator -->
                    <div v-if="!this.grabbed" style="display: flex; height: 100% !important; align-items: center !important; justify-content: center !important;">
                        <center>
                            <div style="max-width: 800px; font-size: 25px; color: #d3d3d3;">
                                <v-icon icon="mdi-creation" style="font-size: 40px" color="#d3d3d3" class="mb-5"></v-icon> <br>
                                Enter a TGS URL on the left to fetch available matches.
                            </div>
                        </center>
                    </div>
                    <!-- END Indicator -->

                </v-col>

            </v-row>
        
        </div>
        <!-- END Scheduler -->

        <!-- BEGIN Team Editor -->
        <div v-if="this.tab == 1" style="padding: 0px 20px;">
            <v-row class="mt-0" style="width: 100vw; overflow-x: hidden !important;">

                <!-- BEGIN Team List -->
                <v-col cols="4" style="height: 90vh; overflow-y: scroll !important;">
                    <input v-model="teamSearch" style="width: 100%; border: 2px solid #d3d3d3; border-radius: 10px; padding: 10px;" placeholder="Search Teams">
                    <div class="d-flex justify-content-between my-3">
                        <p class="my-auto">Total: <strong>{{ this.teams.total }} teams</strong></p>
                        <a class="my-auto" @click="loadTeams()">Refresh Teams List</a>
                    </div>
                    <v-row>
                        <v-col cols="6">
                            <button @click="this.tab = 0;" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;" class="mb-3">Copy New TGS Team</button>
                        </v-col>
                        <v-col cols="6">
                            <button @click="this.uploadedTeams = null; this.uploadFiles = []; this.uploadDialog = true;" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;" class="mb-3">Upload New Team CSVs</button>
                        </v-col>
                    </v-row>
                    <div v-for="team in this.teams.results" class="mb-3">
                        <div :class="{'a__container':true, 'highlighted':(this.selectedTeam != null && this.selectedTeam.teamId == team.teamID)}" v-if="this.teamSearch == '' || team.teamName.toLowerCase().includes(this.teamSearch.toLowerCase())" @click="selectTeam(team.teamID)">
                            <div class="d-flex">
                                <img class="my-auto mr-3" :src="team.clubImage" style="width: 50px; height: 50px; border-radius: 1000px; border: 2px solid #d3d3d3;">
                                <div>
                                    <h3 style="margin: 0;">{{ team.teamName }}</h3>
                                    <p style="color: #d3d3d3; margin: 0;">Team ID {{ team.teamID }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </v-col>
                <!-- END Team List -->

                <!-- BEGIN Selected Team Panel -->
                <v-col cols="8" style="height: 90vh; overflow-y: scroll !important;">
                    <div v-if="this.selectedTeam != null">
                        <h1><strong>{{ this.selectedTeam.teamName }}</strong></h1>
                        <hr>
                        <v-row class="mt-0" style="max-width: 50% !important">
                            <v-col cols=4>
                                <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Division</p>
                                <p style="margin: 0px; font-size: 25px;"> <strong>{{ this.selectedTeam.ageDivision }}</strong> </p>
                            </v-col>
                            <v-col cols=4>
                                <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Gender</p>
                                <p style="margin: 0px; font-size: 25px;"> <strong>{{ (this.selectedTeam.gender == "G") ? "Girls" : "Boys" }}</strong> </p>
                            </v-col>
                            <v-col cols=4>
                                <p style="margin: 0px; font-size: 25px;"> <strong>{{ this.selectedTeam.players.length }}</strong> </p>
                                <p style="margin: 0px; font-size: 15px; color: #d3d3d3;">Players</p>
                            </v-col>
                        </v-row>

                        <h5 class="mt-5 mb-3"><strong>Players</strong></h5>

                        <button style="width: 50% !important; background: #8366fa; color: white; padding: 10px; border-radius: 10px;" class="mb-3" @click="openCreatePlayer()">Add Player</button>

                        <div style="border: 1px solid #d3d3d3; padding: 10px; border-radius: 10px; width: 50%;" class="mb-3" v-for="player in this.selectedTeam.players">
                            <div class="d-flex">
                                <img class="my-auto mr-3" :src="player.userImage" style="width: 50px; height: 50px; border-radius: 1000px; border: 2px solid #d3d3d3;">
                                <div>
                                    <h3 style="margin: 0;">{{ player.firstName }} {{ player.lastName}}</h3>
                                    <p style="margin: 0;">#{{ player.playerNumber }} &bull; {{ player.position ? player.position : "Unknown Position" }}</p>
                                </div>
                            </div>
                            <v-row>
                                <v-col cols="9">
                                    <button @click="this.editPlayerTemp = player; this.editPlayer = Object.assign({}, player); this.editPlayerTeam = this.selectedTeam.teamId; this.isCreatePlayer = false; this.editPlayerDialog = true;" style="background: rgba(211, 211, 211, 0.5); padding: 5px; border-radius: 10px; width: 100%; color: black;" class="mt-3">Edit Information</button>
                                </v-col>
                                <v-col cols="3">
                                    <button @click="deletePlayer(player.playerId)" style="background: #cc0000; padding: 5px; border-radius: 10px; width: 100%; color: white;" class="mt-3"><v-icon icon="mdi-delete"></v-icon></button>
                                </v-col>
                            </v-row>
                        </div>

                        &copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.
                    </div>
                    <div v-if="this.selectedTeam == null" style="display: flex; height: 100% !important; align-items: center !important; justify-content: center !important;">
                        <center>
                            <div style="max-width: 800px; font-size: 25px; color: #d3d3d3;">
                                <v-icon icon="mdi-creation" style="font-size: 40px" color="#d3d3d3" class="mb-5"></v-icon> <br>
                                Select a team to edit from the list on the left.
                            </div>
                        </center>
                    </div>
                </v-col>
                <!-- END Selected Team Panel -->
            </v-row>
        </div>
        <!-- END Team Editor -->

        <!-- BEGIN Match Editor -->
        <div v-if="this.tab == 2" style="padding: 0px 20px;">
            <v-row class="mt-0" style="width: 100vw; overflow-x: hidden !important;">
                <v-col cols="4" style="height: 90vh; overflow-y: scroll !important;">
                    <div class="d-flex justify-content-between">
                        <p class="my-auto">Total: <strong>{{ this.matches.results.length }} upcoming matches</strong></p>
                        <a class="my-auto" @click="loadMatches()">Refresh Match List</a>
                    </div>
                    <button @click="openNewMatch()" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;" class="my-3">Create New Match</button>
                    <div v-for="match in this.matches.results" class="mb-3">
                        <div :class="{'a__container':true, 'highlighted':(this.selectedMatch != null && match.matchID == this.selectedMatch.matchID)}" style="border: 2px solid #d3d3d3;" @click="selectMatch(match)">
                            <p class="m-0" style="color: blue;"><strong>{{ match.teams.team1.teamName }}</strong></p>
                            <p class="m-0" style="color: red;"><strong>{{ match.teams.team2.teamName }}</strong></p>
                            <hr>
                            <div class="d-flex justify-content-between">
                                <p class="m-0">{{ (match.venueName) ? match.venueName : "Unknown Venue" }} - {{ (match.venueNumber) ? match.venueNumber : "Unknown Field" }}</p>
                                <p class="m-0">{{ getMatchTime(match) }}</p>
                            </div>
                            <div class="d-flex justify-content-between mt-2">
                                <p class="m-0 my-auto" style="color: #d3d3d3; font-size: 15px;">Match ID {{ match.matchID }}</p>
                                <button class="my-auto" @click="deleteMatch(match.matchID)" style="background: #cc0000 !important; color: white; padding: 2px; border-radius: 10px; width: 150px;"><v-icon icon="mdi-delete"></v-icon></button>
                            </div>
                        </div>
                    </div>
                </v-col>
                <v-col cols="8" style="height: 90vh; overflow-y: scroll !important;">

                    <!-- BEGIN Edit Panel -->
                    <div v-if="this.selectedMatch != null">
                        <h1 v-if="this.selectedMatch.edit"><strong>Match ID {{ this.selectedMatch.matchID }}</strong></h1>
                        <h1 v-if="!this.selectedMatch.edit"><strong>Create New Match</strong></h1>
                        <hr>
                        <p><strong>Venue Information</strong></p>
                        <v-row>
                            <v-col cols="6">
                                <p class="m-0 mb-2">Venue Name</p>
                                <input v-model="this.selectedMatch.venueName" type="text" style="width: 100%; padding: 10px; border: 2px solid #d3d3d3; background: white; border-radius: 10px; font-size: 20px !important;" placeholder="Venue Name" />
                            </v-col>
                            <v-col cols="6">
                                <p class="m-0 mb-2">Venue Number</p>
                                <input v-model="this.selectedMatch.venueNumber" type="text" style="width: 100%; padding: 10px; border: 2px solid #d3d3d3; background: white; border-radius: 10px; font-size: 20px !important;" placeholder="Venue Number" />
                            </v-col>
                            <v-col cols="12">
                                <p class="m-0 mb-2">Venue Address</p>
                                <input v-model="this.selectedMatch.venueAddress" type="text" style="width: 100%; padding: 10px; border: 2px solid #d3d3d3; background: white; border-radius: 10px; font-size: 20px !important;" placeholder="Venue Address" />
                            </v-col>
                        </v-row>
                        <p class="mt-4"><strong>Team Information</strong></p>
                        <v-row>
                            <v-col cols="6">
                                <p class="m-0 mb-2" style="color: blue;">Team 1</p>
                                <v-autocomplete
                                    v-model="this.selectedMatch.teams.team1.teamID"
                                    :items="this.teams.results"
                                    item-title="teamName"
                                    item-value="teamID"
                                    label="Select Team"
                                    style="border: 2px solid blue; border-radius: 10px;"
                                ></v-autocomplete>
                            </v-col>
                            <v-col cols="6">
                                <p class="m-0 mb-2" style="color: red;">Team 2</p>
                                <v-autocomplete
                                    v-model="this.selectedMatch.teams.team2.teamID"
                                    :items="this.teams.results"
                                    item-title="teamName"
                                    item-value="teamID"
                                    label="Select Team"
                                    style="border: 2px solid red; border-radius: 10px;"
                                ></v-autocomplete>
                            </v-col>
                        </v-row>
                        <p class="mt-4"><strong>Match Time</strong></p>
                        <v-row>
                            <v-col cols="6">
                                <p class="m-0 mb-2">Match Date</p>
                                <input type="date" v-model="this.selectedMatch.date" style="width: 100%; border: 2px solid #d3d3d3; padding: 10px; background: white; border-radius: 10px; font-size: 20px" />
                            </v-col>
                            <v-col cols="6">
                                <p class="m-0 mb-2">Match Time</p>
                                <input type="time" v-model="this.selectedMatch.time" style="width: 100%; border: 2px solid #d3d3d3; padding: 10px; background: white; border-radius: 10px; font-size: 20px" />
                            </v-col>
                        </v-row>

                        <v-row class="mb-1">
                            <v-col cols="8" v-if="this.selectedMatch.edit">
                                <button @click="updateMatch()" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;"><strong>Update Match</strong> <v-icon class="ml-1" icon="mdi-arrow-up"></v-icon></button>
                            </v-col>
                            <v-col cols="2" v-if="this.selectedMatch.edit">
                                <v-menu>
                                    <template v-slot:activator="{ props }">
                                        <button style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%;" v-bind="props">Copy Link</button>
                                    </template>
                                    <div class="e__matchMenu" style="padding: 20px !important;">
                                        <div class="d-flex justify-content-between e__dropdownOption" style="font-size: 15px !important; padding: 5px !important;" @click="copyLink(`https://alviva.live/${this.selectedMatch.matchID}`)">
                                            <span>Copy Viewer Link</span>
                                            <v-icon icon="mdi-eye" class="mr-2" color="#AC97FF"></v-icon>
                                        </div>
                                        <hr>
                                        <div class="d-flex justify-content-between e__dropdownOption" style="font-size: 15px !important; padding: 5px !important;" @click="copyLink(`https://alviva.live/s/${this.selectedMatch.matchID}`)">
                                            <span>Copy Scoring Link</span>
                                            <v-icon icon="mdi-notebook" class="mr-2" color="#AC97FF"></v-icon>
                                        </div>
                                        <small class="e__menuFooter" style="font-size: 15px !important; padding: 0px !important;">Match ID: {{ this.selectedMatch.matchID }}</small>
                                    </div>
                                </v-menu>
                            </v-col>
                            <v-col cols="2" v-if="this.selectedMatch.edit">
                                <button @click="deleteMatch(this.selectedMatch.matchID)" style="background: #cc0000 !important; color: white; padding: 10px; border-radius: 10px; width: 100%;"><v-icon icon="mdi-delete"></v-icon></button>
                            </v-col>
                            <v-col cols="6" v-if="!this.selectedMatch.edit">
                                <button @click="this.selectedMatch = null" style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%;">Cancel</button>
                            </v-col>
                            <v-col cols="6" v-if="!this.selectedMatch.edit">
                                <button @click="createMatch()" style="background:#8366fa; color: white; padding: 10px; border-radius: 10px; width: 100%;"><strong>Create Match</strong> <v-icon class="ml-1" icon="mdi-arrow-right"></v-icon></button>
                            </v-col>
                        </v-row>

                        &copy; {{ new Date().getFullYear() }} Alviva Technologies, LLC.

                    </div>
                    <!-- END Edit Panel -->

                    <!-- BEGIN Indicator -->
                    <div v-if="this.selectedMatch == null" style="display: flex; height: 100% !important; align-items: center !important; justify-content: center !important;">
                        <center>
                            <div style="max-width: 800px; font-size: 25px; color: #d3d3d3;">
                                <v-icon icon="mdi-creation" style="font-size: 40px" color="#d3d3d3" class="mb-5"></v-icon> <br>
                                Select a match to edit from the list on the left.
                            </div>
                        </center>
                    </div>
                    <!-- END Indicator -->

                </v-col>
            </v-row>
        </div>
        <!-- END Match Editor -->

    </div>
    <!-- END Admin Panel -->

    <!-- BEGIN Unauthorized Display -->
    <div v-if="!this.loading && !this.authorized" style="display: flex; height: 100% !important; align-items: center !important; justify-content: center !important;">
            <center>
                <v-img :src="logo" @click="redirect('/')" width="275"></v-img>
                <div style="max-width: 800px; font-size: 25px;">
                    <v-icon icon="mdi-badge-account" style="font-size: 40px" color="red" class="mb-5"></v-icon> <br>
                    <strong>Unauthorized</strong> <br>
                    You do not have permission to access this page.
                    <button style="background: rgba(211, 211, 211, 0.5) !important; color: black; padding: 10px; border-radius: 10px; width: 100%; font-size: 15px;" class="mt-5" @click="logout()">Switch Accounts</button>
                </div>
            </center>
    </div>
    <!-- END Unauthorized Display -->

</template>

<script>
import logoWhite from '../../assets/images/alviva-white.svg';
import moment from 'moment';
import { useAuth0 } from '@auth0/auth0-vue';

export default {
    data() {
        const { loginWithRedirect, logout, user, isAuthenticated, isLoading } = useAuth0();
        return {
            loading: true,
            tab: 0,
            teams: null,
            matches: null,
            selectedTeam: null,
            selectedMatch: null,
            teamSearch: "",
            showFormatRules: false,
            uploadDialog: false,
            uploadFiles: [],
            uploadingTeams: false,
            uploadedTeams: null,
            editPlayerDialog: false,
            editPlayer: null,
            editPlayerTemp: null,
            editPlayerTeam: null,
            isCreatePlayer: false,
            tgsUrl: null,
            fetching: false,
            grabbed: false,
            orgId: null,
            eventId: null,
            teamId: null,
            clubId: null,
            teamInfo: {},
            creatingTeam: false,
            creatingMatch: {},
            logoWhite,
            user,
            isAuthenticated,
            isLoading,
            login: () => {
                loginWithRedirect();
            },
            logout: () => {
                logout({ returnTo: window.location.href });
            }
        }
    },
    async mounted() {
        this.authorized = await this.$store.dispatch('admin/verifyUserIsAdmin', {
            accessToken: await this.$auth0.getAccessTokenSilently()
        });
        this.loadTeams();
        this.loadMatches();
        this.loading = this.isLoading;
    },
    watch: {
        async tab(val) {
            switch(val) {
                case 1:
                    this.loadTeams();
                    break;
                case 2:
                    this.loadMatches();
                    break;
            }
        },
        async isLoading(val) {
            this.loading = val;
        }
    },
    methods: {
        async fetchTeamInfo() {
            let parts = this.tgsUrl.substring(50, this.tgsUrl.length).split("/");
            this.fetching = true;

            this.orgId = (typeof parts[4] === 'undefined') ? "0" : parts[4];
            this.eventId = parts[0];
            this.teamId = parts[3];
            this.clubId = parts[2];

            let teamData = await this.$store.dispatch('admin/getTeamByIDs', {
                orgId: this.orgId,
                eventId: this.eventId,
                teamId: this.teamId,
                clubId: this.clubId,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });

            this.creatingMatch = {};

            if(teamData != null) {
                this.teamInfo = teamData;

                this.teamInfo.data.opponentList.forEach( (match) => {
                    this.creatingMatch[match.matchID] = false;
                });

                this.fetching = false;
                this.grabbed = true;
            }
        },
        async createTeam() {
            this.creatingTeam = true;
            let response = await this.$store.dispatch('admin/copyTeamByID', {
                orgId: this.orgId,
                eventId: this.eventId,
                teamId: this.teamId,
                clubId: this.clubId,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });

            if(response != null) {
                this.teamInfo.teamInfo.existingTeam = response.teamId;
                this.creatingTeam = false;
            }
        },
        async createTGSMatch(matchId) {
            let tgsMatch = this.teamInfo.data.opponentList.find(x => x.matchID == matchId);
            let idx = this.teamInfo.data.opponentList.findIndex(x => x.matchID == matchId);

            this.creatingMatch[matchId] = true;

            let newMatch = await this.$store.dispatch('match/createMatch', {
                startTime: moment(tgsMatch.matchDate).utc().valueOf(),
                team1ID: this.teamInfo.teamInfo.existingTeam,
                team2ID: tgsMatch.existingTeam,
                venueName: tgsMatch.complex,
                venueNumber: tgsMatch.venue,
                externalID: `${tgsMatch.matchID}`,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });

            if(newMatch != false) {
                this.teamInfo.data.opponentList[idx].matchExists = true;
                this.teamInfo.data.opponentList[idx].existingMatch = newMatch.matchID;
                this.creatingMatch[matchId] = false;
            }
        },
        async createTeamAndMatch(eventId, teamId, clubId, matchId) {
            let idx = this.teamInfo.data.opponentList.findIndex(x => x.matchID == matchId);
            this.creatingMatch[matchId] = true;

            let newTeam = await this.$store.dispatch('admin/copyTeamByID', {
                orgId: this.orgId,
                eventId: eventId,
                teamId: teamId.toString(),
                clubId: clubId.toString(),
                accessToken: await this.$auth0.getAccessTokenSilently()
            });

            if(newTeam != null) {
                this.teamInfo.data.opponentList[idx].existingTeam = newTeam.teamId;
                this.createTGSMatch(matchId);
            }
        },
        async loadTeams() {
            if(this.authorized) {
                this.teams = await this.$store.dispatch('team/getAllTeams');
                while(this.teams.hasMore) {
                    let temp = await this.$store.dispatch('team/getAllTeams', {
                        offset: this.teams.offset
                    });
                    this.teams.results.push(...temp.results);
                    this.teams.hasMore = temp.hasMore;
                    this.teams.offset = temp.offset;
                }
            }
        },
        async loadMatches() {
            if(this.authorized) {
                let results = [];
                this.matches = await this.$store.dispatch('match/listMatches', {
                    offset: 0,
                    type: "upcoming"
                });
                this.matches.results.forEach( (day) => {
                    results.push(...day.matches);
                })
                while(this.matches.hasMore) {
                    let temp = await this.$store.dispatch('match/listMatches', {
                        offset: this.matches.offset,
                        type: "upcoming"
                    });
                    this.matches.results.forEach( (day) => {
                        results.push(...day.matches);
                    });
                    this.matches.hasMore = temp.hasMore;
                    this.matches.offset = temp.offset;
                }
                this.matches.results = results;
            }
        },
        async selectTeam(teamId) {
            this.selectedTeam = await this.$store.dispatch('team/getTeamById', {
                teamId: teamId
            });
        },
        async updatePlayer() {
            let response = await this.$store.dispatch('player/updatePlayerById', {
                ...this.editPlayer,
                teamID: this.editPlayerTeam,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response == 204) {
                if(this.editPlayerTeam != this.selectedTeam.teamId) {
                    this.selectedTeam.players.splice(this.selectedTeam.players.findIndex(p => p.playerId == this.editPlayer.playerId), 1);
                }
                Object.assign(this.editPlayerTemp, this.editPlayer);
                this.editPlayerDialog = false;
            } else { alert("Error updating player."); }
        },
        async deletePlayer(playerId) {
            if(confirm("Are you sure you want to delete this player?")) {
                let response = await this.$store.dispatch('player/deletePlayerById', {
                    playerId: playerId,
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });
                if(response == 204) {
                    this.selectedTeam.players.splice(this.selectedTeam.players.findIndex(p => p.playerId == playerId), 1);
                } else { alert("Error deleting player."); }
            } 
        },
        async createPlayer() {
            let response = await this.$store.dispatch('player/createPlayer', {
                ...this.editPlayer,
                teamID: this.editPlayerTeam,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response.status == 200) {
                this.editPlayer['playerId'] = response.data.playerId;
                this.selectedTeam.players.push(this.editPlayer);
                this.editPlayerDialog = false;
            } else { alert("Error creating player."); }
        },
        async createMatch() {
            var response = await this.$store.dispatch('match/createMatch', {
                startTime: moment(`${this.selectedMatch.date} ${this.selectedMatch.time}`).utc().valueOf() + 300_000,
                team1ID: this.selectedMatch.teams.team1.teamID,
                team2ID: this.selectedMatch.teams.team2.teamID,
                venueName: this.selectedMatch.venueName,
                venueAddress: this.selectedMatch.venueAddress,
                venueNumber: this.selectedMatch.venueNumber,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response != null) {
                alert("Created match.");
                await this.loadMatches();
                this.selectMatch(this.matches.results.find(match => match.matchID == response.matchID));
            } else { alert("Error creating match, please try again later."); }
        },
        async updateMatch() {
            var response = await this.$store.dispatch('match/updateMatchById', {
                matchId: this.selectedMatch.matchID,
                startTime: moment(`${this.selectedMatch.date} ${this.selectedMatch.time}`).utc().valueOf() + 300_000,
                team1ID: this.selectedMatch.teams.team1.teamID,
                team2ID: this.selectedMatch.teams.team2.teamID,
                venueName: this.selectedMatch.venueName,
                venueAddress: this.selectedMatch.venueAddress,
                venueNumber: this.selectedMatch.venueNumber,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response) {
                alert("Match information updated.");
                await this.loadMatches();
            } else { alert("Error updating match, please try again later."); }
        },
        async deleteMatch(matchId) {
            if(confirm(`Are you sure you want to delete match ID ${matchId}?`)) {
                var response = await this.$store.dispatch('match/deleteMatchById', {
                    matchId: matchId,
                    accessToken: await this.$auth0.getAccessTokenSilently()
                });
                if(response) {
                    this.selectedMatch = null;
                    await this.loadMatches();
                    alert("Match deleted.");
                } else { alert("Error deleting match, please try again later."); }
            }
        },
        async uploadTeams() {
            this.uploadingTeams = true;
            let response = await this.$store.dispatch('admin/uploadTeams', {
                files: this.uploadFiles,
                accessToken: await this.$auth0.getAccessTokenSilently()
            });
            if(response.status == 201 && response.data.total > 0) {
                await this.loadTeams();
                this.uploadedTeams = response.data;
            } else { 
                alert("Error creating new teams. Please check file format and try again."); 
                this.uploadFiles = [];
            }
            this.uploadingTeams = false;
        },
        selectMatch(match) {
            this.selectedMatch = match;
            this.selectedMatch['edit'] = true;
            this.selectedMatch['date'] = (match.startTime < new Date()) ? this.momentUnix(match.startTime).format("YYYY-MM-DD") : this.momentUnix(match.startTime-300_000).format("YYYY-MM-DD");
            this.selectedMatch['time'] = (match.startTime < new Date()) ? this.momentUnix(match.startTime).format("HH:mm") : this.momentUnix(match.startTime-300_000).format("HH:mm");
        },
        openNewMatch() {
            this.selectedMatch = {
                venueName: null,
                venueNumber: null,
                venueAddress: null,
                teams: {
                    team1: {
                        teamID: null
                    },
                    team2: {
                        teamID: null
                    }
                },
                date: null,
                time: null,
                edit: false
            };
        },
        openCreatePlayer() {
            this.editPlayer = {
                firstName: null,
                lastName: null,
                userImage: null,
                dob: null,
                playerNumber: null,
                position: null
            }; 
            this.editPlayerTeam = this.selectedTeam.teamId; 
            this.isCreatePlayer = true;
            this.editPlayerDialog = true;
        },
        clearTeam() {
            this.tgsUrl = "";
            this.grabbed = false;
            this.teamInfo = {};
            this.orgId = null;
            this.eventId = null;
            this.teamId = null;
            this.clubId = null;
        },
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        moment: function (value) {
            return moment(value);
        },
        handleDragOver: function (e) {
            $('#a__dropbox').addClass("active");
            e.preventDefault();
        },
        handleFileDrop: function (e) {
            $('#a__dropbox').removeClass("active");
            e.preventDefault();
            [...e.dataTransfer.files].forEach((file) => {
                if(file.type !== "text/csv") {
                    alert(`Cannot upload ${file.name}. Please only upload CSV files. ${file.type} files are not accepted.`);
                } else if(this.uploadFiles.find((f) => f.name == file.name && f.lastModified == file.lastModified) != undefined) {
                    alert("Cannot upload file. You have already uploaded this file.");
                } else {
                    this.uploadFiles.push(file);
                }
            });
        },  
        getMatchTime(match) {
            return (match.startTime < new Date()) ? this.momentUnix(match.startTime).format("MM/DD/YYYY h:mm A") : this.momentUnix(match.startTime-(300_000)).format("MM/DD/YYYY h:mm A");
        },
        copyLink(link) {
            navigator.clipboard.writeText(link);
            alert("Copied link to clipboard")
        }
    }
}

</script>