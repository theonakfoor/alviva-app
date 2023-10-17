import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import store from './store'
import { loadFonts } from './plugins/webfontloader'
import { createAuth0 } from '@auth0/auth0-vue';
import vueCookies from 'vue-cookies'

loadFonts();

const app = createApp(App);

app.use(router)
  .use(vuetify)
  .use(store)
  .use(vueCookies)
  .use(
    createAuth0({
      domain: "dev-bfq0h45o5v2zcw6h.us.auth0.com",
      client_id: "xoeu4NXDv70kCxg30zcq6x9I0wRdD1vg",
      audience: "https://api.playmaker.net",
      redirect_uri: window.location.origin
    })
  );

app.mount('#app')