<template>

    <head>
        <meta name="viewport" content="width=device-width,height=device-height,initial-scale=0.4,user-scalable=no">
    </head>

    <v-progress-linear
        class="g__loader"
        indeterminate
        v-if="this.loading"
    ></v-progress-linear>

    <!-- BEGIN Recap Container -->
    <div class="recap__container" id="recap-container">

        <!-- BEGIN Recap List -->
        <div v-for="(recap, index) in this.recapStack">

            <!-- BEGIN Recap -->
            <div v-for="(recap, index) in this.recapStack" class="recap__slide" :id="index">
                
                <!-- BEGIN Click Detection Overlay -->
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%">
                    <v-row style="height: 100%">
                        <v-col cols="6" @click="step(recap, index, 0)"></v-col>
                        <v-col cols="6" @click="step(recap, index, 1)"></v-col>
                    </v-row>
                </div>
                <!-- END Click Detection Overlay -->
                
                <!-- BEGIN Event List Progress Indicator -->
                <v-progress-linear style="height: 10px; border-radius: 20px;" class="mt-5" :model-value="recap.display.length*(100/recap.events.length)" color="#6847ED" :indeterminate="this.loadingNext"></v-progress-linear>
                <!-- END Event List Progress Indicator -->

                <!-- BEGIN Info Header -->
                <div class="d-flex justify-content-between mt-7">
                    <div class="d-flex justify-content-start my-auto">
                        <v-img :src="recap.ownerImage" class="g__matchAvatar my-auto"></v-img>
                        <div class="ml-6">
                            <p class="e__matchLocation" style="margin: 0;"><strong>{{ recap.venueName }}</strong> <span v-if="recap.period < 4"><span class="f__live" style="font-size: 30px !important;">LIVE</span> <div class="spinner-grow text-danger mr-2"></div></span></p>
                            <p class="e__matchLocation" style="margin: 0;">{{ recap.venueNumber }} &bull; {{ getTime(recap) }}</p>
                        </div>
                    </div>
                    <v-icon icon="mdi-close" class="my-auto" @click="redirect('/')"></v-icon>
                </div>
                <!-- END Info Header -->

                <!-- BEGIN Score View -->
                <div>
                    <v-row style="margin: 100px 0px">

                        <v-col cols=6 class="mv__teamScore">
                            
                            <div class="r__score" :key="recap.team1Score">
                                <span class="g__gradientText blue">{{ recap.team1Score }}</span>
                                <v-icon icon="mdi-crown" class="mv__leadingIndicator ml-3" v-if="recap.team1Score > recap.team2Score"></v-icon>
                            </div>

                            <p class="g__gradientText blue r__teamName">{{ recap.team1.club.clubName }} </p>
                            <p class="g__gradientText blue r__teamName">{{ recap.team1.league.leagueName }} {{ recap.team1.gender }}{{ recap.team1.ageDivision.toString().substr(2) }} </p>
                            <span class="mv__coachName">{{ (recap.team1.coach != null) ? recap.team1.coach.lastName : "" }}</span>

                        </v-col>    

                        <v-col cols=6 class="mv__teamScore">

                            <div class="r__score" :key="recap.team2Score">
                                <span class="g__gradientText red">{{ recap.team2Score }}</span>
                                <v-icon icon="mdi-crown" class="mv__leadingIndicator ml-3" v-if="recap.team1Score < recap.team2Score"></v-icon>
                            </div>

                            <p class="g__gradientText red r__teamName">{{ recap.team2.club.clubName }} </p>
                            <p class="g__gradientText red r__teamName">{{ recap.team2.league.leagueName }} {{ recap.team2.gender }}{{ recap.team2.ageDivision.toString().substr(2) }} </p>
                            <span class="mv__coachName">{{ (recap.team2.coach != null) ? recap.team2.coach.lastName : "" }}</span>

                        </v-col>

                    </v-row>
                </div>
                <!-- END Score View -->

                <!-- BEGIN Event List -->
                <div :class="{'r__eventBox': true, 'empty':(recap.display.length == 0)}" :id="`eventBox-${recap.recapID}`" :style="{'max-height': this.eventBoxMaxHeight}">
                    
                    <div style="max-width: 700px !important; text-align: center; font-size: 60px" v-if="recap.display.length == 0">
                        Tap right half of screen to advance recap
                    </div>

                    <!-- BEGIN Events List -->
                    <li v-for="event in recap.display" :id="event.eventID">
                        <div class="mv__timeline my-auto">
                            <span :class="{'circle': true, 'blue':(event.team == 0), 'red':(event.team == 1), 'main':(event.eventType == 'PENALTY_KICK_PERIOD_INITIATED')}"></span>
                            <span class="line"></span>
                        </div>

                        <div class="mv__timeline content" :id="`${event.eventID}content`" v-if="event.eventType != 'PENALTY_KICK_PERIOD_INITIATED'">
                            <v-row class="content_container">
                                <v-col cols="2" class="player_image my-auto">
                                    <img :src="getPlayerInfo((event.team == 0) ? recap.team1 : recap.team2, event.playerId).userImage" class="g__playerAvatar">
                                </v-col>

                                <v-col cols="7" class="my-auto">
                                    <span class="mv__playerName">{{ getPlayerInfo((event.team == 0) ? recap.team1 : recap.team2, event.playerId).firstName }} {{ getPlayerInfo((event.team == 0) ? recap.team1 : recap.team2, event.playerId).lastName }}</span>
                                    <span class="mv__eventLabel">{{ getEventLabel(event.eventType) }}</span>
                                </v-col>

                                <v-col cols="3" class="pull_right my-auto">
                                    <span class="mv__gameTimeLabel">{{ event.gameTime }}</span>
                                </v-col>
                            </v-row>
                        </div>

                        <div class="mv__timeline content gameStart" :id="`${event.eventID}content`" v-if="event.eventType == 'PENALTY_KICK_PERIOD_INITIATED'">
                            <span class="eventTitle dmSans">Match has entered <span class="poppins">Penalty Kicks</span></span>
                            <span class="eventTime">{{ this.momentUnix(recap.startTime + (event.second*1e3)).format("h:mm A") }}</span>
                        </div>

                    </li>
                    <!-- END Events List -->

                    <!-- BEGIN Winner Display -->
                    <div class="my-15" v-if="recap.display.length == recap.events.length">
                        <center>
                            <p class="g__gradientText blue r__teamName r__winnerDisplay" v-if="recap.team1Score > recap.team2Score && recap.period == 4">{{ recap.team1.club.clubName }} {{ recap.team1.league.leagueName }} {{ recap.team1.gender }}{{ recap.team1.ageDivision.toString().substr(2) }} wins!</p>
                            <p class="g__gradientText red r__teamName r__winnerDisplay" v-if="recap.team1Score < recap.team2Score && recap.period == 4">{{ recap.team2.club.clubName }} {{ recap.team2.league.leagueName }} {{ recap.team2.gender }}{{ recap.team2.ageDivision.toString().substr(2) }} wins!</p>
                            <p class="g__gradientText r__teamName r__winnerDisplay" v-if="recap.team1Score == recap.team2Score && recap.period == 4">Tie game</p>
                            <button class="e__action block red mb-5" v-if="recap.period < 4" style="max-width: 700px !important; position: relative; z-index: 999 !important;" @click="redirect(`/match/${recap.recapID}`)">Open Live Match</button>

                            <p style="font-size: 40px;">Tap or swipe to view next recap</p>
                        </center>
                    </div>
                    <!-- END Winner Display -->

                </div>
                <!-- END Event List -->

                <!-- BEGIN Bottom Bar -->
                <center><v-icon icon="mdi-chevron-down"></v-icon></center>
                <!-- END Bottom Bar -->

            </div>
            <!-- END Recap -->

        </div>
        <!-- END Recap List -->

        <!-- BEGIN End Reached Indication -->
        <div class="recap__slide loading" id="last" v-if="this.endReached">
            <v-progress-circular
                :size="100"
                color="#6847ED"
                indeterminate
            ></v-progress-circular>
        </div>
        <!-- END End Reached Indication -->

    </div>
    <!-- END Recap Container -->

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
            loadingNext: false,
            endReached: false,
            recaps: {},
            recapStack: [],
            viewed: this.$cookies.get('viewedRecaps'),
            eventBoxMaxHeight: '100000px',
            targetID: location.pathname.substring(7).replace("/", ""),
            targetIndex: null,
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
        await this.loadRecapList();
        this.targetIndex = this.recaps.results.findIndex(recap => recap.recapID == this.targetID);
        var next = this.recaps.results[this.targetIndex+1];
        if(next == undefined) {
            var initial = await this.$store.dispatch('recap/fetchRecaps', {
                ids: this.targetID
            });
            this.recapStack.push(...initial.result);
            this.endReached = true;
        } else {
            var initial = await this.$store.dispatch('recap/fetchRecaps', {
                ids: [this.targetID, next.recapID]
            });
            this.recapStack.push(...initial.result);
        }

        setTimeout(() => { 
            this.eventBoxMaxHeight = `${Math.floor($(`#eventBox-${this.targetID}`).outerHeight())}px`;
        }, 200);

        this.loading = false;
    },
    created() {
        this.$nextTick(() => {
            const main = document.getElementById("recap-container"), recaps = document.getElementsByClassName("recap__slide");
            main.addEventListener('scroll', (e) => {
                var atSnappingPoint = e.target.scrollTop % e.target.offsetHeight === 0;
                var timeOut = atSnappingPoint ? 0 : 100; 
                clearTimeout(e.target.scrollTimeout);
                e.target.scrollTimeout = setTimeout(() => {                    
                    let pos = main.scrollTop;
                    for (let i = 0, l = recaps.length; i < l; i++) {
                        let relativePos = recaps[i].offsetTop - pos + (recaps[i].offsetHeight / 2);
                        if (relativePos >= 0 && relativePos < recaps[i].offsetHeight) {
                            if(recaps[i].id == this.recapStack.length-1) {
                                this.loadNext(recaps[i].id);
                            } else if(recaps[i].id == "last")
                                window.location.href = '/';
                            break;
                        }
                    }
                }, timeOut);
            });
        });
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
        async loadNext(index) {
            this.loadingNext = true;
            var next = this.recaps.results[this.targetIndex+(parseInt(index)+1)];
            if(next != undefined) {
                var result = await this.$store.dispatch('recap/fetchRecaps', {
                    ids: next.recapID
                });

                result.result.forEach( (recap) => {
                    if(this.recapStack.find( stack => stack.recapID == recap.recapID) == undefined)
                        this.recapStack.push(recap);
                });

            } else {
                this.endReached = true;
            }
            this.loadingNext = false;
        },
        step(recap, index, direction) {
            if(direction == 0) {
                recap.display.pop();
                var previous = recap.events[recap.display.length-1];
                if(previous == undefined) {
                    recap.team1Score = 0;
                    recap.team2Score = 0;
                } else {
                    if(previous.score != null) {
                        recap.team1Score = previous.score.team1;
                        recap.team2Score = previous.score.team2;
                    }
                }
            } else if(direction == 1) {
                var next = recap.events[recap.display.length];
                if(next == undefined) {
                    this.markViewed(recap.recapID, recap.period);
                    $(`#${index+1}`)[0].scrollIntoView({behavior: 'smooth'});
                } else {
                    if(next.score != null) {
                        recap.team1Score = next.score.team1;
                        recap.team2Score = next.score.team2;
                    }
                    recap.display.push(next);  
                    setTimeout(() => { 
                        $(`#eventBox-${recap.recapID}`).scrollTop($(`#eventBox-${recap.recapID}`)[0].scrollHeight)
                    }, 150);  
                }
            }
        },
        markViewed(recapId, period) {
            var viewed = (this.viewed == null) ? [] : this.viewed;
            if(!viewed.includes(recapId) && period == 4)
                viewed.push(recapId);
            this.$cookies.set('viewedRecaps', viewed, '30d');
            this.viewed = viewed;
            console.log(this.viewed);
        },
        getPlayerInfo(team, id) {
            return team.players.find(p => ('playerId' in p) ? (p.playerId == id) : (p.userId == id));
        },
        getEventLabel(eventType) {
            return (eventType == "GOAL") ? "scored a goal" : (eventType == "FOUL") ? "received a foul" : (eventType == "YELLOW_CARD") ? "received a Yellow Card" : (eventType == "RED_CARD") ? "received a Red Card" : (eventType == "EJECTION") ? "was ejected from the game" : (eventType == "PENALTY_KICK") ? "scored a goal, penalty kick" : (eventType == "OWN_GOAL") ? "scored an own goal" : (eventType == "HEADER_GOAL") ? "scored a goal, header goal" : "";
        },
        momentUnix: function (time) {
            return moment.unix((time)/1000);
        },
        moment: function (value) {
            return moment(value);
        },
        redirect(location) {
            window.location.href = location;
        },
        getTime(recap) {
            return (recap.startTime < new Date()) ? this.momentUnix(recap.startTime).format("MMM Do, YYYY") : this.momentUnix(recap.startTime-(300_000)).format("MMM Do, YYYY");
        },
    }
}
</script>