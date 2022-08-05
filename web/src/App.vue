<template>
  <div>
    <h1>Bot名字: {{bot_name}} </h1>
    <h1>Bot战力: {{bot_rating}} </h1>
  </div>
  <router-view/>
</template>


<script>

  import {ref} from "vue";
  import $ from "jquery";


  export default{
    name: "App",
    setup: ()=>{
      let bot_name = ref("");
      let bot_rating = ref("");

      $.ajax({
        url: "http://localhost:3000/pk/getbotinfo",
        type: "get",
        success: resp => {
          bot_name.value = resp.bot_name;
          bot_rating.value = resp.bot_rating;
        }
      });

      return{
        bot_name,
        bot_rating,
      }
      
    }
  }

</script>

<style>
body{
  background-image: url("@/assets/background.png");
  background-size: cover;
}
</style>
