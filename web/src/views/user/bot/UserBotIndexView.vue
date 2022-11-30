<template>
    <ContentField>
        我的Bots
    </ContentField>
</template>


<script>
import ContentField from "@/components/ContentField.vue";
import $ from 'jquery';
import {useStore} from 'vuex';

    export default{
        name: 'UserBotIndexView',
        components:{
            ContentField,
        },
        setup(){
            const store = useStore();
            // $.ajax({
            //     url: "http://localhost:3000/user/bot/add/",
            //     type: "post",
            //     headers: {
            //     Authorization: "Bearer " + store.state.user.token,
            //     },
            //     data: {
            //         title: "标题",
            //         description: "Bot的描述",
            //         content: "内容",
            //     },
            //     success(resp){
            //        console.log(resp);
            //     },
            //     error(resp){
            //         console.log(resp);
            //     },
            // });
            //  $.ajax({
            //     url: "http://localhost:3000/user/bot/remove/",
            //     type: "post",
            //     headers: {
            //     Authorization: "Bearer " + store.state.user.token,
            //     },
            //     data: {
            //         bot_id: 4,
            //     },
            //     success(resp){
            //        console.log(resp);
            //     },
            //     error(resp){
            //         console.log(resp);
            //     },
            // });

            // $.ajax({
            //     url: "http://localhost:3000/user/bot/update/",
            //     type: "post",
            //     headers: {
            //     Authorization: "Bearer " + store.state.user.token,
            //     },
            //     data: {
            //         bot_id: 3,
            //         title: "Bot 3",
            //         description: "This is Bot 3.",
            //         content: "Content of Bot 3.",
            //     },
            //     success(resp){
            //        console.log(resp);
            //     },
            //     error(resp){
            //         console.log(resp);
            //     },
            // });

            $.ajax({
                url: "http://localhost:3000/user/bot/getlist/",
                type: "get",
                headers: {
                Authorization: "Bearer " + store.state.user.token,
                },
                success(resp){
                   console.log(resp);
                },
                error(resp){
                    console.log(resp);
                },
            });
        }
    }
</script>

<style scoped>
</style>