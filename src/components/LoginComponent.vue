<template>
    <div>
        <h1>Login</h1>
        <form>
            <label>UserName: </label>
            <input type="text" class="form-control" v-model="username"/>
            <label>Password: </label>
            <input type="text" class="form-control" v-model="password"/>
            <button class="btn btn-info" @click.prevent="loginEmpleados">Login</button>
        </form>
    </div>
</template>

<script>
import Global from '@/Global';
import ServiceEmpleados from '@/services/ServiceEmpleados';
const service = new ServiceEmpleados();

    export default {
        name: "LoginComponent",
        data(){
            return {
                username: "",
                password: "",
            }
        },
        methods: {
            loginEmpleados(){
                service.loginEmpleado(this.username, this.password).then(response => {
                    Global.token = response;
                })
            }
        }
    }
</script>