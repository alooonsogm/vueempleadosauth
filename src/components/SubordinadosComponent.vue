<template>
    <div>
        <div v-if="token == ''">
            {{ mandarAlFormulario() }}
        </div>

        <div v-else>
            <h1>Subordinados</h1>
            <table class="table">
                <thead>
                    <tr>
                        <th>ID Empleado</th>
                        <th>Apellido</th>
                        <th>Oficio</th>
                        <th>Salario</th>
                        <th>Director</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="subor in losSubordinados" :key="subor">
                        <td>{{subor.idEmpleado}}</td>
                        <td>{{subor.apellido}}</td>
                        <td>{{subor.oficio}}</td>
                        <td>{{subor.salario}}</td>
                        <td>{{subor.director}}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script>
import Global from '@/Global';
import ServiceEmpleados from '@/services/ServiceEmpleados';
const service = new ServiceEmpleados();

    export default {
        name: "SubordinadosComponent",
        data(){
            return {
                losSubordinados: [],
                token: Global.token,
            }
        },
        mounted(){
            if(this.token != ""){
                service.getSubordinados(this.token).then(response => {
                    this.losSubordinados = response;
                })
            }
        },
        methods: {
            mandarAlFormulario(){
                this.$router.push("login");
            }
        }
    }
</script>