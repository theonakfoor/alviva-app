<template>

    <head>
        <meta name="viewport" content="width=device-width,height=device-height,initial-scale=0.4,user-scalable=no">
    </head>

    <v-progress-linear
        class="g__loader"
        indeterminate
        v-if="this.loading"
    ></v-progress-linear>

    <!-- BEGIN Main Container -->
    <div class="tp__container" v-if="!this.loading">

        <!-- BEGIN Nav Top -->
        <div class="g__navTop">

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
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':false, 'mt-5':false}" @click="redirect('/?t=matches')" tonal color="#6847ED">Matches</v-chip> 
                    <v-chip size="x-large" :class="{'g__navChip':true, 'active':false, 'mt-5':false, 'ml-5':true}" @click="redirect('/?t=leaderboards')" tonal color="#6847ED">Leaderboards</v-chip>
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
                            <div :class="{'e__menuOption':true, 'active':(this.viewOption == 'myMatches')}" @click="redirect('/?t=myMatches')">
                                <v-icon icon="mdi-soccer"></v-icon> My Matches
                            </div>
                        </v-col>
                    </v-row>
                </div>
            </div>
            <!-- END User Menu -->
        </div>
        <!-- END Nav Top -->

        <div class="tp__content g__section active">

            <a :href="`/match/${this.$route.query.from}`" v-if="this.$route.query.from != null" style="text-decoration: none !important;"><p style="font-size: 35px;" class="mb-10"><v-icon icon="mdi-chevron-left" style="text-decoration: none !important;"></v-icon> Back to Match</p></a>
            <a :href="`/?t=teams`" v-if="this.$route.query.from == null" style="text-decoration: none !important;"><p style="font-size: 35px;" class="mb-10"><v-icon icon="mdi-chevron-left" style="text-decoration: none !important;"></v-icon> Back to All Teams</p></a>
            
            <div class="d-flex justify-content-start mb-5">
                <div class="my-auto g__teamStory empty">
                    <img :src="this.teamInfo.club.clubImage" class="g__teamAvatar">
                </div>
                <div class="my-auto ml-8">
                    <p style="font-size: 35px; margin: 0;">{{ this.teamInfo.coach.firstName }} {{ this.teamInfo.coach.lastName }}</p>
                    <p class="mb-2" style="font-size: 60px; font-family: Poppins; margin: 0;">{{ this.teamInfo.club.clubName }}</p>
                    <p style="font-size: 40px; margin: 0;">{{ this.teamInfo.league.leagueName }} &bull; {{ this.teamInfo.gender }}{{ this.teamInfo.ageDivision }}</p>
                </div>
            </div>

            <v-row class="mt-5">
                <v-col cols="6" style="text-align: center;">
                    <p style="font-weight: 600; font-size: 60px; margin: 0;">{{ this.matches.total }}</p>
                    <p style="font-size: 30px; margin: 0;">matche(s)</p>
                </v-col>
                <v-col cols="6" style="text-align: center;">
                    <p style="font-weight: 600; font-size: 60px; margin: 0;">{{ this.teamInfo.players.length }}</p>
                    <p style="font-size: 30px; margin: 0;">players</p>
                </v-col>
                <!--<v-col cols=4 style="text-align: center; border-left: 2px solid #d3d3d3;">
                    <p style="font-weight: 600; font-size: 60px; margin: 0;">14</p>
                    <p style="font-size: 30px; margin: 0;">fans</p>
                </v-col>-->
            </v-row>

            <!--
            <v-row class="mt-8">
                <v-col cols="12">
                    <button class="e__action block">Follow Team <v-icon icon="mdi-account-multiple-plus" class="ml-3 mb-1"></v-icon></button>
                </v-col>
            </v-row>-->

            <v-row class="mt-5 mb-5">
                <v-col cols="6" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.tab == 'recentMatches')}" @click="this.tab = 'recentMatches'">
                        Recent Matches
                    </div>
                </v-col>
                <v-col cols="6" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.tab == 'players')}" @click="this.tab = 'players'">
                        Players
                    </div>
                </v-col>
            </v-row>

            <!-- BEGIN Match List -->
            <div class="e__matchList noMargin mb-8" v-for="day, index in this.matches.results" v-if="this.tab == 'recentMatches'">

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
                                <p :class="{'teamName':true}">{{ match.teams.team1.teamName }}</p>
                                <p class="coachName">{{ match.teams.team1.coachLastName }}</p>
                            </div>
                            <div class="e__score" v-if="match.state >= 3 && match.startTime < new Date()" :key="match.teams.team1.score"><v-icon class="e__winner mr-3" icon="mdi-crown" v-if="match.teams.team1.overallScore > match.teams.team2.overallScore || match.teams.team1.score > match.teams.team2.score"></v-icon>{{ match.teams.team1.score }} <v-chip class="mv__pkScore blue mb-1 ml-3" v-if="match.teams.team1.penaltyKickScore > 0 || match.teams.team2.penaltyKickScore > 0">{{ match.teams.team1.penaltyKickScore }}</v-chip></div>
                        </div>
                        <div class="d-flex justify-content-between mt-3">
                            <div class="team2 my-auto">
                                <p :class="{'teamName':true}">{{ match.teams.team2.teamName }}</p>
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
                                    <p class="e__matchLocation" style="margin: 0;"><strong>{{ match.venueName }}</strong></p>
                                    <p class="e__matchLocation" style="margin: 0;">{{ match.venueNumber }} &bull; {{ getMatchTime(match) }}</p>
                                </div>
                                <p style="margin: 0px; font-weight: 600; font-size: 38px;" class="my-auto"><div class="spinner-grow text-danger mr-2" v-if="!['Waiting to Start', 'Game Finished'].includes(getMatchStatus(match, 'list'))"></div> {{ getMatchStatus(match, 'list') }}</p>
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
                                <div class="d-flex justify-content-between" @click="copyLink(match.matchID)">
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
            <!-- END Match List -->

            <!-- BEGIN Players List -->
            <div v-if="this.tab == 'players'" class="mt-3">

                <div class="e__bubble mb-7" v-for="player in this.teamInfo.players">
                    <v-row>
                        <v-col cols="9">
                            <div class="d-flex justify-content-start">
                                <img :src="player.userImage" class="g__avatar" />
                                <div class="my-auto ml-7">
                                    <h3 style="font-size: 40px; margin: 0 !important;"><strong>{{ player.firstName }} {{ player.lastName }}</strong></h3>
                                    <p style="margin: 0; font-size: 30px">{{ (player.position == null) ? 'Unknown Position' : player.position }}</p>
                                </div>
                            </div>
                        </v-col>
                        <v-col cols="3" class="m__playerThumb_number my-auto">
                            # <span class="number">{{ player.playerNumber }}</span>
                        </v-col>
                    </v-row>
                </div>

            </div>
            <!-- END Players List -->
            

        </div>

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
            showMenu: false,
            teamId: location.pathname.substring(6).replace("/", ""),
            matches: {},
            teamInfo: null,
            tab: 'recentMatches',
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
        this.teamInfo = await this.$store.dispatch('team/getTeamById', {
            teamId: this.teamId
        });
        this.matches = await this.$store.dispatch('match/listMatches', {
                offset: 0,
                type: "completed",
                searchTeams: [this.teamId]
        });
        this.loading = false;
    },
    methods: {
        redirect(location) {
            window.location.href = location;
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
        }
    }
}
</script>