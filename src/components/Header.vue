<template>
    <header class = "site-header">
        <ul>
            <li>
                <router-link to = "/">Home</router-link>| 
            </li>
            <li>
                <router-link to = "/signup">Signup</router-link>|
            </li>
            <li>
                <router-link to = "/login">Login</router-link>
            </li>
        </ul>
    </header>
</template>

<script>
    export default{
        name: 'AppHeader',
        data() {
            return {
            }
        },
        methods: {

        }
    }
</script>