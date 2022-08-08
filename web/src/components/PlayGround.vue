<template>
    <div class="play-ground">
        <GameMap />
    </div>
</template>

<script>
import GameMap from "@/components/GameMap.vue";

export default{
    name: "PlayGround",
    components: {
        GameMap,
    }
}
</script>

<style scoped>
div.play-ground{
    width: 60vw;
    height: 70vh;
    margin: 40px auto;
    background-color: lightblue;
}
</style>