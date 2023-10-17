<template>
  <v-app>
    <v-main>
      <router-view  />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: 'App',
  setup() {},
  async mounted() {

    /*
    let ipAddress = null;
    let location = "";

    await $.getJSON("https://api.ipify.org?format=json", function(data) {
      ipAddress = data.ip;
    });
    
    try {
      await $.getJSON(`https://api.ipgeolocation.io/ipgeo?apiKey=caba856204dd42d387e07ad67193dfbf&ip=${ipAddress}`, function(data) {
        location = `${data.city}, ${data.state_prov} ${data.country_code3} ${data.zipcode}`;
      });
    } catch(err) { }
    
    if(ipAddress != null)
      await this.$store.dispatch('visitor/logVisitByIP', {
          ipAddress: ipAddress,
          location: location
      });
    */
    
  }
}
</script>
