<template>
    <div ref="parent" class="game-map">
        <canvas ref="canvas" tabindex="0">

        </canvas>
    </div>    
</template>

<script>

    import {GameMap} from '@/scripts/GameMap';
    import {ref, onMounted} from 'vue';
    import {useStore} from 'vuex';

    export default{
        name: 'GameMap',
        setup: ()=>{
            let parent = ref('');
            let canvas = ref('');
            let store = useStore();
            onMounted(()=>{
                store.commit(
                    "updateGameObjecct", 
                    new GameMap(canvas.value.getContext('2d'), parent.value, store)
                    );
            });

            return {
                parent,
                canvas
            }
        }
    }

</script>


<style scoped>
div.game-map{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-content: center;
}
</style>