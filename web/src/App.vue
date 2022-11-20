<template>
  <NavBar />
  <!-- 开启路由的视图 -->
  <router-view/>
</template>


<script>

  import NavBar from "@/components/NavBar.vue";
  import "bootstrap/dist/css/bootstrap.min.css";
  import "bootstrap/dist/js/bootstrap";


  export default{
    name: "App",
    components:{
      NavBar,
    },
    setup(){
      // $.ajax({
      //   url: "http://localhost:3000/user/account/token/",
      //   type: "post",
      //   data: {
      //     username: "b",
      //     password: "b_password",
      //   },
      //   success(resp){
      //     console.log(resp);
      //   },
      //   error(resp){
      //     console.log(resp);
      //   },
      // });

      // $.ajax({
      //   url: "http://localhost:3000/user/account/info/",
      //   type: "get",
      //   headers: {
      //     Authorization: "Bearer " + "eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJmOTM4MTRkYTA1YmM0ZTNjYjVjYzJjOGMzNzQxNjg3OCIsInN1YiI6IjIiLCJpc3MiOiJzZyIsImlhdCI6MTY2ODgyNDcxOSwiZXhwIjoxNjcwMDM0MzE5fQ.aJCCVkMvP9xtyyD6tqUSJ2HlkFZZqvJghTpijCIVIIE",
      //   },
      //   success(resp){
      //     console.log(resp);
      //   },
      //   error(resp){
      //     console.log(resp);
      //   }
      // });

      // $.ajax({
      //   url: "http://localhost:3000/user/account/register/",
      //   type: "post",
      //   data: {
      //     username: "d",
      //     password: "d_password",
      //     confirmedPassword: "d_password",
      //   },
      //   success(resp){
      //     console.log(resp);
      //   },
      //   error(resp){
      //     console.log(resp);
      //   },
      // });
    }
  }

</script>

<style>
  body{
    background-image: url("@/assets/background.png");
    background-size: cover;
  }
</style>
