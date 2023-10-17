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
    <div class="mv__container" v-if="!this.loading">

        <!-- BEGIN Nav Top -->
        <div class="mv__navTop">

            <div class="g__topGradient"></div>
            
            <!-- BEGIN Global Navigation -->
            <div class="g__navHead">
                <div class="d-flex justify-content-between" style="width: 100%;">
                    <div class="my-auto">
                        <v-img :src="logo" @click="redirect('/')" width="420"></v-img>
                    </div>
                    <div class="e__signIn d-flex justify-content-between my-auto" @click="this.isAuthenticated ? changeView('account') : login()">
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
                        <v-col cols="6">
                            <div :class="{'e__menuOption':true, 'active':(this.viewOption == 'account')}" @click="changeView('account')">
                                <v-icon icon="mdi-account-supervisor"></v-icon> My Account
                            </div>
                        </v-col>
                        <v-col cols="6">
                            <div :class="{'e__menuOption':true, 'active':(this.viewOption == 'myMatches')}" @click="changeView('myMatches')">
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

            <a :href="`/match/${this.$route.query.from}`" v-if="this.$route.query.from != null"><p style="font-size: 35px;" class="mb-10"><v-icon icon="mdi-chevron-left"></v-icon> Back to Match</p></a>
            
            <div class="d-flex justify-content-start mb-5">
                <div class="my-auto g__teamStory">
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
                    <p style="font-weight: 600; font-size: 60px; margin: 0;">3</p>
                    <p style="font-size: 30px; margin: 0;">matches</p>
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
                <v-col cols="4" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.tab == 'recentMatches')}" @click="this.tab = 'recentMatches'">
                        Recent Matches
                    </div>
                </v-col>
                <v-col cols="4" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.tab == 'players')}" @click="this.tab = 'players'">
                        Players
                    </div>
                </v-col>
                <v-col cols="4" class="g__nomp">
                    <div :class="{'e__matchTab':true, 'active':(this.tab == 'statistics')}" @click="this.tab = 'statistics'">
                        Statistics
                    </div>
                </v-col>
            </v-row>
            

        </div>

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
        this.loading = false;
    },
    methods: {
        redirect(location) {
            window.location.href = location;
        }
    }
}
</script>