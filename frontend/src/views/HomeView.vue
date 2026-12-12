<template>
  <main class="indexLayout">
    <aside class="sidebarLeft"></aside>

    <section class="feed">
      
    </section>

    <aside class="sidebarRight"></aside>
  </main>
</template>

<script>

export default {
  name: 'HomeView',
  components: {
  },
  computed: {
  },
  methods:{
    isAuth(){
      fetch("http://localhost:3000/auth/authenticate", {
        credentials: 'include'
      })
      .then((response) => response.json())
      .then((data) => {
        if (data.authenticated){
          console.log("Authentication complete!")
        }
        else{
          this.$router.push("/login")
        }
      })

    }
  },
  mounted() {
    this.isAuth()
  }
};
</script>